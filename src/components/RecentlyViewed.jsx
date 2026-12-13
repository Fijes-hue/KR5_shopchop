import { useEffect, useState } from "react";
import { products } from "../data/products.js";
import ProductCard from "./ProductCard.jsx";

const STORAGE_KEY = "recently-viewed-products";
const MAX_ITEMS = 8;

function readRecentlyViewed() {
  try {
    const ids = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(ids) ? ids.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

export function trackRecentlyViewed(productId) {
  const ids = readRecentlyViewed().filter((id) => id !== String(productId));
  ids.unshift(String(productId));
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids.slice(0, MAX_ITEMS)));
  } catch {
    // Просмотр товара работает и без доступного хранилища.
  }
}

export default function RecentlyViewed({ currentProductId, openQuickView }) {
  const [ids, setIds] = useState(readRecentlyViewed);

  useEffect(() => {
    setIds(readRecentlyViewed());
  }, [currentProductId]);

  const viewed = ids
    .filter((id) => id !== String(currentProductId))
    .map((id) => products.find((product) => String(product.id) === id))
    .filter(Boolean)
    .slice(0, 4);

  if (!viewed.length) return null;

  return (
    <section className="section recently-viewed" aria-labelledby="recently-viewed-title">
      <h2 className="section__title" id="recently-viewed-title">Вы недавно смотрели</h2>
      <div className="products-grid">
        {viewed.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            onQuickView={openQuickView}
            revealDelay={index * 70}
          />
        ))}
      </div>
    </section>
  );
}
