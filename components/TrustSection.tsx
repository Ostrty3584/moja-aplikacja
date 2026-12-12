const trustItems = [
  { value: "8+", label: "lat doświadczenia" },
  { value: "1 200+", label: "obsłużonych pojazdów" },
  { value: "94%", label: "klientów poleca studio" },
  { value: "4", label: "certyfikowane powłoki" },
];

export default function TrustSection() {
  return (
    <section className="trust-section" aria-label="Doświadczenie i certyfikaty">
      <div className="trust-heading">
        <span className="eyebrow">Dlaczego NOVA DETAIL</span>
        <h2>Precyzja oparta na doświadczeniu</h2>
      </div>
      <div className="trust-grid">
        {trustItems.map((item) => (
          <article key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
