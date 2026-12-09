const questions = [
  ["Jak długo trwa detailing?", "Czas zależy od zakresu. Mycie i odświeżenie zwykle zajmują jeden dzień, korekta 2–3 dni, a pakiety premium 3–5 dni."],
  ["Czy korekta usunie wszystkie rysy?", "Wiele z nich można znacząco ograniczyć lub usunąć. Głębokie uszkodzenia wymagają diagnozy i mogą nie być całkowicie eliminowalne."],
  ["Jak długo trwa powłoka ochronna?", "Okres trwałości zależy od rodzaju powłoki, sposobu użytkowania i pielęgnacji. Zakres i gwarancję potwierdzamy po diagnozie pojazdu."],
  ["Czy mogę obserwować postęp prac?", "Tak. W trakcie realizacji można otrzymać krótkie aktualizacje i zaproszenie do kontroli końcowej."],
];

export default function FaqContact() {
  return (
    <>
      <section className="faq-section">
        <div className="gallery-heading">
          <div><span className="eyebrow">Najczęściej pytane</span><h2>FAQ</h2></div>
          <p>Najważniejsze informacje przed umówieniem detailingowej realizacji.</p>
        </div>
        <div className="faq-grid">
          {questions.map(([question, answer]) => (
            <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>
          ))}
        </div>
      </section>

      <footer className="contact-section" id="kontakt">
        <div>
          <span className="eyebrow">NOVA DETAIL</span>
          <h2>Umów pojazd na usługę</h2>
          <p>Godziny pracy: pon.–pt. 8:00–18:00, sob. 9:00–14:00</p>
        </div>
        <div className="contact-details">
          <a href="tel:+48000000000"><span>Telefon</span><strong>+48 000 000 000</strong></a>
          <a href="mailto:studio@novadetail.pl"><span>E-mail</span><strong>studio@novadetail.pl</strong></a>
          <a href="#top"><span>Lokalizacja</span><strong>Warszawa, ul. Przykładowa 12</strong></a>
        </div>
      </footer>
    </>
  );
}
