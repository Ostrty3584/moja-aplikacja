export default function StudioMapAndGallery() {
  return (
    <section className="studio-section" id="studio">
      <div className="gallery-heading">
        <div><span className="eyebrow">Studio i dojazd</span><h2>Warszawa — stanowiska detailingowe</h2></div>
        <p>Oświetlenie kontrolowane, czysty obszar przygotowania i miejsce odbioru pojazdu.</p>
      </div>
      <div className="studio-grid">
        <div className="studio-map">
          <iframe title="Mapa dojazdu" src="https://www.openstreetmap.org/export/embed.html?bbox=20.906%2C52.172%2C21.164%2C52.254&layer=mapnik&marker=52.2297%2C21.0122" loading="lazy" />
          <a href="https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=;52.2297,21.0122" target="_blank" rel="noreferrer">Wyznacz trasę</a>
        </div>
        <div className="studio-gallery">
          <img src="https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=82" alt="Stanowisko detailingowe" loading="lazy" />
          <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=82" alt="Korekta lakieru" loading="lazy" />
          <img src="https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=82" alt="Detailing wnętrza" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
