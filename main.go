package main

import (
	"crypto/rand"
	_ "embed"
	"encoding/hex"
	"encoding/json"
	"io"
	"log"
	"net/http"
	"os"
	"path"
	"path/filepath"
	"sort"
	"strings"
	"sync"
	"time"
)

const (
	freeDeliveryFrom = 5000
	deliveryPrice    = 300
)

var promos = map[string]int{"SHOP10": 10, "CLUB20": 20}

//go:embed src/data/products.json
var catalogJSON []byte

type product struct {
	ID         string `json:"id"`
	Title      string `json:"title"`
	ShortTitle string `json:"shortTitle,omitempty"`
	Image      string `json:"image"`
	Price      int    `json:"price"`
}

type cart struct {
	items    map[string]int
	promo    string
	imported bool
}

type cartLine struct {
	Product product `json:"product"`
	Qty     int     `json:"qty"`
}

type cartView struct {
	Lines            []cartLine `json:"lines"`
	Count            int        `json:"count"`
	Subtotal         int        `json:"subtotal"`
	Percent          int        `json:"percent"`
	Discount         int        `json:"discount"`
	AfterDiscount    int        `json:"afterDiscount"`
	Delivery         int        `json:"delivery"`
	FreeDeliveryFrom int        `json:"freeDeliveryFrom"`
	PromoCode        string     `json:"promoCode"`
	Total            int        `json:"total"`
}

func (c *cart) view(products map[string]product) cartView {
	view := cartView{
		Lines:            make([]cartLine, 0, len(c.items)),
		PromoCode:        c.promo,
		Percent:          promos[c.promo],
		FreeDeliveryFrom: freeDeliveryFrom,
	}
	for id, qty := range c.items {
		p := products[id]
		view.Lines = append(view.Lines, cartLine{Product: p, Qty: qty})
		view.Count += qty
		view.Subtotal += p.Price * qty
	}
	sort.Slice(view.Lines, func(i, j int) bool {
		return view.Lines[i].Product.ID < view.Lines[j].Product.ID
	})
	view.Discount = (view.Subtotal*view.Percent + 50) / 100
	view.AfterDiscount = view.Subtotal - view.Discount
	if view.Count > 0 && view.AfterDiscount < freeDeliveryFrom {
		view.Delivery = deliveryPrice
	}
	view.Total = view.AfterDiscount + view.Delivery
	return view
}

type cartAction struct {
	Action string         `json:"action"`
	ID     string         `json:"id"`
	Delta  int            `json:"delta"`
	Code   string         `json:"code"`
	Items  map[string]int `json:"items"`
}

type cartAPI struct {
	mu       sync.Mutex
	carts    map[string]*cart
	products map[string]product
}

func (api *cartAPI) serve(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Cache-Control", "no-store")
	var action cartAction
	if r.Method == http.MethodPost {
		if r.Header.Get("Content-Type") != "application/json" {
			http.Error(w, "expected application/json", http.StatusUnsupportedMediaType)
			return
		}
		decoder := json.NewDecoder(http.MaxBytesReader(w, r.Body, 4096))
		if decoder.Decode(&action) != nil || decoder.Decode(new(any)) != io.EOF {
			http.Error(w, "invalid cart request", http.StatusBadRequest)
			return
		}
		switch action.Action {
		case "quantity":
			if _, ok := api.products[action.ID]; !ok || (action.Delta != 1 && action.Delta != -1) {
				http.Error(w, "invalid product or quantity change", http.StatusBadRequest)
				return
			}
		case "promo":
			action.Code = strings.ToUpper(strings.TrimSpace(action.Code))
			if promos[action.Code] == 0 {
				http.Error(w, "unknown promo code", http.StatusUnprocessableEntity)
				return
			}
		case "clear", "import":
		default:
			http.Error(w, "unknown action", http.StatusBadRequest)
			return
		}
	}

	api.mu.Lock()
	var current *cart
	if cookie, err := r.Cookie("cart_id"); err == nil {
		current = api.carts[cookie.Value]
	}
	if current == nil {
		current = &cart{items: make(map[string]int)}
		if action.Action == "quantity" || action.Action == "promo" || (action.Action == "import" && len(action.Items) > 0) {
			var token [16]byte
			if _, err := rand.Read(token[:]); err != nil {
				api.mu.Unlock()
				http.Error(w, "could not create cart", http.StatusInternalServerError)
				return
			}
			id := hex.EncodeToString(token[:])
			api.carts[id] = current
			http.SetCookie(w, &http.Cookie{
				Name: "cart_id", Value: id, Path: "/api/cart", MaxAge: 30 * 24 * 60 * 60,
				HttpOnly: true, SameSite: http.SameSiteLaxMode, Secure: r.TLS != nil,
			})
		}
	}

	switch action.Action {
	case "quantity":
		qty := current.items[action.ID] + action.Delta
		if qty <= 0 {
			delete(current.items, action.ID)
		} else {
			current.items[action.ID] = min(qty, 99)
		}
	case "promo":
		current.promo = action.Code
	case "clear":
		clear(current.items)
		current.promo = ""
	case "import":
		if !current.imported && len(current.items) == 0 {
			for id, qty := range action.Items {
				if _, ok := api.products[id]; ok && qty > 0 {
					current.items[id] = min(qty, 99)
				}
			}
		}
		current.imported = true
	}
	view := current.view(api.products)
	api.mu.Unlock()

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(view)
}

func main() {
	var catalog []product
	if err := json.Unmarshal(catalogJSON, &catalog); err != nil {
		log.Fatal(err)
	}
	api := cartAPI{carts: make(map[string]*cart), products: make(map[string]product)}
	for _, p := range catalog {
		api.products[p.ID] = p
	}

	mux := http.NewServeMux()
	mux.HandleFunc("GET /api/cart", api.serve)
	mux.HandleFunc("POST /api/cart", api.serve)
	mux.HandleFunc("/api/", http.NotFound)
	files := http.FileServer(http.Dir("dist"))
	mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet && r.Method != http.MethodHead {
			w.Header().Set("Allow", "GET, HEAD")
			w.WriteHeader(http.StatusMethodNotAllowed)
			return
		}
		// Маршруты React открываются напрямую после сборки сайта.
		if path.Ext(r.URL.Path) == "" {
			http.ServeFile(w, r, filepath.Join("dist", "index.html"))
			return
		}
		files.ServeHTTP(w, r)
	})

	addr := os.Getenv("SHOPCHOP_ADDR")
	if addr == "" {
		addr = "127.0.0.1:8080"
	}
	server := &http.Server{
		Addr: addr, Handler: mux, ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout: 10 * time.Second, WriteTimeout: 10 * time.Second,
	}
	log.Printf("ShopChop: http://%s", addr)
	log.Fatal(server.ListenAndServe())
}
