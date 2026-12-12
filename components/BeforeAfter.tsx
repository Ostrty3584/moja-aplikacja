"use client";

import Image from "next/image";
import { useState } from "react";

export default function BeforeAfter() {
  const [position, setPosition] = useState(52);

  return (
    <section className="before-after-section">
      <div className="gallery-heading">
        <div><span className="eyebrow">Efekt realizacji</span><h2>Różnica, którą widać</h2></div>
        <p>Przesuń linie i zobacz, jak korekta lakieru odbudowuje połysk i głębię koloru.</p>
      </div>

      <div className="comparison" style={{ "--position": `${position}%` } as React.CSSProperties}>
        <Image className="comparison-after" src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1800&q=88" alt="Auto po detailingu" fill sizes="(max-width: 640px) 100vw, 1200px" />
        <div className="comparison-before">
          <Image src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=88" alt="Auto przed detailingu" fill sizes="(max-width: 640px) 100vw, 1200px" />
        </div>
        <span className="comparison-label before-label">Przed</span>
        <span className="comparison-label after-label">Po</span>
        <div className="comparison-line" aria-hidden="true"><span>↔</span></div>
        <input aria-label="Porównaj stan przed i po" type="range" min="5" max="95" value={position} onChange={(event) => setPosition(Number(event.target.value))} />
      </div>
    </section>
  );
}
