"use client";

export default function Booking() {
  return (
    <section className="booking-section" id="rezerwacja">
      <div className="booking-copy">
        <span className="eyebrow">Rezerwacja</span>
        <h2>Zarezerwuj termin detailingowy</h2>
        <p>Wybierz usługę i preferowany termin. Potwierdzenie otrzymasz telefonicznie lub mailowo po weryfikacji dostępności.</p>
        <div className="booking-meta">
          <div><span>01</span><strong>Wstępna diagnoza</strong></div>
          <div><span>02</span><strong>Potwierdzenie terminu</strong></div>
          <div><span>03</span><strong>Realizacja i odbiór</strong></div>
        </div>
      </div>

      <form className="booking-form" onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const status = form.querySelector("[data-booking-status]");
        if (status) status.textContent = "Zgłoszenie zostało przyjęte. Skontaktujemy się wkrótce.";
        form.reset();
      }}>
        <label><span>Imię i nazwisko</span><input name="name" required placeholder="Jan Kowalski" /></label>
        <label><span>Telefon</span><input name="phone" type="tel" required placeholder="000 000 000" /></label>
        <label><span>Pakiet</span><select name="package" required><option value="">Wybierz pakiet</option><option>Mycie i odświeżenie</option><option>Korekta lakieru</option><option>Detailing wnętrza</option><option>Pakiet premium</option></select></label>
        <label><span>Preferowany termin</span><input name="date" type="date" required /></label>
        <label className="booking-message"><span>Uwagi</span><textarea name="message" rows={4} placeholder="Marka, model i stan pojazdu" /></label>
        <button type="submit" className="button-accent">Wyślij rezerwację <span aria-hidden="true">→</span></button>
        <p className="booking-status" data-booking-status role="status"></p>
      </form>
    </section>
  );
}
