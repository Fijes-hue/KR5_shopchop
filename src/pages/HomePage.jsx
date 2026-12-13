import { Link, useOutletContext } from "react-router-dom";
import { products } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";
import Faq from "../components/Faq.jsx";

const advantages = [
  "Быстрая доставка",
  "Большой каталог товаров",
  "Работа с поставщиками из США, Канады и других стран",
  "Довольные пользователи и покупатели",
];

const steps = [
  {
    title: "Выберите товар",
    text: "Откройте каталог, сравните характеристики и добавьте нужное в избранное. Если сомневаетесь — напишите консультанту.",
  },
  {
    title: "Оформите заявку",
    text: "Нажмите «Заказать», укажите имя, телефон и удобную дату связи. Мы перезвоним, подтвердим наличие и поможем с размером.",
  },
  {
    title: "Получите доставку",
    text: "Отправляем по Москве в день заказа, по России — курьерскими службами. Оплата при получении или онлайн — на ваш выбор.",
  },
];

const delivery = [
  {
    title: "Доставка по Москве",
    items: [
      "Курьером — 300 ₽, бесплатно от 5 000 ₽",
      "В день заказа при оформлении до 14:00",
      "Самовывоз из ТРК «Европолис» — бесплатно",
    ],
  },
  {
    title: "Доставка по России",
    items: [
      "СДЭК / Почта России — от 350 ₽",
      "Срок — 2–7 дней в зависимости от региона",
      "Бесплатно при заказе от 10 000 ₽",
    ],
  },
  {
    title: "Способы оплаты",
    items: ["Банковской картой онлайн", "СБП по QR-коду", "Наличными или картой при получении"],
  },
  {
    title: "Возврат и обмен",
    items: [
      "14 дней на возврат с момента получения",
      "Товар без следов использования, с ярлыками",
      "Обмен размера — бесплатно один раз",
    ],
  },
];

const reviews = [
  {
    name: "Алексей",
    date: "12 ноября 2026",
    stars: 5,
    text: "Заказывал кроссовки Jordan 6 Retro — пришли за день, размер подошёл идеально. Консультант помог выбрать по длине стопы, очень доволен.",
    product: "Jordan 6 Retro «Olympic»",
  },
  {
    name: "Мария",
    date: "5 ноября 2026",
    stars: 5,
    text: "Берём мячи и форму для секции. Отдельное спасибо за скидку для клубов — экономия ощутимая, а качество стабильное.",
    product: "мяч Spalding",
  },
  {
    name: "Дмитрий",
    date: "28 октября 2026",
    stars: 4,
    text: "Взял уличный мяч Spalding — держит покрытие отлично. Единственное, хотелось бы больше расцветок в наличии, но в целом всё супер.",
    product: "мяч Spalding",
  },
];

const faq = [
  {
    q: "Как правильно подобрать размер баскетбольных кроссовок?",
    a: "Ориентируйтесь на размерную сетку конкретного бренда — у разных производителей она может отличаться. Лучше всего измерить длину стопы в сантиметрах и сравнить с таблицей размеров на странице товара. Для баскетбольных кроссовок рекомендуется оставлять небольшой запас (примерно 0,5–1 см) для комфорта и плотного шнурования. Если сомневаетесь, напишите нам параметры стопы — поможем с выбором.",
  },
  {
    q: "Какие товары обязательно нужны начинающему баскетболисту?",
    a: "Минимальный набор: баскетбольные кроссовки с хорошей амортизацией и поддержкой голеностопа, форма (шорты и майка из дышащей ткани), носки для спорта (лучше с усилением в зонах нагрузки) и мяч подходящего размера (для взрослых — размер 7, для подростков — 6, для детей — 5). Дополнительно пригодятся компрессионные рукава, наколенники и сумка для инвентаря.",
  },
  {
    q: "Чем отличаются мячи для зала и для улицы?",
    a: "Мячи для зала обычно делают из кожи или мягкой синтетики — они дают лучшее сцепление в помещении, но быстро изнашиваются на асфальте. Уличные мячи имеют более прочную резиновую поверхность, устойчивую к истиранию и влаге. Универсальные модели подходят для обоих покрытий, но уступают специализированным по долговечности и ощущениям.",
  },
  {
    q: "Можно ли вернуть или обменять товар, если не подошёл размер?",
    a: "Да, вы можете вернуть или обменять товар в течение 14 дней с момента получения, если он не был в использовании и сохранены упаковка и ярлыки. Для оформления возврата свяжитесь с нашей службой поддержки — мы подскажем порядок действий.",
  },
  {
    q: "Как ухаживать за баскетбольной экипировкой, чтобы она прослужила дольше?",
    a: "Кроссовки после каждой тренировки протирайте снаружи влажной тканью, а внутри используйте специальные дезодоранты или вкладывайте сушильные шарики. Стирать кроссовки в машинке не рекомендуется. Форму стирайте при температуре не выше 30–40 °C, избегая агрессивных отбеливателей. Мяч протирайте от пыли и влаги, не оставляйте надолго под прямыми солнечными лучами или на морозе — это портит покрытие.",
  },
];

export default function HomePage() {
  const { openOrder, openQuickView } = useOutletContext();
  const popular = products.filter((p) => p.featured);

  return (
    <main>
      <section className="hero">
        <h1 className="hero__title">
          Магазин ShopChop - магазин для настоящего баскетболиста
        </h1>
        <p className="hero__text">
          ShopChop - место, где можно приобрести с доставкой все для игры в
          баскетбол, начиная от сеток, заканчивая спортивным питанием.
        </p>
        <button
          className="button button--primary"
          type="button"
          onClick={() =>
            document.getElementById("popular")?.scrollIntoView({ behavior: "smooth" })
          }
        >
          Перейти к товарам
        </button>
      </section>

      <section className="section" id="advantages">
        <h2 className="section__title">Наши преимущества</h2>
        <ul className="advantages-list">
          {advantages.map((a) => (
            <li className="advantages-list__item" key={a}>{a}</li>
          ))}
        </ul>
      </section>

      <section className="section" id="popular">
        <h2 className="section__title">Популярные товары</h2>
        <div className="products-grid">
          {popular.map((p, index) => (
            <ProductCard
              key={p.id}
              product={p}
              onOrder={openOrder}
              onQuickView={openQuickView}
              revealDelay={Math.min(index, 5) * 70}
            />
          ))}
        </div>
      </section>

      <aside className="aside-info">
        <h2 className="aside-info__title">Информация для клубов</h2>
        <p className="aside-info__text">
          Для наших постоянных покупателей и баскетбольных клубов мы предлагаем
          скидки в размере 20%, если имеете карту постоянного покупателя и
          совершаете покупки от 10 000р.
        </p>
      </aside>

      <section className="section" id="how-to-order">
        <h2 className="section__title">Как сделать заказ</h2>
        <p className="section__subtitle">Три простых шага до новой экипировки</p>
        <ol className="steps-list">
          {steps.map((s, i) => (
            <li className="steps-list__item" key={s.title}>
              <span className="steps-list__num" aria-hidden="true">{i + 1}</span>
              <div className="steps-list__body">
                <h3 className="steps-list__title">{s.title}</h3>
                <p className="steps-list__text">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="section__actions">
          <Link className="button button--primary" to="/catalog">Перейти в каталог</Link>
        </div>
      </section>

      <section className="section" id="delivery">
        <h2 className="section__title">Доставка и оплата</h2>
        <p className="section__subtitle">Наши условия доставки</p>
        <div className="info-grid">
          {delivery.map((d) => (
            <article className="info-card" key={d.title}>
              <h3 className="info-card__title">{d.title}</h3>
              <ul className="info-card__list">
                {d.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="reviews">
        <h2 className="section__title">Отзывы покупателей</h2>
        <p className="section__subtitle">Что говорят наши пользователи о товарах</p>
        <div className="reviews-grid">
          {reviews.map((r) => (
            <article className="review-card" key={r.name + r.date}>
              <div className="review-card__head">
                <h3 className="review-card__name">{r.name}</h3>
                <p className="review-card__date">{r.date}</p>
              </div>
              <p className="review-card__stars" aria-label={`Оценка ${r.stars} из 5`}>
                {"★".repeat(r.stars)}
                {"☆".repeat(5 - r.stars)}
              </p>
              <p className="review-card__text">{r.text}</p>
              <p className="review-card__product">Товар: {r.product}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="faq">
        <h2 className="section__title">Часто задаваемые вопросы</h2>
        <p className="section__subtitle">Ответы на вопросы</p>
        <Faq items={faq} />
      </section>
    </main>
  );
}
