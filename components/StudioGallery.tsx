export default function StudioGallery() {
  const images = [
    ["https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=82", "Studio — stanowisko detailingowe"],
    ["https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=82", "Auto po korekcie lakieru"],
    ["https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=82", "Profesjonalne wyposażenie wnętrza"],
  ];

  return (
    <section className="studio-section" id="studio">
      <div className="gallery-heading">
        <div><span className="eyebrow">Studio i lokalizacja</span><h2>Zobacz miejsce realizacji</h2></div>
        <p>Kontrolowane środowisko pracy, oświetlenie i profesjonalne stanowiska detailingowe.</p>
      </div>
      <div className="studio-grid">
        <div className="studio-map">
          <iframe
            title="Mapa dojazdu NOVA DETAIL"
            src="https://www.openstreetmap.org/export/embed.html?bbox=20.906%2C52.172%2C21.164%2C52.254&layer=mapnik&marker=52.2297%2C21.0122"
            loading="lazy"
          />
          <a href="https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=;52.2297,21.0122" target="_blank" rel="noreferrer">Wyznacz trasę</a>
        </div>
        <div className="studio-gallery">
          {images.map(([src, alt]) => <img key={src} src={src} alt={alt} loading="lazy" />)}
        </div>
      </div>
    </section>
  );
}
