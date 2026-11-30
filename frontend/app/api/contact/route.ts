import { NextResponse } from "next/server";
import { validate, type ContactData } from "../../../lib/validation";

export async function POST(request: Request) {
  let body: Partial<ContactData>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ detail: "Invalid JSON payload." }, { status: 400 });
  }

  const data: ContactData = {
    full_name: String(body.full_name ?? ""),
    work_email: String(body.work_email ?? ""),
    company: String(body.company ?? ""),
    service: String(body.service ?? ""),
    description: String(body.description ?? ""),
    website: String(body.website ?? ""),
  };

  // Honeypot check: silently accept bot submissions without processing
  if (data.website.trim()) {
    return NextResponse.json({ ok: true });
  }

  const errors = validate(data);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ detail: "Validation failed.", errors }, { status: 422 });
  }

  return NextResponse.json({ ok: true, message: "Thank you. Your message has been received." });
}

