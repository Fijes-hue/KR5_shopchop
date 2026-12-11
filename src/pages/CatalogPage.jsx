import { useState } from "react";
import { Link, useOutletContext, useSearchParams } from "react-router-dom";
import { products } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";

export default function CatalogPage() {
  const { openOrder } = useOutletContext();
  const [params, setParams] = useSearchParams();
  const q = (params.get("q") ?? "").trim().toLowerCase();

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
          {filtered.length === 0 ? (
            <p>Ничего не найдено. Попробуйте изменить запрос или фильтры.</p>
          ) : (
            <div className="products-grid catalog-grid">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} onOrder={openOrder} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
