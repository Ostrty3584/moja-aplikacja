const questions = [
  ["Jak długo trwa detailing?", "Od jednego dnia dla mycia i odświeżenia do 3–5 dni dla pełnej korekcji i powłoki."],
  ["Czy korekta usunie wszystkie rysy?", "Większość zarysowań można usunąć lub znacząco ograniczyć. Głębokie uszkodzenia wymagają indywidualnej diagnozy."],
  ["Jak rezerwuję termin?", "Wypełnij formularz rezerwacji online. Termin zostanie potwierdzony telefonicznie lub mailowo."],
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
          <a className="footer-brand" href="#top" aria-label="NOVA DETAIL, strona główna">
            <span className="brand-mark">ND</span>
            <span><strong>NOVA DETAIL</strong><small>CAR CARE &amp; DETAILING</small></span>
          </a>
          <h2>Umów pojazd na usługę</h2>
          <p>Godziny pracy: pon.–pt. 8:00–18:00, sob. 9:00–14:00</p>
        </div>
        <div className="contact-details">
          <a href="tel:+48000000000"><span>Telefon</span><strong>+48 000 000 000</strong></a>
          <a href="mailto:studio@novadetail.pl"><span>E-mail</span><strong>studio@novadetail.pl</strong></a>
          <a href="#top"><span>Lokalizacja</span><strong>Warszawa, ul. Przykładowa 12</strong></a>
          <a href="/polityka-prywatnosci"><span>Informacje prawne</span><strong>Polityka prywatności</strong></a>
          <a href="/cookies"><span>Cookies</span><strong>Ustawienia i zasady</strong></a>
        </div>
      </footer>
    </>
  );
}
