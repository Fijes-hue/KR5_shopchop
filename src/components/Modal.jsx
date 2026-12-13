import { useEffect } from "react";

/** variant: "modal" | "phone-hours" | "popup" — берёт классы из style.css */
export default function Modal({
  open,
  onClose,
  title,
  variant = "modal",
  className = "",
  children,
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const boxClass = {
    modal: "modal__content",
    "phone-hours": "phone-hours__box",
    popup: "popup__panel",
  }[variant];

  return (
    <div
      className={`${variant} ${variant}--open`}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className={`${variant}__overlay`} onClick={onClose} />
      <div className={className ? `${boxClass} ${className}` : boxClass}>
        <button
          className={`${variant}__close`}
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
        >
          &times;
        </button>
        <h2 className={`${variant}__title`}>{title}</h2>
        {children}
      </div>
    </div>
  );
}
