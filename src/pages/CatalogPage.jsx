import { useState } from "react";
import { Link, useOutletContext, useSearchParams } from "react-router-dom";
import { products } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";

const SORT_OPTIONS = [
  ["default", "По умолчанию"],
  ["price-asc", "Цена: сначала дешёвые"],
  ["price-desc", "Цена: сначала дорогие"],
  ["title", "Название: А–Я"],
];

export default function CatalogPage() {
  const { openOrder, openQuickView } = useOutletContext();
  const [params, setParams] = useSearchParams();
  const q = (params.get("q") ?? "").trim().toLowerCase();
  const sort = params.get("sort") ?? "default";

  const [category, setCategory] = useState("all");
  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");

  const filtered = products.filter(
    (p) =>
      (q === "" ||
        `${p.title} ${p.shortDescription}`.toLowerCase().includes(q)) &&
      (category === "all" || p.category === category) &&
      (priceFrom === "" || p.price >= Number(priceFrom)) &&
      (priceTo === "" || p.price <= Number(priceTo))
  );

  const sorted = [...filtered];
  if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
  else if (sort === "title")
    sorted.sort((a, b) => a.title.localeCompare(b.title, "ru"));

  const changeSort = (value) => {
    const next = new URLSearchParams(params);
    if (value === "default") next.delete("sort");
    else next.set("sort", value);
    setParams(next, { replace: true });
  };

  const reset = () => {
    setCategory("all");
    setPriceFrom("");
    setPriceTo("");
    setParams({});
  };

  return (
    <main>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">Главная</Link>
        <span className="breadcrumbs__current">Каталог</span>
      </nav>

      <section className="section">
        <h1 className="section__title">Каталог товаров</h1>
        <p className="section__text">
          {q ? `Результаты поиска «${params.get("q")}»: ${filtered.length}` : `Всего товаров: ${products.length}`}
        </p>
      </section>

      <section className="catalog-layout">
        <aside className="catalog-filters">
          <h2 className="catalog-filters__title">Фильтры</h2>

          <form className="filters-form" onSubmit={(e) => e.preventDefault()}>
            <fieldset className="filters-form__group">
              <legend className="filters-form__legend">Категория</legend>
              {[
                ["all", "Все товары"],
                ["popular", "Популярные"],
                ["new", "Новинки"],
              ].map(([value, label]) => (
                <label className="filters-form__label" key={value}>
                  <input
                    className="filters-form__checkbox"
                    type="radio"
                    name="category"
                    value={value}
                    checked={category === value}
                    onChange={() => setCategory(value)}
                  />{" "}
                  {label}
                </label>
              ))}
            </fieldset>

            <fieldset className="filters-form__group">
              <legend className="filters-form__legend">Цена</legend>
              <label className="filters-form__label" htmlFor="price-from">От</label>
              <input
                className="filters-form__input"
                id="price-from"
                type="number"
                min="0"
                placeholder="0"
                value={priceFrom}
                onChange={(e) => setPriceFrom(e.target.value)}
              />
              <label className="filters-form__label" htmlFor="price-to">До</label>
              <input
                className="filters-form__input"
                id="price-to"
                type="number"
                min="0"
                placeholder="10000"
                value={priceTo}
                onChange={(e) => setPriceTo(e.target.value)}
              />
            </fieldset>

            <button className="button button--secondary filters-form__button" type="button" onClick={reset}>
              Сбросить
            </button>
          </form>
        </aside>

        <div>
          <div className="catalog-toolbar">
            <p className="catalog-toolbar__count">Найдено: {sorted.length}</p>
            <label className="catalog-toolbar__sort">
              <span>Сортировка:</span>
              <select
                className="catalog-toolbar__select"
                value={sort}
                onChange={(e) => changeSort(e.target.value)}
              >
                {SORT_OPTIONS.map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </label>
          </div>

          {sorted.length === 0 ? (
            <p>Ничего не найдено. Попробуйте изменить запрос или фильтры.</p>
          ) : (
            <div className="products-grid catalog-grid">
              {sorted.map((p, index) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onOrder={openOrder}
                  onQuickView={openQuickView}
                  revealDelay={Math.min(index, 5) * 70}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
