import Header from "../../components/Header";

export default function PrivacyPolicyPage() {
  return (
    <main className="page-shell legal-page">
      <Header />
      <section className="legal-section">
        <span className="eyebrow">Informacje prawne</span>
        <h1>Polityka prywatności</h1>
        <p>Administratorem danych osobowych jest NOVA DETAIL. Dane są przetwarzane w celu obsługi rezerwacji, kontaktu i realizacji usługi detailingowej.</p>
        <h2>Jakie dane zbieramy</h2>
        <p>Imię i nazwisko, adres e-mail, numer telefonu, dane pojazdu, preferowany termin oraz treść wiadomości.</p>
        <h2>Podstawa i czas przetwarzania</h2>
        <p>Dane przetwarzamy na podstawie zgody lub działań zmierzających do zawarcia i wykonania usługi. Dane przechowujemy przez czas niezbędny do obsługi zgłoszenia i wymaganych obowiązków rozliczeniowych.</p>
        <h2>Prawa użytkownika</h2>
        <p>Masz prawo do dostępu, sprostowania, usunięcia, ograniczenia przetwarzania oraz przenoszenia danych. W sprawach prywatności skontaktuj się z nami przez formularz lub e-mail.</p>
      </section>
    </main>
  );
}
