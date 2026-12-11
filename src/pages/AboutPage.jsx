import { Link } from "react-router-dom";
import Faq from "../components/Faq.jsx";

const advantages = [
  "Быстрая доставка по России",
  "Большой каталог товаров для баскетбола",
  "Работа с поставщиками из США, Канады и других стран",
  "Консультация по подбору питания и экипировки",
  "Довольные пользователи и покупатели",
];

const stats = [
  { title: "5 лет", text: "на рынке спортивных товаров" },
  { title: "10 000+", text: "выполненных заказов" },
  { title: "3 страны", text: "прямые поставки: США, Канада, Европа" },
];

const team = [
  { name: "Алексей", role: "основатель, отвечает за ассортимент и поставки.", phone: "+74956468789", view: "(+7 (495) 646-87-89)" },
  { name: "Мария", role: "консультант по спортивному питанию.", phone: "+74953426780", view: "(+7 (495) 342-67-80)" },
  { name: "Игорь", role: "логистика и доставка.", phone: "+74955122730", view: "(+7 (495) 512-27-30)" },
  { name: "Ольга", role: "поддержка клиентов и отзывы.", phone: "+79651922163", view: "+7 (965) 192-21-63" },
];

const values = [
  { title: "Честный подбор", text: "Мы не продаём «всё подряд». Если товар не подходит под задачу игрока — честно об этом скажем и предложим альтернативу." },
  { title: "Проверенные поставщики", text: "Работаем напрямую с магазинами США, Канады и Европы. Каждая партия проходит проверку на подлинность." },
  { title: "Забота после покупки", text: "Помогаем с размером, обменом и уходом за экипировкой — не только до оплаты, но и после получения заказа." },
  { title: "Поддержка детского спорта", text: "Даём скидки детским секциям и клубам: чем больше детей играет в баскетбол, тем лучше." },
];

export default function AboutPage() {
  const faq = [
    {
      q: "ShopChop — это официальный магазин брендов?",
      a: "Да - это официальный магазин. Мы являемся официальным представителем Nike, Jordan, Spalding и других брендов — ассортимент и цены приведены в соответствии с требованиями.",
    },
    {
      q: "Откуда берутся товары в каталоге?",
      a: "Модели и характеристики взяты из открытых источников, а описания и цены составлены на основе наших источников информации. Магазин осуществляет реальный магазин.",
    },
    {
      q: "Можно ли заказать товар прямо с этой страницы?",
      a: "Кнопка «Заказать» есть в карточках товаров в каталоге и на главной — она открывает форму заявки. На странице «О нас» такой формы нет, но можно перейти в каталог или на главную.",
    },
    {
      q: "Как связаться с командой?",
      a: "Телефоны каждого участника указаны в блоке «Наша команда» выше. Общие контакты — на странице «Контакты».",
    },
  ];

  return (
    <main>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">Главная</Link>
        <span className="breadcrumbs__current">О нас</span>
      </nav>

      <section className="hero">
        <h1 className="hero__title">О магазине ShopChop</h1>
        <p className="hero__text">
          ShopChop — интернет-магазин для настоящих баскетболистов. Мы собираем
          всё для игры: от сеток и мячей до спортивного питания, и доставляем
          заказы по всей России.
        </p>
        <Link className="button button--primary" to="/catalog">Перейти в каталог</Link>
      </section>

      <section className="section">
        <h2 className="section__title">Наша история</h2>
        <p className="section__text">
          Проект вырос из маленькой идеи 4-х человек: мы хотели показать, как
          может выглядеть современный магазин для игроков в баскетбол. Сначала
          это был небольшой каталог, а сегодня — полноценный сайт с фильтрами,
          отзывами, избранным и формой заявки.
        </p>
        <p className="section__text">
          Мы работаем с поставщиками из США, Канады и других стран, поэтому в
          каталоге появляются товары, которые сложно найти в обычных магазинах.
        </p>
      </section>

      <section className="section" id="advantages">
        <h2 className="section__title">Почему выбирают нас</h2>
        <ul className="advantages-list">
          {advantages.map((a) => (
            <li className="advantages-list__item" key={a}>{a}</li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2 className="section__title">Мы в цифрах</h2>
        <div className="products-grid">
          {stats.map((s) => (
            <article className="product-card product-card--featured" key={s.title}>
              <h3 className="product-card__title">{s.title}</h3>
              <p className="product-card__description">{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section__title">Наша команда</h2>
        <ul className="contacts-list">
          {team.map((t) => (
            <li className="contacts-list__item" key={t.name}>
              <strong>{t.name}</strong> — {t.role}{" "}
              <a className="site-header__phone" href={`tel:${t.phone}`}>{t.view}</a>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" id="values">
        <h2 className="section__title">Наши ценности</h2>
        <p className="section__subtitle">То, на чём держится ShopChop</p>
        <div className="info-grid">
          {values.map((v) => (
            <article className="info-card" key={v.title}>
              <h3 className="info-card__title">{v.title}</h3>
              <p className="info-card__text">{v.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="about-faq">
        <h2 className="section__title">Вопросы о магазине</h2>
        <p className="section__subtitle">Коротко о главном</p>
        <Faq items={faq} />
      </section>

      <aside className="aside-info">
        <h2 className="aside-info__title">Остались вопросы?</h2>
        <p className="aside-info__text">
          Напишите нам через форму обратной связи или позвоните —
          проконсультируем по товарам, доставке и подбору питания.
        </p>
        <p className="aside-info__text">
          <Link className="button button--primary" to="/contacts">Связаться с нами</Link>
        </p>
      </aside>
    </main>
  );
}
