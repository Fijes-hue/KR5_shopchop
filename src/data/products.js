import products from "./products.json";

export { products };

export const getProductById = (id) => products.find((p) => p.id === id);

export const formatPrice = (n) => n.toLocaleString("ru-RU") + " руб.";
