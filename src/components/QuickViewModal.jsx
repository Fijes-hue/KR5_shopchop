import { Link } from "react-router-dom";
import Modal from "./Modal.jsx";
import { useCart } from "../context/CartContext.jsx";
import { assetUrl, formatPrice } from "../data/products.js";

/**
 * Быстрый просмотр товара в модальном окне.
 * product === null — окно закрыто.
 */
export default function QuickViewModal({ product, onClose, onOrder }) {
  const { add } = useCart();

  return (
    <Modal
      open={Boolean(product)}
      onClose={onClose}
      title="Быстрый просмотр"
      className="quick-view__content"
    >
      {product && (
        <div className="quick-view">
          <div className="quick-view__media">
            <img
              className="quick-view__image"
              src={assetUrl(product.image)}
              alt={product.alt}
            />
          </div>

          <div className="quick-view__info">
            <h3 className="quick-view__title">{product.title}</h3>
            <p className="quick-view__price">{formatPrice(product.price)}</p>
            <p className="quick-view__text">
              {product.shortDescription || product.description}
            </p>

            {product.specs?.length > 0 && (
              <ul className="quick-view__specs">
                {product.specs.map((spec) => (
                  <li key={spec.label}>
                    <strong>{spec.label}:</strong> {spec.value}
                  </li>
                ))}
              </ul>
            )}

            <div className="quick-view__actions">
              <button
                className="button button--primary"
                type="button"
                onClick={() => add(product.id)}
              >
                В корзину
              </button>
              <button
                className="button button--secondary"
                type="button"
                onClick={() => onOrder(product.title)}
              >
                Заказать
              </button>
              <Link
                className="button button--secondary quick-view__details"
                to={`/product/${product.id}`}
                onClick={onClose}
              >
                Все характеристики
              </Link>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
