"use client";

import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "../lib/supabase";

export default function Booking() {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState<"success" | "error">("success");
  const [notificationEnabled, setNotificationEnabled] = useState(false);
  const [preferredDate, setPreferredDate] = useState("");
  const [takenSlots, setTakenSlots] = useState<string[]>([]);

  useEffect(() => {
    let channel: ReturnType<typeof supabase.channel> | null = null;

    async function subscribeToBookings() {
      const { data } = await supabase.auth.getUser();
      if (!data.user) return;

      channel = supabase
        .channel("booking-notifications")
        .on(
          "postgres_changes",
          { event: "INSERT", schema: "public", table: "bookings" },
          (payload) => {
            const booking = payload.new as { name?: string; package?: string };
            if (Notification.permission === "granted") {
              new Notification("Nowa rezerwacja detailingowa", {
                body: `${booking.name ?? "Klient"} — ${booking.package ?? "Pakiet detailingowy"}`,
              });
            }
          }
        )
        .subscribe();
    }

    void subscribeToBookings();
    setNotificationEnabled(typeof Notification !== "undefined" && Notification.permission === "granted");
    loadAvailableDates();

    return () => {
      if (channel) void supabase.removeChannel(channel);
    };
  }, []);

  async function loadAvailableDates() {
    const start = new Date();
    const end = new Date();
    end.setDate(end.getDate() + 45);

    const { data } = await supabase
      .from("bookings")
      .select("preferred_date,preferred_time")
      .gte("preferred_date", start.toLocaleDateString("en-CA"))
      .lte("preferred_date", end.toLocaleDateString("en-CA"));

    setTakenSlots((data ?? []).map((item) => `${item.preferred_date} ${item.preferred_time ?? ""}`));
  }

  async function enableNotifications() {
    if (typeof Notification === "undefined") return;
    const permission = await Notification.requestPermission();
    setNotificationEnabled(permission === "granted");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setSubmitting(true);
    setStatus("");

    const preferredDate = String(formData.get("date") ?? "");
    const preferredTime = String(formData.get("time") ?? "");
    const today = new Date().toLocaleDateString("en-CA");

    if (preferredDate < today) {
      setStatusType("error");
      setStatus("Wybierz dzisiejszą lub późniejszą datę rezerwacji.");
      setSubmitting(false);
      return;
    }

    const { data: authData } = await supabase.auth.getUser();

    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim() || null,
      phone: String(formData.get("phone") ?? "").trim(),
      package: String(formData.get("package") ?? ""),
      preferred_date: preferredDate,
      preferred_time: preferredTime,
      privacy_consent: formData.get("privacy_consent") === "on",
      notification_consent: formData.get("notification_consent") === "on",
      vehicle_model: String(formData.get("vehicle_model") ?? "").trim(),
      paint_condition: String(formData.get("paint_condition") ?? ""),
      message: String(formData.get("message") ?? "").trim() || null,
      status: "new",
      user_id: authData.user?.id ?? null,
    };

    const { error } = await supabase.from("bookings").insert(payload);

    if (error) {
      setStatusType("error");
      setStatus("Nie udało się zapisać rezerwacji. Spróbuj ponownie później.");
      console.error("Błąd rezerwacji:", error);
    } else {
      setStatusType("success");
      setStatus("Zgłoszenie zostało zapisane. Skontaktujemy się wkrótce.");
      form.reset();
      setPreferredDate("");
    }

    setSubmitting(false);
  }

  return (
    <section className="booking-section" id="rezerwacja">
      <div className="booking-copy">
        <span className="eyebrow">Rezerwacja</span>
        <h2>Zarezerwuj termin detailingowy</h2>
        <p>Wybierz usługę i preferowany termin. Potwierdzenie otrzymasz telefonicznie lub mailowo po weryfikacji dostępności.</p>
        <div className="booking-meta">
          <div><span>01</span><strong>Wstępna diagnoza</strong></div>
          <div><span>02</span><strong>Potwierdzenie terminu</strong></div>
          <div><span>03</span><strong>Realizacja i odbiór</strong></div>
        </div>
        <button type="button" className="button-secondary booking-notifications" onClick={enableNotifications}>
          {notificationEnabled ? "Powiadomienia włączone" : "Włącz powiadomienia"}
        </button>
      </div>

      <form className="booking-form" onSubmit={handleSubmit}>
        <label><span>Imię i nazwisko</span><input name="name" required placeholder="Jan Kowalski" /></label>
        <label><span>Telefon</span><input name="phone" type="tel" required placeholder="000 000 000" /></label>
        <label><span>E-mail</span><input name="email" type="email" placeholder="jan@email.pl" /></label>
        <label><span>Pakiet</span><select name="package" required><option value="">Wybierz pakiet</option><option>Mycie i odświeżenie</option><option>Korekta lakieru</option><option>Detailing wnętrza</option><option>Pakiet premium</option></select></label>
        <label><span>Marka i model</span><input name="vehicle_model" required placeholder="np. BMW 330i" /></label>
        <label><span>Stan lakieru</span><select name="paint_condition" required><option>Dobry</option><option>Średni — zarysowania</option><option>Zły — matowy lub uszkodzony</option></select></label>
        <label>
          <span>Preferowana data</span>
          <input name="date" type="date" min={new Date().toLocaleDateString("en-CA")} value={preferredDate} onChange={(event) => setPreferredDate(event.target.value)} required />
        </label>
        <label>
          <span>Godzina</span>
          <select name="time" required>
            <option value="">Wybierz godzinę</option>
            {["09:00","11:30","14:00","16:30"].map((time) => {
              const occupied = takenSlots.includes(`${preferredDate} ${time}`);
              return <option value={time} disabled={occupied} key={time}>{time}{occupied ? " — zajęte" : ""}</option>;
            })}
          </select>
        </label>
        <label className="booking-message"><span>Uwagi</span><textarea name="message" rows={4} placeholder="Dodatkowe informacje o pojazdzie" /></label>
        <label className="booking-consent"><input type="checkbox" name="privacy_consent" required /> <span>Zgadzam się na przetwarzanie danych w celu obsługi rezerwacji.</span></label>
        <label className="booking-consent"><input type="checkbox" name="notification_consent" /> <span>Chcę otrzymywać powiadomienia e-mail/SMS o statusie rezerwacji.</span></label>
        <button type="submit" className="button-accent" disabled={submitting}>{submitting ? "Zapisywanie..." : "Wyślij rezerwację"}<span aria-hidden="true">→</span></button>
        <p className={`booking-status ${statusType}`} data-booking-status role="status">{status}</p>
      </form>
    </section>
  );
}
