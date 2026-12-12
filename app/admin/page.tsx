"use client";

import { useEffect, useMemo, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../../lib/supabase";
import CRMDashboard from "../../components/CRMDashboard";
import CRMNotifications from "../../components/CRMNotifications";
import type { Quote } from "../../types/Quote";

 type BookingRow = {
  id: number;
  name: string;
  email: string | null;
  phone: string;
  package: string;
  preferred_date: string;
  vehicle_model: string | null;
  paint_condition: string | null;
  message: string | null;
  status: string;
  created_at: string;
};

const statusLabels: Record<string, string> = {
  new: "Nowa",
  confirmed: "Potwierdzona",
  completed: "Zrealizowana",
  cancelled: "Anulowana",
};

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<BookingRow[]>([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [adminView, setAdminView] = useState<"reservations" | "quotes" | "notifications">("reservations");

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    void loadBookings();
    void loadQuotes();
  }, [user]);

  async function loadBookings() {
    setLoading(true);
    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage("Nie udało się pobrać rezerwacji. Utwórz tabelę bookings i skonfiguruj RLS.");
    } else {
      setBookings((data ?? []) as BookingRow[]);
      setMessage("");
    }
    setLoading(false);
  }

  async function loadQuotes() {
    const { data, error } = await supabase
      .from("quotes")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) {
      setQuotes((data ?? []).map((quote) => ({
        id: Number(quote.id),
        name: String(quote.name ?? ""),
        email: String(quote.email ?? ""),
        phone: String(quote.phone ?? ""),
        area: Number(quote.area ?? 0),
        rooms: Number(quote.rooms ?? 0),
        type: quote.type,
        price: Number(quote.price ?? 0),
        debrisRemoval: Boolean(quote.debris_removal),
        created_at: String(quote.created_at ?? ""),
        status: quote.status,
        notes: quote.notes ?? null,
        nextContact: quote.next_contact ?? null,
        lastContactAt: quote.last_contact_at ?? null,
        vehicleModel: quote.vehicle_model ?? null,
        paintCondition: quote.paint_condition ?? null,
      })));
    }
  }

  async function changeStatus(id: number, status: string) {
    const booking = bookings.find((item) => item.id === id);
    const { error } = await supabase.from("bookings").update({ status }).eq("id", id);

    if (error) {
      setMessage("Nie udało się zmienić statusu rezerwacji.");
      return;
    }

    setBookings((current) => current.map((booking) => booking.id === id ? { ...booking, status } : booking));

    if (booking?.email) {
      await fetch("/api/booking-notification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: booking.email,
          phone: booking.phone,
          name: booking.name,
          status,
          preferredDate: booking.preferred_date,
        }),
      });
    }
  }

  const filtered = useMemo(() => bookings.filter((booking) => {
    const matchesStatus = filter === "all" || booking.status === filter;
    const haystack = `${booking.name} ${booking.email ?? ""} ${booking.phone} ${booking.vehicle_model ?? ""}`.toLowerCase();
    return matchesStatus && haystack.includes(search.toLowerCase());
  }), [bookings, filter, search]);

  if (!user) {
    return (
      <main className="page-shell admin-page">
        <section className="admin-login-card">
          <span className="eyebrow">NOVA DETAIL</span>
          <h1>Panel administracyjny</h1>
          <p>Zaloguj się na konto z uprawnieniami operatora.</p>
          <a className="button-accent" href="/">Wróć na stronę i zaloguj się</a>
        </section>
      </main>
    );
  }

  return (
    <main className="admin-page">
      <aside className="admin-sidebar">
        <a className="admin-brand" href="/" aria-label="NOVA DETAIL, strona główna">
          <span className="brand-mark">ND</span>
          <span><strong>NOVA DETAIL</strong><small>CRM</small></span>
        </a>

        <nav className="admin-nav" aria-label="Nawigacja panelu">
          <span className="admin-nav-label">Workspace</span>
          <button type="button" className={adminView === "reservations" ? "is-active" : ""} onClick={() => setAdminView("reservations")}><span aria-hidden="true">■</span>Rezerwacje</button>
          <button type="button" className={adminView === "quotes" ? "is-active" : ""} onClick={() => setAdminView("quotes")}><span aria-hidden="true">◫</span>Panel wyników</button>
          <button type="button" className={adminView === "notifications" ? "is-active" : ""} onClick={() => setAdminView("notifications")}><span aria-hidden="true">●</span>Powiadomienia</button>
          <a href="/"><span aria-hidden="true">⌂</span>Strona główna</a>
          <a href="/rezerwacja"><span aria-hidden="true">＋</span>Nowa rezerwacja</a>
        </nav>

        <button type="button" className="admin-logout" onClick={() => supabase.auth.signOut().then(() => setUser(null))}>Wyloguj się</button>
      </aside>

      <section className="admin-workspace">
        <header className="admin-topbar">
          <div>
            <span className="admin-date">CRM / Rezerwacje</span>
            <h1>Rezerwacje</h1>
          </div>
          <div className="admin-user">
            <span>{user.email?.charAt(0).toUpperCase()}</span>
            <div><strong>Administrator</strong><small>{user.email}</small></div>
          </div>
        </header>

        <div className="admin-content">
          <div className="admin-metrics">
            <article><span>Wszystkie</span><strong>{bookings.length}</strong><small>rezerwacje</small></article>
            <article><span>Nowe</span><strong>{bookings.filter((item) => item.status === "new").length}</strong><small>do obsłużenia</small></article>
            <article><span>Potwierdzone</span><strong>{bookings.filter((item) => item.status === "confirmed").length}</strong><small>zaplanowane</small></article>
            <article><span>Zrealizowane</span><strong>{bookings.filter((item) => item.status === "completed").length}</strong><small>zamknięte wizyty</small></article>
          </div>

          {adminView === "quotes" && (
            <section className="admin-crm-panel"><CRMDashboard quotes={quotes} /></section>
          )}

          {adminView === "notifications" && (
            <section className="admin-crm-panel"><CRMNotifications quotes={quotes} onSelect={() => undefined} /></section>
          )}

          {adminView === "reservations" && <section className="admin-table-panel">
            <div className="admin-toolbar">
              <label className="admin-search"><span className="visually-hidden">Szukaj</span><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Szukaj klienta, pojazdu lub telefonu" /></label>
              <select value={filter} onChange={(event) => setFilter(event.target.value)}>
                <option value="all">Wszystkie statusy</option>
                {Object.entries(statusLabels).map(([value, label]) => <option value={value} key={value}>{label}</option>)}
              </select>
              <button type="button" className="admin-refresh" onClick={loadBookings}>Odśwież</button>
            </div>

            {message && <p className="admin-message">{message}</p>}
            {loading ? <p className="admin-empty">Ładowanie rezerwacji...</p> : (
              <div className="admin-list">
                {filtered.length === 0 ? <p className="admin-empty">Brak rezerwacji spełniających kryteria.</p> : filtered.map((booking) => (
                  <article className="admin-booking" key={booking.id}>
                    <div className="admin-client-avatar">{booking.name.trim().charAt(0).toUpperCase()}</div>
                    <div className="admin-booking-main">
                      <strong>{booking.name}</strong>
                      <span>{booking.vehicle_model || "Pojazd niepodany"}</span>
                      <small>{booking.paint_condition || "Brak stanu lakieru"}</small>
                    </div>
                    <div className="admin-booking-service"><span>Usługa</span><strong>{booking.package}</strong><small>{booking.preferred_date}</small></div>
                    <div className="admin-booking-contact"><span>Kontakt</span>{booking.email && <strong>{booking.email}</strong>}<small>{booking.phone}</small></div>
                    <select className={`admin-status status-${booking.status}`} value={booking.status} onChange={(event) => changeStatus(booking.id, event.target.value)}>
                      {Object.entries(statusLabels).map(([value, label]) => <option value={value} key={value}>{label}</option>)}
                    </select>
                  </article>
                ))}
              </div>
            )}
          </section>}
        </div>
      </section>
    </main>
  );
}
