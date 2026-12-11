import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { assetUrl, formatPrice } from "../data/products.js";

export default function ProductCard({ product, onOrder }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { add } = useCart();
  const fav = isFavorite(product.id);

  return (
    <article className="product-card product-card--featured">
      <button
        className="product-card__favorite"
        type="button"
        aria-label={fav ? "Убрать из избранного" : "Добавить в избранное"}
        aria-pressed={fav}
        title={fav ? "Убрать из избранного" : "Добавить в избранное"}
        onClick={() => toggleFavorite(product.id)}
      >
        <svg
          className="product-card__favorite-icon"
          viewBox="0 0 24 24"
          width="22"
          height="22"
          aria-hidden="true"
        >
          <path d="M12 21s-7.5-4.9-9.6-9.2C.9 8.6 2.6 5.2 6 4.6c2-.4 3.9.5 5 2.1 1.1-1.6 3-2.5 5-2.1 3.4.6 5.1 4 3.6 7.2C19.5 16.1 12 21 12 21z" />
        </svg>
      </button>

      <div className="product-card__media">
        <img
          className="product-image"
          src={assetUrl(product.image)}
          alt={product.alt}
        />
      </div>
      <h3 className="product-card__title">
        {product.shortTitle ?? product.title}
      </h3>
      <p className="product-card__description">{product.shortDescription}</p>
      <p className="product-card__price">Цена: {formatPrice(product.price)}</p>

      <button
        className="button button--primary"
        type="button"
        onClick={() => add(product.id)}
      >
        В корзину
      </button>
      <div className="product-card__actions">
        <Link
          className="button button--secondary product-card__details"
          to={`/product/${product.id}`}
        >
          Подробно
        </Link>
        <button
          className="button button--primary product-card__button"
          type="button"
          onClick={() => onOrder(product.title)}
        >
          Заказать
        </button>
      </div>
    </article>
  );
}
