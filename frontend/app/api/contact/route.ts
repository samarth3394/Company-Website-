import { NextResponse } from "next/server";
import { site } from "../../../lib/content";
import { validate, type ContactData } from "../../../lib/validation";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  let body: Partial<ContactData>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ detail: "Invalid JSON payload." }, { status: 400 });
  }

  const data: ContactData = {
    full_name: String(body.full_name ?? "").trim(),
    work_email: String(body.work_email ?? "").trim(),
    company: String(body.company ?? "").trim(),
    service: String(body.service ?? "").trim(),
    description: String(body.description ?? "").trim(),
    website: String(body.website ?? "").trim(),
  };

  // Honeypot check: silently accept bot submissions without processing
  if (data.website) {
    return NextResponse.json({ ok: true });
  }

  const errors = validate(data);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ detail: "Validation failed.", errors }, { status: 422 });
  }

  const toEmail = site.email ?? "info@bhartinexus.in";
  const resendKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL ?? "Bharti Nexus Website <onboarding@resend.dev>";

  if (resendKey) {
    const html = `
      <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;color:#080808">
        <h2 style="margin-bottom:16px;color:#1535f5">New Website Enquiry — ${escapeHtml(site.name)}</h2>
        <table style="width:100%;border-collapse:collapse;font-size:14px">
          <tr><td style="padding:8px 0;font-weight:600;width:140px">Full Name</td><td style="padding:8px 0">${escapeHtml(data.full_name)}</td></tr>
          <tr><td style="padding:8px 0;font-weight:600">Work Email</td><td style="padding:8px 0">${escapeHtml(data.work_email)}</td></tr>
          <tr><td style="padding:8px 0;font-weight:600">Company</td><td style="padding:8px 0">${escapeHtml(data.company || "—")}</td></tr>
          <tr><td style="padding:8px 0;font-weight:600">Service</td><td style="padding:8px 0">${escapeHtml(data.service)}</td></tr>
        </table>
        <div style="margin-top:16px;padding:14px;background:#f3f3f3;border-left:3px solid #1535f5">
          <p style="margin:0 0 6px;font-weight:600;font-size:13px">Project Description</p>
          <p style="margin:0;white-space:pre-wrap;font-size:14px">${escapeHtml(data.description)}</p>
        </div>
      </div>
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: data.work_email,
        subject: `New Enquiry: ${data.service} — ${data.full_name}`,
        html,
        text: `Name: ${data.full_name}\nEmail: ${data.work_email}\nCompany: ${data.company || "-"}\nService: ${data.service}\n\nDescription:\n${data.description}`,
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      console.error("Resend email failed:", res.status, errText);
      return NextResponse.json({ detail: "Unable to send email right now. Please email us directly." }, { status: 502 });
    }
  } else {
    console.warn("RESEND_API_KEY is not set. Enquiry received for", toEmail, {
      full_name: data.full_name,
      work_email: data.work_email,
      company: data.company,
      service: data.service,
    });
  }

  return NextResponse.json({ ok: true, message: "Thank you. Your message has been received." });
}
