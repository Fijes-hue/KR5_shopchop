// Генератор src/data/products.json из старых HTML-файлов (папка old-site/).
// Запуск: npm run products
// Карточные данные берутся из catalog.html, подробные — из *_product.html.
// Если какого-то *_product.html нет в old-site/, товар всё равно попадёт
// в products.json (только с данными из каталога).
import fs from "node:fs";
import path from "node:path";
import * as cheerio from "cheerio";

const SRC = "./old-site";
const OUT = "./src/data/products.json";

const idMap = {
  "Jor_product.html": "jordan-ball",
  "Spal_product.html": "spalding-ball",
  "Wil_product.html": "wilson-ball",
  "Meshock_product.html": "ball-bag",
  "Jor6_product.html": "jordan-6-retro",
  "Suit_Nike.html": "nike-suit",
  "Creatin_product.html": "creatine",
  "Protein_product.html": "protein-whey",
  "Gainer_product.html": "gainer-mass",
  "Primeraft1_product.html": "isotonic-primeraft",
  "isotonic2_product.html": "isotonic-energy",
  "isotonic3_product.html": "isotonic-forsio",
  "napulsnik_product.html": "wristband-nike",
  "nakolennik_product.html": "knee-brace",
  "BottleGator_product.html": "bottle-gatorade",
};

const clean = (s) => s.replace(/\s+/g, " ").trim();
const toNumber = (s) => Number(s.replace(/\D/g, ""));
const toPublicPath = (src) => "/" + src.replace(/^\.?\/?/, "");
const load = (file) =>
  cheerio.load(fs.readFileSync(path.join(SRC, file), "utf8"));

// 1. Карточки из catalog.html
const $c = load("catalog.html");
const cards = [];
$c("article.product-card").each((i, el) => {
  const card = $c(el);
  const file = card.find("a.product-card__details").attr("href");
  const img = card.find("img.product-image");
  cards.push({
    file,
    order: i,
    shortTitle: clean(card.find(".product-card__title").text()),
    shortDescription: clean(card.find(".product-card__description").text()),
    price: toNumber(card.find(".product-card__price").text()),
    image: toPublicPath(img.attr("src") ?? ""),
    alt: clean(img.attr("alt") ?? ""),
  });
});

// 2. Подробности из *_product.html (если файл есть)
const products = cards.map((card) => {
  const id = idMap[card.file] ?? card.file.replace(/\.html$/, "").toLowerCase();
  const product = {
    id,
    title: card.shortTitle,
    shortTitle: card.shortTitle,
    price: card.price,
    image: card.image,
    alt: card.alt,
    shortDescription: card.shortDescription,
    category: "popular",
    featured: card.order < 6,
    specs: [],
    description: card.shortDescription,
    highlights: [],
  };

  const full = path.join(SRC, card.file);
  if (!fs.existsSync(full)) {
    console.warn(`⚠ Нет файла ${card.file} — товар «${card.shortTitle}» взят только из каталога`);
    return product;
  }

  const $ = load(card.file);
  const title = clean($("h1.product-page__title").text());
  if (title) product.title = title;
  const price = toNumber($(".product-page__price").text());
  if (price) product.price = price;
  const img = $("img.product-page__image");
  if (img.attr("src")) product.image = toPublicPath(img.attr("src"));
  if (img.attr("alt")) product.alt = clean(img.attr("alt"));

  product.specs = $(".product-page__specs li")
    .map((_, li) => {
      const label = clean($(li).find("strong").text()).replace(/:$/, "");
      const full = clean($(li).text());
      return { label, value: clean(full.replace(/^[^:]*:/, "")) };
    })
    .get();

  const text = clean($(".product-page__text").text());
  if (text) product.description = text;

  product.highlights = $(".info-card")
    .map((_, el) => {
      const b = $(el);
      const p = clean(b.find(".info-card__text").text());
      const li = b.find("li").map((_, x) => clean($(x).text())).get();
      return { title: clean(b.find(".info-card__title").text()), text: p || li.join("; ") };
    })
    .get();

  return product;
});

const output = JSON.stringify(products, null, 2) + "\n";

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, output, "utf8");
console.log(`✔ Готово: ${products.length} товаров → ${OUT}`);
