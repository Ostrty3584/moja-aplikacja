export async function POST(request: Request) {
  const body = await request.json();
  const { email, phone, name, status, preferredDate } = body as {
    email?: string;
    phone?: string;
    name?: string;
    status?: string;
    preferredDate?: string;
  };

  const results: string[] = [];

  if (process.env.RESEND_API_KEY && email) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.NOTIFICATION_FROM_EMAIL ?? "NOVA DETAIL <noreply@novadetail.pl>",
        to: [email],
        subject: `NOVA DETAIL — status rezerwacji: ${status}`,
        text: `Cześć ${name ?? ""}, status Twojej rezerwacji to: ${status}. Termin: ${preferredDate ?? "do uzgodnienia"}.`,
      }),
    });
    results.push(response.ok ? "email:sent" : `email:error:${response.status}`);
  }

  if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_FROM_NUMBER && phone) {
    const auth = Buffer.from(`${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`).toString("base64");
    const params = new URLSearchParams({
      To: phone,
      From: process.env.TWILIO_FROM_NUMBER,
      Body: `NOVA DETAIL: status rezerwacji ${status}. Termin: ${preferredDate ?? "do uzgodnienia"}.`,
    });

    const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_ACCOUNT_SID}/Messages.json`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params,
    });
    results.push(response.ok ? "sms:sent" : `sms:error:${response.status}`);
  }

  return Response.json({ sent: results, configured: results.length > 0 });
}
