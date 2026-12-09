import Header from "../components/Header";
import Services from "../components/Services";
import QuoteForm from "../components/QuoteForm";
import DetailingGallery from "../components/DetailingGallery";
import DetailingPackages from "../components/DetailingPackages";
import Booking from "../components/Booking";
import BeforeAfter from "../components/BeforeAfter";
import Experience from "../components/Experience";
import FaqContact from "../components/FaqContact";

export default function Home() {
  return (
    <main className="page-shell" id="top">
      <Header />

      <section className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">Studio detailingowe</span>
          <h1>Samochód, który wygląda idealnie.</h1>
          <p>
            Korekta lakieru, zabezpieczenie i kompleksowe czyszczenie wnętrza.
            Przygotujemy przejrzystą wycenę dopasowaną do Twojego pojazdu.
          </p>

          <div className="cta-row">
            <a className="button-accent" href="#wycena">Wyceń detailing <span aria-hidden="true">↘</span></a>
            <a className="hero-text-link" href="#uslugi">Poznaj usługi</a>
          </div>
        </div>

        <div className="hero-aside" aria-label="Etapy współpracy">
          <span className="hero-aside-label">Precyzja od początku</span>
          <div className="stat-card">
            <strong>01</strong>
            <span>Oględziny i diagnoza lakieru</span>
          </div>
          <div className="stat-card">
            <strong>02</strong>
            <span>Dobór pakietu i czasu realizacji</span>
          </div>
          <div className="stat-card">
            <strong>03</strong>
            <span>Detailing i odbiór pojazdu</span>
          </div>
        </div>
      </section>

      <DetailingGallery />
      <DetailingPackages />
      <Booking />
      <BeforeAfter />
      <Experience />
      <QuoteForm />
      <div id="uslugi">
        <Services />
      </div>
      <FaqContact />
      <a className="mobile-book-button" href="#rezerwacja">Umów wizytę <span aria-hidden="true">→</span></a>
    </main>
  );
}