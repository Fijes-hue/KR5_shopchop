export default function Faq({ items }) {
  return (
    <div className="faq">
      {items.map((item) => (
        <details className="faq-item" key={item.q}>
          <summary className="faq-item__question">{item.q}</summary>
          <p className="faq-item__answer">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
