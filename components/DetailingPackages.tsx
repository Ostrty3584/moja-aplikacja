const packages = [
  {
    name: "Refresh",
    price: "od 1 200 zł",
    time: "1 dzień",
    description: "Mycie, odtłuszczanie i odświeżenie wyglądu pojazdu.",
    features: ["Mycie metodą dwóch wiader", "Dezynfekcja wnętrza", "Mycie felg i opon", "Suszenie i dressing"],
  },
  {
    name: "Correction",
    price: "od 2 200 zł",
    time: "2–3 dni",
    description: "Korekta lakieru z widocznym wzrostem połysku i głębi koloru.",
    features: ["Mycie i dekontaminacja", "Pomiar grubości lakieru", "Jednoetapowa korekta", "Zabezpieczenie lakieru"],
    featured: true,
  },
  {
    name: "Premium",
    price: "od 3 500 zł",
    time: "3–5 dni",
    description: "Kompleksowe odnowienie lakieru i wnętrza z trwałą powłoką.",
    features: ["Pełny detailing wnętrza", "Wielopoziomowa korekta", "Powłoka ochronna", "Certyfikat i instruktaż"],
  },
];

export default function DetailingPackages() {
  return (
    <section className="packages-section" id="pakiety">
      <div className="gallery-heading">
        <div>
          <span className="eyebrow">Pakiety usług</span>
          <h2>Wybierz poziom odnowienia</h2>
        </div>
        <p>Każdy pojazd otrzymuje indywidualną diagnozę i wycenę po oględzinach.</p>
      </div>

      <div className="package-grid">
        {packages.map((item) => (
          <article className={`package-card ${item.featured ? "is-featured" : ""}`} key={item.name}>
            {item.featured && <span className="package-badge">Najczęściej wybierany</span>}
            <span className="package-name">{item.name}</span>
            <strong className="package-price">{item.price}</strong>
            <span className="package-time">{item.time}</span>
            <p>{item.description}</p>
            <ul>
              {item.features.map((feature) => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}
            </ul>
            <a className="package-button" href="#rezerwacja">Wybierz pakiet <span aria-hidden="true">→</span></a>
          </article>
        ))}
      </div>
    </section>
  );
}
