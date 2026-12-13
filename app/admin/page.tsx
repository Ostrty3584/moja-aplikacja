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
  preferred_time: string | null;
  estimated_cost: number | null;
  paid_amount: number | null;
  internal_notes: string | null;
  vehicle_model: string | null;
  paint_condition: string | null;
  message: string | null;
  status: string;
  created_at: string;
};

function FinanceBooking({ booking, onSave }: { booking: BookingRow; onSave: (id: number, estimatedCost: number, paidAmount: number, notes: string) => Promise<void> }) {
  const [estimatedCost, setEstimatedCost] = useState(Number(booking.estimated_cost ?? 0));
  const [paidAmount, setPaidAmount] = useState(Number(booking.paid_amount ?? 0));
  const [notes, setNotes] = useState(booking.internal_notes ?? "");

  return (
    <article className="admin-finance-row">
      <div><strong>{booking.name}</strong><span>{booking.package}</span></div>
      <label><span>Koszt</span><input type="number" min="0" value={estimatedCost} onChange={(event) => setEstimatedCost(Number(event.target.value))} /></label>
      <label><span>Wpłata</span><input type="number" min="0" value={paidAmount} onChange={(event) => setPaidAmount(Number(event.target.value))} /></label>
      <label><span>Notatka</span><input value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Notatka wewnętrzna" /></label>
      <button type="button" className="admin-refresh" onClick={() => void onSave(booking.id, estimatedCost, paidAmount, notes)}>Zapisz</button>
    </article>
  );
}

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
  const [adminView, setAdminView] = useState<"dashboard" | "reservations" | "calendar" | "finance" | "clients" | "quotes" | "notifications">("dashboard");
  const [calendarMonth, setCalendarMonth] = useState(() => new Date());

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

  async function saveBookingFinance(id: number, estimatedCost: number, paidAmount: number, notes: string) {
    const { error } = await supabase
      .from("bookings")
      .update({ estimated_cost: estimatedCost, paid_amount: paidAmount, internal_notes: notes })
      .eq("id", id);

    if (error) {
      setMessage("Nie udało się zapisać danych finansowych.");
      return;
    }

    setBookings((current) => current.map((booking) => booking.id === id
      ? { ...booking, estimated_cost: estimatedCost, paid_amount: paidAmount, internal_notes: notes }
      : booking));
    setMessage("Dane rezerwacji zostały zapisane.");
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

  const isAdmin = Boolean(user?.app_metadata?.role === "admin");

  const today = new Date();
  const monthStart = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), 1);
  const monthEnd = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 0);
  const monthBookings = bookings.filter((booking) => {
    const date = new Date(`${booking.preferred_date}T12:00:00`);
    return date >= monthStart && date <= monthEnd;
  });

  const quoteRevenue = quotes
    .filter((quote) => quote.status === "accepted")
    .reduce((sum, quote) => sum + quote.price, 0);
  const bookingRevenue = bookings
    .filter((booking) => booking.status === "completed")
    .reduce((sum, booking) => sum + (Number(booking.paid_amount) || 0), 0);
  const outstandingAmount = bookings
    .filter((booking) => booking.status !== "cancelled")
    .reduce((sum, booking) => sum + (Number(booking.estimated_cost) || 0), 0);

  const clients = useMemo(() => {
    const map = new Map<string, { name: string; email: string; phone: string; visits: number; lastVisit: string }>();
    for (const booking of bookings) {
      const key = `${booking.email ?? ""}|${booking.phone}`;
      const current = map.get(key);
      if (!current || booking.preferred_date > current.lastVisit) {
        map.set(key, {
          name: booking.name,
          email: booking.email ?? "",
          phone: booking.phone,
          visits: (current?.visits ?? 0) + 1,
          lastVisit: booking.preferred_date,
        });
      } else if (current) {
        current.visits += 1;
      }
    }
    return Array.from(map.values()).sort((a, b) => b.lastVisit.localeCompare(a.lastVisit));
  }, [bookings]);

  const calendarDays = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const first = new Date(year, month, 1);
    const mondayOffset = (first.getDay() + 6) % 7;
    const start = new Date(year, month, 1 - mondayOffset);
    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(start);
      date.setDate(start.getDate() + index);
      return date;
    });
  }, [calendarMonth]);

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

  if (!isAdmin) {
    return (
      <main className="page-shell admin-page">
        <section className="admin-login-card">
          <span className="eyebrow">NOVA DETAIL</span>
          <h1>Brak uprawnień</h1>
          <p>To konto nie ma roli administratora.</p>
          <a className="button-accent" href="/">Wróć na stronę główną</a>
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
          <button type="button" className={adminView === "dashboard" ? "is-active" : ""} onClick={() => setAdminView("dashboard")}><span aria-hidden="true">▦</span>Dashboard</button>
          <button type="button" className={adminView === "reservations" ? "is-active" : ""} onClick={() => setAdminView("reservations")}><span aria-hidden="true">■</span>Rezerwacje</button>
          <button type="button" className={adminView === "calendar" ? "is-active" : ""} onClick={() => setAdminView("calendar")}><span aria-hidden="true">▣</span>Kalendarz</button>
          <button type="button" className={adminView === "finance" ? "is-active" : ""} onClick={() => setAdminView("finance")}><span aria-hidden="true">$</span>Koszty i finanse</button>
          <button type="button" className={adminView === "clients" ? "is-active" : ""} onClick={() => setAdminView("clients")}><span aria-hidden="true">●</span>Klienci i pojazdy</button>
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
            <span className="admin-date">CRM / {({ dashboard: "Dashboard", reservations: "Rezerwacje", calendar: "Kalendarz", finance: "Finanse", clients: "Klienci", quotes: "Wyceny", notifications: "Powiadomienia" } as Record<string, string>)[adminView]}</span>
            <h1>{{ dashboard: "Dashboard", reservations: "Rezerwacje", calendar: "Kalendarz", finance: "Koszty i finanse", clients: "Klienci i pojazdy", quotes: "Panel wyników", notifications: "Powiadomienia" }[adminView]}</h1>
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

          {adminView === "dashboard" && (
            <section className="admin-dashboard-grid">
              <article className="admin-dashboard-card admin-today-card">
                <span>Dzisiejsze wizyty</span>
                <strong>{bookings.filter((booking) => booking.preferred_date === today.toLocaleDateString("en-CA")).length}</strong>
                <div>{monthBookings.slice(0, 4).map((booking) => <div key={booking.id}><span>{booking.preferred_time || "Termin"}</span><strong>{booking.name}</strong><small>{booking.package}</small></div>)}</div>
              </article>
              <article className="admin-dashboard-card"><span>Przychód z realizacji</span><strong>{bookingRevenue.toLocaleString("pl-PL")} zł</strong><small>{quotes.filter((quote) => quote.status === "accepted").length} zaakceptowanych wycen</small></article>
              <article className="admin-dashboard-card"><span>Wartość wycen zaakceptowanych</span><strong>{quoteRevenue.toLocaleString("pl-PL")} zł</strong><small>Łączna wartość ofert</small></article>
              <article className="admin-dashboard-card"><span>Do rozliczenia</span><strong>{outstandingAmount.toLocaleString("pl-PL")} zł</strong><small>Nieanulowane rezerwacje</small></article>
            </section>
          )}

          {adminView === "calendar" && (
            <section className="admin-calendar-panel">
              <header className="admin-calendar-header">
                <button type="button" onClick={() => setCalendarMonth((current) => new Date(current.getFullYear(), current.getMonth() - 1, 1))}>←</button>
                <h2>{calendarMonth.toLocaleDateString("pl-PL", { month: "long", year: "numeric" })}</h2>
                <button type="button" onClick={() => setCalendarMonth((current) => new Date(current.getFullYear(), current.getMonth() + 1, 1))}>→</button>
              </header>
              <div className="admin-calendar-weekdays"><span>Pn</span><span>Wt</span><span>Śr</span><span>Cz</span><span>Pt</span><span>So</span><span>Nd</span></div>
              <div className="admin-calendar-grid">
                {calendarDays.map((date) => {
                  const dateKey = date.toLocaleDateString("en-CA");
                  const dayBookings = monthBookings.filter((booking) => booking.preferred_date === dateKey);
                  const outside = date.getMonth() !== calendarMonth.getMonth();
                  return (
                    <article className={`admin-calendar-day ${outside ? "is-outside" : ""}`} key={dateKey}>
                      <span>{date.getDate()}</span>
                      {dayBookings.slice(0, 3).map((booking) => <button type="button" key={booking.id} onClick={() => setAdminView("reservations")}><strong>{booking.preferred_time || "Termin"}</strong><small>{booking.name}</small></button>)}
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {adminView === "finance" && (
            <section className="admin-finance-panel">
              <div className="admin-finance-summary">
                <article><span>Wpłaty zrealizowane</span><strong>{bookingRevenue.toLocaleString("pl-PL")} zł</strong></article>
                <article><span>Wartość wycen</span><strong>{quoteRevenue.toLocaleString("pl-PL")} zł</strong></article>
                <article><span>Do rozliczenia</span><strong>{outstandingAmount.toLocaleString("pl-PL")} zł</strong></article>
              </div>
              <div className="admin-finance-list">
                {bookings.map((booking) => (
                  <FinanceBooking key={booking.id} booking={booking} onSave={saveBookingFinance} />
                ))}
              </div>
            </section>
          )}

          {adminView === "clients" && (
            <section className="admin-clients-panel">
              {clients.map((client) => (
                <article className="admin-client-card" key={`${client.email}|${client.phone}`}>
                  <div className="admin-client-avatar">{client.name.charAt(0).toUpperCase()}</div>
                  <div><strong>{client.name}</strong><span>{client.email || "Brak e-maila"}</span><small>{client.phone}</small></div>
                  <div><span>{client.visits} wizyt</span><small>Ostatnio: {client.lastVisit}</small></div>
                </article>
              ))}
              {clients.length === 0 && <p className="admin-empty">Brak klientów w rezerwacjach.</p>}
            </section>
          )}

          {adminView === "quotes" && (
            <section className="admin-crm-panel"><CRMDashboard quotes={quotes} /></section>
          )}

          {adminView === "notifications" && (
            <section className="admin-crm-panel"><CRMNotifications quotes={quotes} onSelect={() => undefined} /></section>
          )}

          {adminView === "reservations" && <section className="admin-table-panel">
            <div className="admin-table-heading">
              <div><strong>Lista rezerwacji</strong><span>{filtered.length} {filtered.length === 1 ? "wynik" : "wyników"}</span></div>
              <button type="button" className="admin-refresh" onClick={loadBookings}>Odśwież</button>
            </div>

            <div className="admin-toolbar">
              <label className="admin-search"><span className="visually-hidden">Szukaj</span><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Szukaj klienta, pojazdu lub telefonu" /></label>
              <select value={filter} onChange={(event) => setFilter(event.target.value)}>
                <option value="all">Wszystkie statusy</option>
                {Object.entries(statusLabels).map(([value, label]) => <option value={value} key={value}>{label}</option>)}
              </select>
            </div>

            <div className="admin-table-columns" aria-hidden="true">
              <span>Klient i pojazd</span>
              <span>Usługa</span>
              <span>Termin</span>
              <span>Kontakt</span>
              <span>Status</span>
            </div>

            {message && <p className="admin-message">{message}</p>}
            {loading ? <p className="admin-empty">Ładowanie rezerwacji...</p> : (
              <div className="admin-list">
                {filtered.length === 0 ? <p className="admin-empty">Brak rezerwacji spełniających kryteria.</p> : filtered.map((booking) => (
                  <article className="admin-booking" key={booking.id}>
                    <div className="admin-client-avatar">{booking.name.trim().charAt(0).toUpperCase()}</div>
                    <div className="admin-booking-main">
                      <span>Klient</span>
                      <strong>{booking.name}</strong>
                      <span>Pojazd</span>
                      <strong>{booking.vehicle_model || "Nie podano pojazdu"}</strong>
                      <small>{booking.paint_condition || "Brak informacji o lakierze"}</small>
                    </div>
                    <div className="admin-booking-service">
                      <span>Usługa</span>
                      <strong>{booking.package}</strong>
                      <small>{booking.paint_condition || "Brak stanu lakieru"}</small>
                    </div>
                    <div className="admin-booking-date">
                      <span>Termin</span>
                      <strong>{booking.preferred_date}</strong>
                      <small>{booking.preferred_time || "Godzina do ustalenia"}</small>
                    </div>
                    <div className="admin-booking-contact">
                      <span>Kontakt</span>
                      {booking.email && <strong>{booking.email}</strong>}
                      <small>{booking.phone}</small>
                    </div>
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
