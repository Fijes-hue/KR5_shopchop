import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main>
      <section className="section">
        <h1 className="section__title">Страница не найдена</h1>
        <p className="section__text">Такой страницы или товара нет.</p>
        <Link className="button button--primary" to="/catalog">Перейти в каталог</Link>
      </section>
    </main>
  );
}
