import Header from "../../components/Header";

export default function CookiesPage() {
  return (
    <main className="page-shell legal-page">
      <Header />
      <section className="legal-section">
        <span className="eyebrow">Informacje prawne</span>
        <h1>Polityka cookies</h1>
        <p>Serwis wykorzystuje niezbędne pliki cookies do działania sesji i preferencji. Za zgodą mogą być używane dodatkowe cookies analityczne i marketingowe.</p>
        <h2>Zarządzanie zgodą</h2>
        <p>Ustawienie można zmienić, usuwając lokalny wpis `nova-detail-cookie-consent` w ustawieniach przeglądarki.</p>
      </section>
    </main>
  );
}
