const reviews = [
  { quote: "Lakier wygląda jak nowy, a obsługa była bardzo rzetelna i dokładna.", name: "Marcin K.", car: "BMW 5 Touring" },
  { quote: "Wnętrze wymienione zostało do perfekcji. Zwrócenie uwagi na detale robi różnicę.", name: "Agnieszka P.", car: "Mercedes-Benz GLC" },
  { quote: "Pełna korekta zdecydowanie była warta ceny. Powierzchnia ma głębię i trwały połysk.", name: "Tomasz W.", car: "Porsche Macan" },
];

const processSteps = [
  ["01", "Diagnostyka", "Oględziny lakieru, pomiar i określenie zakresu prac."],
  ["02", "Przygotowanie", "Mycie, dekontaminacja i zabezpieczenie elementów pojazdu."],
  ["03", "Realizacja", "Korekta, detailing wnętrza lub aplikacja powłoki ochronnej."],
  ["04", "Kontrola", "Kontrola jakości, odbiór i instrukcja pielęgnacji pojazdu."],
];

export default function Experience() {
  return (
    <>
      <section className="process-section">
        <div className="gallery-heading">
          <div><span className="eyebrow">Proces pracy</span><h2>Od diagnozy do odbioru</h2></div>
          <p>Każdy etap jest kontrolowany i transparentny, bez przypadkowych prac poza ustalonym zakresem.</p>
        </div>
        <div className="process-grid">
          {processSteps.map(([number, title, text]) => (
            <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </section>

      <section className="reviews-section">
        <div className="gallery-heading">
          <div><span className="eyebrow">Opinie klientów</span><h2>Oceny po realizacji</h2></div>
          <p>Realne opinie o jakości pracy, terminowości i komunikacji ze studio.</p>
        </div>
        <div className="review-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <div className="review-stars" aria-label="5 na 5 gwiazdek">★★★★★</div>
              <blockquote>„{review.quote}”</blockquote>
              <footer><strong>{review.name}</strong><span>{review.car}</span></footer>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
