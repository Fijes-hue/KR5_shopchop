import { useEffect, useRef, useState } from "react";

const PHONE_RE = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;
const EMAIL_RE = /^\S+@\S+\.\S+$/;

export default function OrderDialog({ open, product, onClose, onSent }) {
  const ref = useRef(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    if (open) setErrors({});
  }, [open]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const data = Object.fromEntries(new FormData(form));

    const next = {};
    if (!data.name?.trim()) next.name = true;
    if (!EMAIL_RE.test(data.email ?? "")) next.email = true;
    if (!PHONE_RE.test(data.phone ?? "")) next.phone = true;
    if (!data.topic) next.topic = true;
    if (!data.agreement) next.agreement = true;

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    console.log("Заявка:", { ...data, product }); // здесь подключите отправку на сервер
    form.reset();
    onClose();
    onSent();
  };

  const invalid = (key) => (errors[key] ? "true" : "false");

  return (
    <dialog
      ref={ref}
      className="order-dialog"
      onClose={onClose}
      aria-labelledby="order-dialog-title"
    >
      <h2 className="order-dialog__title" id="order-dialog-title">Оформление заявки</h2>
      {product && (
        <p>
          Товар: <strong>{product}</strong>
        </p>
      )}

      <form className="order-form" onSubmit={handleSubmit} noValidate>
        <input type="hidden" name="selected-product" value={product} readOnly />

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-name">Имя</label>
          <input className="order-form__input" id="order-name" name="name" type="text" aria-invalid={invalid("name")} />
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-email">E-mail</label>
          <input
            className="order-form__input"
            id="order-email"
            name="email"
            type="email"
            placeholder="example@mail.ru"
            autoComplete="email"
            aria-invalid={invalid("email")}
          />
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-phone">Телефон</label>
          <input
            className="order-form__input"
            id="order-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            placeholder="+7 (900) 000-00-00"
            aria-invalid={invalid("phone")}
          />
          <small className="order-form__hint">Формат: +7 (900) 000-00-00</small>
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-date">Дата связи</label>
          <input className="order-form__input" id="order-date" name="date" type="date" />
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-topic">Тема заявки</label>
          <select
            className="order-form__select"
            id="order-topic"
            name="topic"
            defaultValue=""
            aria-invalid={invalid("topic")}
          >
            <option value="">Выберите тему</option>
            <option value="product">Заказ товара</option>
            <option value="consultation">Консультация</option>
            <option value="delivery">Доставка</option>
          </select>
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-comment">Комментарий</label>
          <textarea
            className="order-form__textarea"
            id="order-comment"
            name="comment"
            rows={4}
            placeholder="Укажите дополнительную информацию"
          />
        </div>

        <div className="order-form__field order-form__field--checkbox">
          <label className="order-form__label order-form__label--checkbox">
            <input className="order-form__checkbox" name="agreement" type="checkbox" />
            Я согласен на обработку данных
          </label>
          {errors.agreement && (
            <small style={{ color: "var(--color-danger)" }}>Нужно согласие</small>
          )}
        </div>

        <div className="order-form__actions">
          <button className="button button--secondary" type="button" onClick={onClose}>
            Закрыть
          </button>
          <button className="button button--primary" type="submit">Отправить заявку</button>
        </div>
      </form>
    </dialog>
  );
}
