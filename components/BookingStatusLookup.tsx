"use client";

import { useState, type FormEvent } from "react";

const statusLabels: Record<string, string> = {
  new: "Nowa",
  confirmed: "Potwierdzona",
  completed: "Zrealizowana",
  cancelled: "Anulowana",
};

export default function BookingStatusLookup() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [bookings, setBookings] = useState<Record<string, unknown>[]>([]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setLoading(true);
    setMessage("");

    const response = await fetch("/api/booking-status", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: String(formData.get("email") ?? ""),
        phone: String(formData.get("phone") ?? ""),
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      setMessage(String(result.error ?? "Nie udało się pobrać statusu."));
      setBookings([]);
    } else {
      setBookings(Array.isArray(result.bookings) ? result.bookings : []);
      if (!result.bookings?.length) setMessage("Nie znaleziono rezerwacji dla tych danych.");
    }

    setLoading(false);
  }

  return (
    <section className="status-section">
      <div className="status-heading">
        <span className="eyebrow">Status wizyty</span>
        <h1>Sprawdź swoją rezerwację</h1>
        <p>Podaj dane identyczne z tymi użytymi w formularzu rezerwacji.</p>
      </div>

      <form className="status-form" onSubmit={handleSubmit}>
        <label><span>E-mail</span><input name="email" type="email" required placeholder="jan@email.pl" /></label>
        <label><span>Telefon</span><input name="phone" type="tel" required placeholder="500 600 700" /></label>
        <button type="submit" className="button-accent" disabled={loading}>{loading ? "Sprawdzanie..." : "Sprawdź status"}</button>
      </form>

      {message && <p className="status-message">{message}</p>}

      <div className="status-results">
        {bookings.map((booking) => (
          <article className="status-card" key={String(booking.id)}>
            <div><span>Wizyta</span><strong>{String(booking.package ?? "Pakiet")}</strong></div>
            <div><span>Pojazd</span><strong>{String(booking.vehicle_model ?? "Nie podano")}</strong></div>
            <div><span>Termin</span><strong>{String(booking.preferred_date ?? "Do uzgodnienia")}{booking.preferred_time ? ` · ${String(booking.preferred_time)}` : ""}</strong></div>
            <div><span>Status</span><strong className={`booking-status-pill status-${String(booking.status ?? "new")}`}>{statusLabels[String(booking.status ?? "new")] ?? String(booking.status)}</strong></div>
          </article>
        ))}
      </div>
    </section>
  );
}
