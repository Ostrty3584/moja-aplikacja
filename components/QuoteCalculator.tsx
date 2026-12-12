import type { QuoteType } from "../types/Quote";

type QuoteCalculatorProps = {
  name: string;
  area: string;
  rooms: string;
  email: string;
  phone: string;
  vehicleModel: string;
  paintCondition: string;
  renovationType: QuoteType;
  pricePerMeter: number;
  result: number | null;
  editingId: number | null;
  onNameChange: (value: string) => void;
  onAreaChange: (value: string) => void;
  onRoomsChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
  onVehicleModelChange: (value: string) => void;
  onPaintConditionChange: (value: string) => void;
  onRenovationTypeChange: (value: QuoteType) => void;
  onCalculate: () => void;
  onCancel: () => void;
};

export default function QuoteCalculator({
  name,
  area,
  rooms,
  email,
  phone,
  vehicleModel,
  paintCondition,
  renovationType,
  pricePerMeter,
  result,
  editingId,
  onNameChange,
  onAreaChange,
  onRoomsChange,
  onEmailChange,
  onPhoneChange,
  onVehicleModelChange,
  onPaintConditionChange,
  onRenovationTypeChange,
  onCalculate,
  onCancel,
}: QuoteCalculatorProps) {
  return (
    <section className="calculator-panel quote-calculator" id="wycena">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Kalkulator kosztów</span>
          <h2>Wyceń swój samochód</h2>
        </div>
        <span className="step-mark">01 / 03</span>
      </div>

      {editingId !== null && (
        <p className="edit-notice">Edytujesz wycenę #{editingId}</p>
      )}

      <div className="quote-form-grid">
        <label className="field">
          <span>Imię i nazwisko</span>
          <input autoComplete="name" value={name} onChange={(event) => onNameChange(event.target.value)} placeholder="Jan Kowalski" />
        </label>
        <label className="field">
          <span>Adres e-mail</span>
          <input type="email" autoComplete="email" value={email} onChange={(event) => onEmailChange(event.target.value)} placeholder="jan@email.pl" />
        </label>
        <label className="field">
          <span>Numer telefonu</span>
          <input type="tel" autoComplete="tel" value={phone} onChange={(event) => onPhoneChange(event.target.value)} placeholder="000 000 000" />
        </label>
        <label className="field">
          <span>Marka i model</span>
          <input value={vehicleModel} onChange={(event) => onVehicleModelChange(event.target.value)} placeholder="np. BMW 330i" />
        </label>
        <label className="field">
          <span>Stan lakieru</span>
          <select value={paintCondition} onChange={(event) => onPaintConditionChange(event.target.value)}>
            <option>Dobry</option>
            <option>Średni — zarysowania</option>
            <option>Zły — matowy lub uszkodzony</option>
          </select>
        </label>
        <label className="field">
          <span>Wielkość pojazdu</span>
          <span className="input-with-unit">
            <input type="number" min="1" value={area} onChange={(event) => onAreaChange(event.target.value)} placeholder="4" />
            <span>m</span>
          </span>
        </label>
        <label className="field">
          <span>Rocznik pojazdu</span>
          <input type="number" min="1950" value={rooms} onChange={(event) => onRoomsChange(event.target.value)} placeholder="2024" />
        </label>
        <label className="field">
          <span>Pakiet detailingowy</span>
          <select value={renovationType} onChange={(event) => onRenovationTypeChange(event.target.value as QuoteType)}>
            <option value="refresh">Mycie i odświeżenie</option>
            <option value="standard">Korekta lakieru</option>
            <option value="complete">Pakiet premium + powłoka</option>
            <option value="interior">Detailing wnętrza</option>
          </select>
        </label>
      </div>

      <div className="quote-submit-row">
        {result !== null && (
          <div className="quote-estimate" aria-live="polite">
            <span className="estimate-result">Ostatnia wycena: {result.toLocaleString("pl-PL")} zł</span>
          </div>
        )}
        <div className="cta-row">
          <button type="button" className="button-accent" onClick={onCalculate}>
            {editingId !== null ? "Zapisz zmiany" : "Oblicz wycenę"}
            <span aria-hidden="true">↗</span>
          </button>
          {editingId !== null && <button type="button" className="button-secondary" onClick={onCancel}>Anuluj</button>}
        </div>
      </div>
    </section>
  );
}