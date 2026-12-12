"use client";

import { useEffect, useState } from "react";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = window.localStorage.getItem("nova-detail-cookie-consent");
    setVisible(consent !== "all" && consent !== "necessary");
  }, []);

  function saveConsent(value: "all" | "necessary") {
    window.localStorage.setItem("nova-detail-cookie-consent", value);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside className="cookie-consent" role="dialog" aria-label="Ustawienia cookies">
      <div>
        <strong>Cookies i prywatność</strong>
        <p>Używamy niezbędnych cookies oraz, za zgodą, cookies analitycznych i marketingowych.</p>
      </div>
      <div className="cookie-actions">
        <button type="button" className="button-secondary" onClick={() => saveConsent("necessary")}>Tylko niezbędne</button>
        <button type="button" className="button-accent" onClick={() => saveConsent("all")}>Akceptuję wszystkie</button>
      </div>
    </aside>
  );
}
