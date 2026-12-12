import type { Quote, QuoteStatus, QuoteType } from "../types/Quote";

type QuoteOfferProps = {
  quote: Quote;
  getRenovationLabel: (type: QuoteType) => string;
  getStatusLabel: (status: QuoteStatus) => string;
  formatDate: (date: string) => string;
  onPrint: () => void;
  onBack: () => void;
};

export default function QuoteOffer({
  quote,
  getRenovationLabel,
  getStatusLabel,
  formatDate,
  onPrint,
  onBack,
}: QuoteOfferProps) {
  return (
    <section className="offer">
      <header className="offer-header">
        <div>
          <span className="offer-brand-mark">ND /</span>
          <h1>NOVA DETAIL</h1>
          <p>Car care wykonane z precyzją.</p>
        </div>
        <div className="offer-number">
          <strong>OFERTA</strong>
          <p>Nr #{quote.id}</p>
          <p>{formatDate(quote.created_at)}</p>
          <p>Status: {getStatusLabel(quote.status)}</p>
        </div>
      </header>

      <div className="offer-section">
        <h3>Dane klienta</h3>
        <div className="offer-grid">
          <div><span>Klient</span><strong>{quote.name || "Brak danych"}</strong></div>
          <div><span>E-mail</span><strong>{quote.email || "Brak danych"}</strong></div>
          <div><span>Telefon</span><strong>{quote.phone || "Brak danych"}</strong></div>
        </div>
      </div>

      <div className="offer-section">
        <h3>Zakres detailingowy</h3>
        <div className="offer-grid">
          <div><span>Wielkość pojazdu</span><strong>{quote.area} m</strong></div>
          <div><span>Rocznik</span><strong>{quote.rooms}</strong></div>
          <div><span>Marka i model</span><strong>{quote.vehicleModel || "Nie podano"}</strong></div>
          <div><span>Stan lakieru</span><strong>{quote.paintCondition || "Nie podano"}</strong></div>
          <div><span>Pakiet detailingowy</span><strong>{getRenovationLabel(quote.type)}</strong></div>
          <div><span>Detailing wnętrza</span><strong>{quote.debrisRemoval ? "Tak" : "Nie"}</strong></div>
        </div>
      </div>

      <div className="offer-price">
        <div>
          <span>Łączna wartość oferty</span>
          <strong>{quote.price.toLocaleString("pl-PL")} zł</strong>
        </div>
        <p>Oferta ma charakter orientacyjny. Ostateczna cena może ulec zmianie po dokładnej diagnozie lakieru i oględzinach pojazdu.</p>
      </div>

      <footer className="offer-footer">
        <p>Dziękujemy za zainteresowanie ofertą NOVA DETAIL.</p>
        <p>Oferta ważna 14 dni od daty wystawienia.</p>
      </footer>

      <div className="cta-row offer-actions">
        <button type="button" className="button-accent" onClick={onPrint}>Drukuj / Zapisz jako PDF</button>
        <button type="button" className="button-secondary" onClick={onBack}>Wróć do szczegółów</button>
      </div>
    </section>
  );
}