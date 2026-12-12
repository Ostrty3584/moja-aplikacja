import { createClient } from "@supabase/supabase-js";

export async function POST(request: Request) {
  const body = await request.json();
  const email = String(body.email ?? "").trim().toLowerCase();
  const phone = String(body.phone ?? "").replace(/\D/g, "");

  if (!email || !phone) {
    return Response.json({ error: "Podaj e-mail i numer telefonu." }, { status: 400 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    return Response.json({ error: "Usługa statusu rezerwacji nie jest skonfigurowana." }, { status: 503 });
  }

  const supabase = createClient(url, key);
  const { data, error } = await supabase
    .from("bookings")
    .select("id,name,email,phone,package,preferred_date,preferred_time,status,vehicle_model,created_at")
    .eq("email", email)
    .order("created_at", { ascending: false });

  if (error) {
    return Response.json({ error: "Nie udało się pobrać statusu rezerwacji." }, { status: 500 });
  }

  const normalizedPhoneMatches = (data ?? []).filter((booking) =>
    String(booking.phone ?? "").replace(/\D/g, "") === phone
  );

  return Response.json({ bookings: normalizedPhoneMatches });
}
