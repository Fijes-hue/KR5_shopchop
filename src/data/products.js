import products from "./products.json";
const base = import.meta.env.BASE_URL;

export const assetUrl = (src) => {
  if (!src) return src;
  if (/^(https?:)?\/\//.test(src) || src.startsWith("data:")) return src;
  return `${base}${String(src).replace(/^\/+/, "")}`;
};

export { products };

export const getProductById = (id) => products.find((p) => p.id === id);

export const formatPrice = (n) => n.toLocaleString("ru-RU") + " руб.";
