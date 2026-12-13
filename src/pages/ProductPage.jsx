import { useEffect } from "react";
import { Link, useOutletContext, useParams } from "react-router-dom";
import NotFoundPage from "./NotFoundPage.jsx";
import { useCart } from "../context/CartContext.jsx";
import { assetUrl, getProductById, formatPrice } from "../data/products.js";
import RecentlyViewed, { trackRecentlyViewed } from "../components/RecentlyViewed.jsx";

export default function ProductPage() {
  const { openOrder, openQuickView } = useOutletContext();
  const { id } = useParams();
  const product = getProductById(id);
  const { add } = useCart();

  useEffect(() => {
    if (product) {
      document.title = `${product.title} — ShopChop`;
      trackRecentlyViewed(product.id);
    }
    return () => {
      document.title = "ShopChop — интернет-магазин";
    };
  }, [product]);

  if (!product) return <NotFoundPage />;

  return (
    <main>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">
          Главная
        </Link>{" "}
        <Link className="breadcrumbs__link" to="/catalog">
          Каталог
        </Link>
        <span className="breadcrumbs__current">{product.title}</span>
      </nav>

      <section className="section product-page">
        <div className="product-page__media">
          <img
            className="product-page__image"
            src={assetUrl(product.image)}
            alt={product.alt}
          />
        </div>

        <div className="product-page__info">
          <h1 className="product-page__title">{product.title}</h1>
          <p className="product-page__price">{formatPrice(product.price)}</p>

          {product.specs.length > 0 && (
            <ul className="product-page__specs">
              {product.specs.map((s) => (
                <li key={s.label}>
                  <strong>{s.label}:</strong> {s.value}
                </li>
              ))}
            </ul>
          )}

          <p className="product-page__text">{product.description}</p>

          <button
            className="button button--primary"
            type="button"
            onClick={() => add(product.id)}
          >
            В корзину
          </button>
          <div className="product-page__actions">
            <Link className="button button--secondary" to="/catalog">
              Назад в каталог
            </Link>
            <button
              className="button button--primary"
              type="button"
              onClick={() => openOrder(product.title)}
            >
              Заказать
            </button>
          </div>
        </div>
      </section>

      {product.highlights.length > 0 && (
        <section className="section">
          <h2 className="section__title">Кратко о товаре</h2>
          <div className="info-grid">
            {product.highlights.map((h) => (
              <article className="info-card" key={h.title}>
                <h3 className="info-card__title">{h.title}</h3>
                <p className="info-card__text">{h.text}</p>
              </article>
            ))}
          </div>
        </section>
      )}
      <RecentlyViewed currentProductId={product.id} openQuickView={openQuickView} />
    </main>
  );
}
