import { Link, NavLink, useNavigate } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import { assetUrl } from "../data/products.js";

const navClass = ({ isActive }) =>
  "site-nav__link" + (isActive ? " site-nav__link--active" : "");

export default function Header({ onOpenModal }) {
  const { ids } = useFavorites();
  const { count } = useCart();
  const navigate = useNavigate();

  const onSearch = (e) => {
    e.preventDefault();
    const q = String(new FormData(e.target).get("q") ?? "").trim();
    navigate(q ? `/catalog?q=${encodeURIComponent(q)}` : "/catalog");
  };

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="site-header__left">
          <Link className="site-header__logo" to="/">
            <img
              src={assetUrl("/images/lOGO.jpeg")}
              alt="Логотип ShopChop — оранжевый круглый знак магазина баскетбольной экипировки"
              className="site-header__logo-img"
            />
            <span className="site-header__logo-text">ShopChop</span>
          </Link>

          <form
            className="site-header__search"
            onSubmit={onSearch}
            role="search"
          >
            <input
              className="site-header__search-input"
              type="search"
              name="q"
              placeholder="Например: протеин"
              aria-label="Поиск товаров"
            />
            <button
              className="site-header__search-btn button button--primary"
              type="submit"
            >
              Найти
            </button>
          </form>

          <div className="site-header__actions">
            <div className="site-header__contacts">
              <a className="site-header__phone" href="tel:+74956468780">
                +7 (495) 646-87-80
              </a>
            </div>

            <button
              className="header-action"
              type="button"
              aria-label="Избранное"
              title="Избранное"
              onClick={() => onOpenModal("favorites")}
            >
              <svg
                className="header-action__icon"
                viewBox="0 0 24 24"
                width="22"
                height="22"
                aria-hidden="true"
              >
                <path d="M12 21s-7.5-4.9-9.6-9.2C.9 8.6 2.6 5.2 6 4.6c2-.4 3.9.5 5 2.1 1.1-1.6 3-2.5 5-2.1 3.4.6 5.1 4 3.6 7.2C19.5 16.1 12 21 12 21z" />
              </svg>
              {ids.length > 0 && (
                <span className="header-action__badge">{ids.length}</span>
              )}
            </button>

            <button
              className="header-action"
              type="button"
              aria-label="Личный кабинет"
              title="Личный кабинет"
              onClick={() => onOpenModal("account")}
            >
              <svg
                className="header-action__icon"
                viewBox="0 0 24 24"
                width="22"
                height="22"
                aria-hidden="true"
              >
                <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z" />
              </svg>
            </button>

            <ThemeToggle />

            <button
              className="header-action"
              type="button"
              aria-label="Корзина"
              title="Корзина"
              onClick={() => onOpenModal("cart")}
            >
              <svg
                className="header-action__icon"
                viewBox="0 0 24 24"
                width="22"
                height="22"
                aria-hidden="true"
              >
                <path d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM1 2v2h2l3.6 7.6-1.4 2.4A2 2 0 0 0 7 17h12v-2H7.4l1.1-2h7.5a2 2 0 0 0 1.7-1l3.6-6.5A1 1 0 0 0 20.4 4H5.2L4.3 2H1z" />
              </svg>
              {count > 0 && (
                <span className="header-action__badge">{count}</span>
              )}
            </button>
          </div>
        </div>

        <nav className="site-nav" aria-label="Основная навигация">
          <ul className="site-nav__list">
            <li className="site-nav__item">
              <NavLink className={navClass} to="/" end>
                Главная
              </NavLink>
            </li>
            <li className="site-nav__item">
              <NavLink className={navClass} to="/catalog">
                Каталог
              </NavLink>
            </li>
            <li className="site-nav__item">
              <NavLink className={navClass} to="/about">
                О нас
              </NavLink>
            </li>
            <li className="site-nav__item">
              <NavLink className={navClass} to="/contacts">
                Контакты
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
