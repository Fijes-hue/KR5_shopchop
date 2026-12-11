import Modal from "./Modal.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { getProductById } from "../data/products.js";

export default function AppModals({ modal, onClose }) {
  const { ids, toggleFavorite } = useFavorites();
  const items = ids.map(getProductById).filter(Boolean);

  const handleLogin = (e) => {
    e.preventDefault(); // заглушка: настоящей авторизации нет
    onClose();
  };

  const handleSupport = (e) => {
    e.preventDefault();
    e.target.reset();
    onClose();
  };

  return (
    <>
      <Modal open={modal === "favorites"} onClose={onClose} title="Избранное">
        <p className="modal__text">
          Товаров в избранном: <strong>{items.length}</strong>
        </p>
        {items.length === 0 ? (
          <p>Пока ничего нет. Нажмите на сердечко в карточке товара.</p>
        ) : (
          <ul className="favorites-list">
            {items.map((p) => (
              <li className="favorites-list__item" key={p.id}>
                <span className="favorites-list__name">{p.shortTitle ?? p.title}</span>
                <button
                  className="favorites-list__remove"
                  type="button"
                  onClick={() => toggleFavorite(p.id)}
                >
                  Удалить
                </button>
              </li>
            ))}
          </ul>
        )}
      </Modal>

      <Modal open={modal === "account"} onClose={onClose} title="Личный кабинет">
        <form className="login-form" onSubmit={handleLogin}>
          <div className="login-form__field">
            <label className="login-form__label" htmlFor="login-email">Логин (e-mail)</label>
            <input
              className="login-form__input"
              id="login-email"
              name="login"
              type="email"
              autoComplete="username"
              required
              placeholder="you@example.com"
            />
          </div>
          <div className="login-form__field">
            <label className="login-form__label" htmlFor="login-password">Пароль</label>
            <input
              className="login-form__input"
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              minLength={6}
              placeholder="Минимум 6 символов"
            />
          </div>
          <div className="login-form__actions">
            <button className="button button--primary" type="submit">Войти</button>
          </div>
        </form>
      </Modal>

      <Modal
        open={modal === "phone"}
        onClose={onClose}
        title="Когда можно позвонить"
        variant="phone-hours"
      >
        <p className="phone-hours__text">
          Пн–Пт: с 9:00 до 20:00<br />
          Сб–Вс: с 10:00 до 18:00
        </p>
        <p className="phone-hours__text">
          Вне этого времени оставьте заявку через форму — мы перезвоним.
        </p>
      </Modal>

      <Modal open={modal === "support"} onClose={onClose} title="Поддержка" variant="popup">
        <hr className="popup__divider" />
        <form className="popup__form" onSubmit={handleSupport}>
          <h3 className="popup__subtitle">Написать консультанту</h3>
          <div className="popup__field">
            <label className="popup__label" htmlFor="popup-name">Ваше имя</label>
            <input
              className="popup__input"
              id="popup-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Иван"
            />
          </div>
          <div className="popup__field">
            <label className="popup__label" htmlFor="popup-contact">Телефон или e-mail</label>
            <input
              className="popup__input"
              id="popup-contact"
              name="contact"
              type="text"
              required
              placeholder="you@example.com"
            />
          </div>
          <div className="popup__field">
            <label className="popup__label" htmlFor="popup-message">Сообщение</label>
            <textarea
              className="popup__input popup__textarea"
              id="popup-message"
              name="message"
              rows={4}
              required
              placeholder="Чем можем помочь?"
            />
          </div>
          <button className="button button--primary" type="submit">Отправить</button>
        </form>
      </Modal>
    </>
  );
}
