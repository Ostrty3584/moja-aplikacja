"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    label: "Mycie premium",
    title: "Każdy detal zaczyna się od czystej powierzchni",
    image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1800&q=88",
  },
  {
    label: "Detailing wnętrza",
    title: "Wnętrze odświeżone do perfekcyjnej czystości",
    image: "https://images.pexels.com/photos/6873015/pexels-photo-6873015.jpeg?auto=compress&cs=tinysrgb&w=1800",
  },
  {
    label: "Zabezpieczenie lakieru",
    title: "Głębia koloru i trwała ochrona po każdym detalu",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1800&q=88",
  },
];

export default function DetailingGallery() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [paused]);

  function showPrevious() {
    setPaused(true);
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
  }

  function showNext() {
    setPaused(true);
    setActiveSlide((current) => (current + 1) % slides.length);
  }

  return (
    <section
      className="detailing-gallery"
      aria-label="Przykładowe realizacje detailingowe"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="gallery-heading">
        <div>
          <span className="eyebrow">Nasze realizacje</span>
          <h2>Profesjonalna pielęgnacja lakieru i wnętrza</h2>
        </div>
        <p>Sprawdź, jak czyszczenie i precyzyjna pielęgnacja zmieniają wygląd pojazdu.</p>
      </div>

      <div className="gallery-stage">
        {slides.map((slide, index) => (
          <article
            className={`gallery-slide ${index === activeSlide ? "is-active" : ""}`}
            key={slide.title}
            aria-hidden={index !== activeSlide}
          >
            <Image src={slide.image} alt={slide.title} fill sizes="(max-width: 640px) 100vw, 1200px" priority={index === 0} />
            <div className="gallery-overlay" />
            <div className="gallery-caption">
              <span>{slide.label}</span>
              <h3>{slide.title}</h3>
            </div>
          </article>
        ))}

        <div className="gallery-controls">
          <span className="gallery-count">
            {String(activeSlide + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
          <div className="gallery-arrows">
            <button type="button" onClick={showPrevious} aria-label="Poprzednia realizacja">←</button>
            <button type="button" onClick={showNext} aria-label="Następna realizacja">→</button>
          </div>
        </div>

        <div className="gallery-progress" aria-label="Wybierz slajd">
          {slides.map((slide, index) => (
            <button
              type="button"
              className={index === activeSlide ? "is-active" : ""}
              onClick={() => {
                setPaused(true);
                setActiveSlide(index);
              }}
              aria-label={`Pokaż slajd ${index + 1}: ${slide.label}`}
              key={slide.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
