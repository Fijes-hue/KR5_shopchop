import { useState } from "react";
import Modal from "./Modal.jsx";
import { useCart } from "../context/CartContext.jsx";
import { assetUrl, formatPrice } from "../data/products.js";

export default function CartModal({ open, onClose, onCheckout }) {
  const cart = useCart();
  const [code, setCode] = useState("");

  const submitPromo = (e) => {
    e.preventDefault();
    cart.applyPromo(code);
    setCode("");
  };

  const left = Math.max(0, cart.freeDeliveryFrom - cart.afterDiscount);
  const progress = Math.min(
    100,
    (cart.afterDiscount / cart.freeDeliveryFrom) * 100,
  );

  return (
    <Modal open={open} onClose={onClose} title="Корзина">
      {cart.status === "loading" ? (
        <p>Загрузка корзины…</p>
      ) : cart.status === "error" ? (
        <button
          type="button"
          className="button button--secondary"
          onClick={cart.reload}
        >
          Повторить загрузку корзины
        </button>
      ) : cart.lines.length === 0 ? (
        <p>Корзина пуста. Добавьте товары из каталога.</p>
      ) : (
        <>
          <div className="free-delivery">
            <p className="free-delivery__text">
              {left > 0
                ? `До бесплатной доставки: ${formatPrice(left)}`
                : "Доставка бесплатна 🎉"}
            </p>
            <div className="free-delivery__bar">
              <div
                className="free-delivery__fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <ul className="cart-list">
            {cart.lines.map(({ product, qty }) => (
              <li className="cart-list__item" key={product.id}>
                <img
                  className="cart-list__img"
                  src={assetUrl(product.image)}
                  alt=""
                />
                <div className="cart-list__info">
                  <span className="cart-list__name">
                    {product.shortTitle ?? product.title}
                  </span>
                  <span className="cart-list__price">
                    {formatPrice(product.price * qty)}
                  </span>
                </div>
                <div className="qty">
                  <button
                    type="button"
                    aria-label="Меньше"
                    onClick={() => cart.changeQty(product.id, -1)}
                  >
                    −
                  </button>
                  <span>{qty}</span>
                  <button
                    type="button"
                    aria-label="Больше"
                    onClick={() => cart.changeQty(product.id, 1)}
                  >
                    +
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <form className="promo" onSubmit={submitPromo}>
            <input
              className="order-form__input"
              placeholder="Промокод (SHOP10, CLUB20)"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              aria-label="Промокод"
            />
            <button className="button button--secondary" type="submit">
              Применить
            </button>
          </form>

          <dl className="cart-totals">
            <div>
              <dt>Товары</dt>
              <dd>{formatPrice(cart.subtotal)}</dd>
            </div>
            {cart.discount > 0 && (
              <div>
                <dt>
                  Скидка {cart.percent}% ({cart.promoCode})
                </dt>
                <dd>− {formatPrice(cart.discount)}</dd>
              </div>
            )}
            <div>
              <dt>Доставка</dt>
              <dd>
                {cart.delivery === 0 ? "бесплатно" : formatPrice(cart.delivery)}
              </dd>
            </div>
            <div className="cart-totals__total">
              <dt>Итого</dt>
              <dd>{formatPrice(cart.total)}</dd>
            </div>
          </dl>

          <div className="order-form__actions">
            <button
              className="button button--secondary"
              type="button"
              onClick={cart.clear}
            >
              Очистить
            </button>
            <button
              className="button button--primary"
              type="button"
              disabled={cart.pending}
              onClick={onCheckout}
            >
              Оформить заявку
            </button>
          </div>
        </>
      )}
    </Modal>
  );
}
