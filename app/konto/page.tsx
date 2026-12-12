"use client";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../../lib/supabase";

 type BookingRow = {
  id: number;
  package: string;
  preferred_date: string;
  preferred_time: string | null;
  vehicle_model: string | null;
  status: string;
  created_at: string;
};

const statusLabels: Record<string, string> = {
  new: "Nowa",
  confirmed: "Potwierdzona",
  completed: "Zrealizowana",
  cancelled: "Anulowana",
};

export default function AccountPage() {
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<BookingRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      if (data.user) void loadBookings(data.user.email);
      else setLoading(false);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user?.email) void loadBookings(session.user.email);
    });

    return () => data.subscription.unsubscribe();
  }, []);

  async function loadBookings(email?: string) {
    if (!email) return;
    setLoading(true);
    const { data } = await supabase
      .from("bookings")
      .select("*")
      .eq("email", email)
      .order("created_at", { ascending: false });
    setBookings((data ?? []) as BookingRow[]);
    setLoading(false);
  }

  return (
    <main className="page-shell account-page">
      <section className="account-shell">
        <span className="eyebrow">NOVA DETAIL</span>
        <h1>Historia wizyt</h1>

        {!user ? (
          <div className="account-empty">
            <p>Zaloguj się, aby zobaczyć swoje rezerwacje i historię wizyt.</p>
            <a className="button-accent" href="/">Zaloguj się</a>
          </div>
        ) : (
          <>
            <p className="account-email">Konto: <strong>{user.email}</strong></p>
            {loading ? <p>Ładowanie historii...</p> : bookings.length === 0 ? (
              <p className="account-empty">Nie masz jeszcze zarejestrowanych wizyt.</p>
            ) : (
              <div className="account-bookings">
                {bookings.map((booking) => (
                  <article key={booking.id} className="account-booking">
                    <div><span>Pakiet</span><strong>{booking.package}</strong></div>
                    <div><span>Pojazd</span><strong>{booking.vehicle_model ?? "Nie podano"}</strong></div>
                    <div><span>Termin</span><strong>{booking.preferred_date}{booking.preferred_time ? ` · ${booking.preferred_time}` : ""}</strong></div>
                    <div><span>Status</span><strong className={`booking-status-pill status-${booking.status}`}>{statusLabels[booking.status] ?? booking.status}</strong></div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
