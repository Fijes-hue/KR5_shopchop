import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import useReveal from "../hooks/useReveal.js";
import { assetUrl, formatPrice } from "../data/products.js";

export default function ProductCard({
  product,
  onOrder,
  onQuickView,
  revealDelay = 0,
}) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { add } = useCart();
  const [cardRef, revealed] = useReveal();
  const fav = isFavorite(product.id);

  return (
    <article
      ref={cardRef}
      className={
        "product-card product-card--featured reveal-card" +
        (revealed ? " reveal-card--visible" : "")
      }
      style={{ "--reveal-delay": `${revealDelay}ms` }}
    >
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
          loading="lazy"
        />
        {onQuickView && (
          <button
            className="product-card__quick"
            type="button"
            aria-label={`Быстрый просмотр: ${product.title}`}
            onClick={() => onQuickView(product)}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M12 5c-5.2 0-9.4 3.5-11 7 1.6 3.5 5.8 7 11 7s9.4-3.5 11-7c-1.6-3.5-5.8-7-11-7zm0 11.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9zm0-2.2a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6z" />
            </svg>
            <span>Быстрый просмотр</span>
          </button>
        )}
      </div>
      <h3 className="product-card__title">
        {product.shortTitle ?? product.title}
      </h3>
      <p className="product-card__description">{product.shortDescription}</p>
      <p className="product-card__price">Цена: {formatPrice(product.price)}</p>

      <button
        className="button button--primary product-card__cart"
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
