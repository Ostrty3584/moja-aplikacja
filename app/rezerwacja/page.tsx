import Header from "../../components/Header";
import Booking from "../../components/Booking";

export default function ReservationPage() {
  return (
    <main className="page-shell reservation-page" id="top">
      <Header />
      <div className="reservation-page-heading">
        <span className="eyebrow">NOVA DETAIL</span>
        <h1>Zarezerwuj wizytę</h1>
        <p>Wybierz pakiet, pojazd i preferowany termin. Po zapisaniu zeskanujemy termin i potwierdzimy go.</p>
      </div>
      <Booking />
    </main>
  );
}
