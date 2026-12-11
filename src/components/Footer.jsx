import { Link } from "react-router-dom";
import { assetUrl } from "../data/products.js";

export default function Footer({ onOpenModal }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__col site-footer__col--brand">
          <Link className="site-footer__logo" to="/">
            <img
              className="site-footer__logo-img"
              src={assetUrl("/images/lOGO.jpeg")}
              width="40"
              height="40"
              alt="Логотип ShopChop — оранжевый круглый знак магазина баскетбольной экипировки"
            />
            <span className="site-footer__logo-text site-footer__title">
              ShopChop
            </span>
          </Link>
          <p className="site-footer__slogan">
            ShopChop интернет-магазин для настоящих баскетболистов: экипировка,
            инвентарь и спортивное питание с доставкой по России.
          </p>
        </div>

        <div className="site-footer__col site-footer__col--nav">
          <h2 className="site-footer__title">Разделы</h2>
          <ul className="site-footer__nav">
            <li>
              <Link className="site-footer__link" to="/">
                Главная
              </Link>
            </li>
            <li>
              <Link className="site-footer__link" to="/catalog">
                Каталог
              </Link>
            </li>
            <li>
              <Link className="site-footer__link" to="/about">
                О нас
              </Link>
            </li>
            <li>
              <Link className="site-footer__link" to="/contacts">
                Контакты
              </Link>
            </li>
          </ul>
        </div>

        <div className="site-footer__col site-footer__col--contacts">
          <h2 className="site-footer__title">Контакты</h2>
          <p className="site-footer__contact">
            <span className="site-footer__contact-label">Адрес:</span>
            <span className="site-footer__address">
              ТРК «Европолис», проспект Мира, 211, корпус 2, Москва
            </span>
          </p>
          <p className="site-footer__contact">
            <span className="site-footer__contact-label">Телефон:</span>
            <span className="site-footer__phone-row">
              <a className="site-footer__link" href="tel:+74956468780">
                +7 (495) 646-87-80
              </a>
              <button
                className="site-footer__phone-info"
                type="button"
                aria-label="Показать часы работы телефона"
                title="Когда можно позвонить"
                onClick={() => onOpenModal("phone")}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  aria-hidden="true"
                >
                  <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.6a1 1 0 0 1-.25 1l-2.22 2.2z" />
                </svg>
              </button>
            </span>
          </p>
          <div className="site-footer__social">
            <a
              className="site-footer__social-btn site-footer__social-btn--mail"
              href="mailto:info@shopchop.ru"
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                aria-hidden="true"
              >
                <path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm0 2v.4l8 5 8-5V7H4zm0 2.6V17h16V9.6l-7.45 4.66a1 1 0 0 1-1.1 0L4 9.6z" />
              </svg>
              E-mail
            </a>
          </div>
        </div>

        <div className="site-footer__col site-footer__col--social">
          <h2 className="site-footer__title">Мы в соцсетях</h2>
          <div className="site-footer__social">
            <a
              className="site-footer__social-btn site-footer__social-btn--vk"
              href="https://vk.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                aria-hidden="true"
              >
                <path d="M13.16 17.5c-5.1 0-8.02-3.5-8.14-9.32h2.56c.08 4.27 1.98 6.08 3.48 6.45V8.18h2.4v3.68c1.48-.16 3.03-1.85 3.56-3.68h2.4a7.15 7.15 0 0 1-3.28 4.63 7.4 7.4 0 0 1 3.85 4.69h-2.65c-.5-1.76-1.93-3.12-3.88-3.31v3.31h-.3z" />
              </svg>
              ВКонтакте
            </a>
            <a
              className="site-footer__social-btn site-footer__social-btn--tg"
              href="https://t.me/shopchop"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                aria-hidden="true"
              >
                <path d="M9.04 15.47 8.9 19.1c.44 0 .63-.19.86-.41l2.06-1.98 4.27 3.13c.78.43 1.34.2 1.55-.72l2.8-13.1c.25-1.15-.42-1.6-1.17-1.32L2.2 9.9c-1.12.44-1.11 1.07-.19 1.35l4.53 1.42L17.06 6.3c.5-.33.96-.15.58.18z" />
              </svg>
              Telegram
            </a>
          </div>
          <p className="site-footer__slogan">
            Пишите — ответим в рабочее время.
          </p>
        </div>
      </div>
      <p className="site-footer__text">
        &copy; 2026 ShopChop. Все права защищены.
      </p>
    </footer>
  );
}
