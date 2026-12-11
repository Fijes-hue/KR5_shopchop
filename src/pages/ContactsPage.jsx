import { Link, useOutletContext } from "react-router-dom";

const howToFind = [
  { title: "На метро", text: "От станции «ВДНХ» — выход к проспекту Мира, далее 7 минут пешком в сторону ТРК «Европолис»." },
  { title: "На машине", text: "Въезд на подземную парковку ТРК «Европолис» со стороны проспекта Мира. Первые 2 часа — бесплатно." },
  { title: "Часы работы", list: ["Пн–Пт: 9:00 – 20:00", "Сб–Вс: 10:00 – 18:00", "Самовывоз: до 19:00 в будни"] },
  { title: "Пункт выдачи", text: "2-й этаж ТРК «Европолис», зона спортивных магазинов, стойка «ShopChop». При себе иметь номер заказа." },
];

const requisites = [
  { title: "Организация", list: ["ООО «ШопЧоп»", "ИНН 0000000000", "ОГРН 0000000000000"] },
  { title: "Юридический адрес", list: ["129090, г. Москва", "проспект Мира, 211, корпус 2", "ТРК «Европолис», офис 12"] },
  { title: "Банковские данные", list: ["Р/с 40702810000000000000", "БИК 044525000", "К/с 30101810000000000000"] },
  { title: "Для писем", list: ["Общие вопросы: info@shopchop.ru", "Клубы и секции: clubs@shopchop.ru", "Возвраты: returns@shopchop.ru"] },
];

const MAP_LINK = "https://www.openstreetmap.org/?mlat=55.845&mlon=37.662#map=16/55.845/37.662";

function InfoCards({ items }) {
  return (
    <div className="info-grid">
      {items.map((c) => (
        <article className="info-card" key={c.title}>
          <h3 className="info-card__title">{c.title}</h3>
          {c.text && <p className="info-card__text">{c.text}</p>}
          {c.list && (
            <ul className="info-card__list">
              {c.list.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </div>
  );
}

export default function ContactsPage() {
  const { openOrder } = useOutletContext();

  return (
    <main>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">Главная</Link>
        <span className="breadcrumbs__current">Контакты</span>
      </nav>

      <section className="section">
        <h1 className="section__title">Контакты</h1>
        <p className="section__text">
          Здесь размещается контактная информация учебного интернет-магазина.
        </p>
        <ul className="contacts-list">
          <li className="contacts-list__item">
            Адрес: ТРК «Европолис», проспект Мира, 211, корпус 2, Москва
          </li>
          <li className="contacts-list__item">Телефон: +7 (495) 646-87-80</li>
          <li className="contacts-list__item">
            Когда можно позвонить: Пн–Пт: с 9:00 до 20:00 <strong>/</strong>{" "}
            Сб–Вс: с 10:00 до 18:00. (Вне этого времени оставьте заявку через
            форму — мы перезвоним.)
          </li>
          <li className="contacts-list__item">
            E-mail:{" "}
            <a href="mailto:info@shopchop.ru">info@shopchop.ru</a>
          </li>
          <li className="contacts-list__item">
            ВКонтакте{" "}
            <a href="https://vk.com/" target="_blank" rel="noopener noreferrer">
              https://vk.com/shopchop
            </a>
          </li>
          <li className="contacts-list__item">
            Telegram:{" "}
            <a href="https://t.me/shopchop" target="_blank" rel="noopener noreferrer">
              @shopchop
            </a>
          </li>
        </ul>
      </section>

      <section className="section">
        <h2 className="section__title">Мы на карте</h2>
        <div className="contacts-map">
          <iframe
            width="100%"
            height="360"
            src="https://www.openstreetmap.org/export/embed?bbox=37.65457749366761%2C55.84209676505083%2C37.66873955726624%2C55.848072093059386&layer=mapnik"
            style={{ border: 0 }}
            loading="lazy"
            title="Карта: местоположение магазина"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <a className="button button--secondary" href={MAP_LINK} target="_blank" rel="noopener noreferrer">
          Открыть на карте
        </a>
      </section>

      <section className="section" id="feedback">
        <h2 className="section__title">Обратная связь</h2>
        <p className="section__text">Для отправки заявки используйте форму в модальном окне.</p>
        <button className="button button--primary" type="button" onClick={() => openOrder()}>
          Перейти к форме
        </button>
      </section>

      <section className="section" id="how-to-find">
        <h2 className="section__title">Как нас найти</h2>
        <p className="section__subtitle">Самовывоз и время работы</p>
        <InfoCards items={howToFind} />
        <div className="section__actions">
          <a className="button button--secondary" href={MAP_LINK} target="_blank" rel="noopener noreferrer">
            Открыть на карте
          </a>
        </div>
      </section>

      <section className="section" id="requisites">
        <h2 className="section__title">Реквизиты</h2>
        <p className="section__subtitle">Для договоров и официальных запросов</p>
        <InfoCards items={requisites} />
      </section>
    </main>
  );
}
