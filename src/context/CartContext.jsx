import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useToast } from "./ToastContext.jsx";

const CartContext = createContext(null);

async function requestCart(action) {
  const response = await fetch("/api/cart", action && {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(action),
  });
  if (response.status === 422 && action?.action === "promo") return null;
  if (!response.ok) throw new Error(`Cart API: ${response.status}`);
  return response.json();
}

async function loadCart() {
  let savedItems;
  try {
    savedItems = JSON.parse(localStorage.getItem("cart"));
  } catch {
    return requestCart();
  }
  if (!savedItems || typeof savedItems !== "object" || Array.isArray(savedItems)) {
    return requestCart();
  }
  const items = Object.fromEntries(
    Object.entries(savedItems).filter(([, qty]) => Number.isSafeInteger(qty) && qty > 0),
  );
  const cart = await requestCart({ action: "import", items });
  try {
    localStorage.removeItem("cart");
  } catch {
    // Корзина уже на сервере.
  }
  return cart;
}

export function CartProvider({ children }) {
  const toast = useToast();
  const [cart, setCart] = useState(null);
  const [status, setStatus] = useState("loading");
  const [pending, setPending] = useState(0);
  const queue = useRef(Promise.resolve());

  function run(task) {
    setPending((n) => n + 1);
    queue.current = queue.current.then(task).catch(() => {
      toast("Не удалось связаться с сервером корзины");
    }).finally(() => {
      setPending((n) => n - 1);
    });
  }

  function reload() {
    setStatus("loading");
    run(async () => {
      try {
        setCart(await loadCart());
        setStatus("ready");
      } catch (error) {
        setStatus("error");
        throw error;
      }
    });
  }

  useEffect(() => {
    reload();
  }, []);

  function update(action, successMessage) {
    run(async () => {
      if (status !== "ready") {
        setCart(await loadCart());
        setStatus("ready");
      }
      const next = await requestCart(action);
      if (!next) {
        toast("Такого промокода нет");
        return;
      }
      setCart(next);
      if (successMessage) toast(successMessage);
    });
  }

  return (
    <CartContext.Provider value={{
      lines: [],
      count: 0,
      ...cart,
      status,
      pending: pending > 0,
      reload,
      add: (id) => update({ action: "quantity", id, delta: 1 }, "Товар добавлен в корзину"),
      changeQty: (id, delta) => update({ action: "quantity", id, delta }),
      clear: () => update({ action: "clear" }),
      applyPromo: (code) => update({ action: "promo", code }, "Промокод применён"),
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
