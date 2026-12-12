import Image from "next/image";

const reviews = [
  {
    quote: "Lakier odzyskał głębię i jednolity połysk. Proces i odbiór były bardzo dobrze uporządkowane.",
    name: "Marcin K.",
    car: "BMW 5 Touring",
    date: "12.11.2026",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=84",
  },
  {
    quote: "Wnętrze wygląda i pachnie świeżo. Szczególnie dobra była kontrola jakości po czyszczeniu.",
    name: "Agnieszka P.",
    car: "Mercedes-Benz GLC",
    date: "28.10.2026",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=84",
  },
  {
    quote: "Korekta lakieru wyraźnie poprawiła wygląd. Termin i komunikacja były bez zastrzeżeń.",
    name: "Tomasz W.",
    car: "Porsche Macan",
    date: "04.10.2026",
    image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=84",
  },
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
          <p>Przykładowe opinie do zastąpienia własnymi referencjami klientów po otrzymaniu zgód i materiałów.</p>
        </div>
        <div className="review-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <Image className="review-image" src={review.image} alt={review.car} width={900} height={600} sizes="(max-width: 640px) 100vw, 360px" />
              <div className="review-body">
                <div className="review-stars" aria-label="5 na 5 gwiazdek">★★★★★</div>
                <blockquote>„{review.quote}”</blockquote>
                <footer><strong>{review.name}</strong><span>{review.car} · {review.date}</span></footer>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
