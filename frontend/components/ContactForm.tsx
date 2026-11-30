"use client";
import { useEffect, useState, type FormEvent } from "react";
import { services } from "../lib/content";
import { validate, type ContactData, type ContactErrors } from "../lib/validation";
import { Arrow } from "./ui";

const empty: ContactData = { full_name: "", work_email: "", company: "", service: "", description: "", website: "" };
const API = process.env.NEXT_PUBLIC_API_URL;

export default function ContactForm() {
  const [data, setData] = useState(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const onSelectService = (e: Event) => {
      const detail = (e as CustomEvent<{ service?: string; description?: string }>).detail;
      if (!detail) return;
      setData((d) => ({
        ...d,
        service: detail.service ?? d.service,
        description: detail.description ?? d.description,
      }));
    };
    window.addEventListener("bn:select-service", onSelectService);
    return () => window.removeEventListener("bn:select-service", onSelectService);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const found = validate(data);
    setErrors(found);
    setMessage("");
    const first = Object.keys(found)[0];
    if (first) { (form.elements.namedItem(first) as HTMLElement | null)?.focus(); return; }
    setStatus("sending");

    const post = (url: string) =>
      fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(60000),
      });

    try {
      let res: Response;
      if (API) {
        try {
          res = await post(`${API.replace(/\/$/, "")}/api/contact`);
        } catch {
          // Fallback to built-in Next.js API route if external backend is unreachable
          res = await post("/api/contact");
        }
      } else {
        res = await post("/api/contact");
      }

      if (!res.ok) {
        setStatus("failed");
        setMessage(res.status === 429 ? "Too many attempts. Please try again later." : "We couldn’t send your message. Please check your details and try again.");
        return;
      }
      setData(empty); setStatus("sent"); setMessage("Thank you. Your message has been received.");
    } catch {
      setStatus("failed"); setMessage("We couldn’t reach the server. Your details are still here, so please try again.");
    }
  }

  const props = (name: keyof ContactData) => ({
    id: name, name, value: data[name], className: "field",
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    onChange: (e: { target: { value: string } }) => setData((d) => ({ ...d, [name]: e.target.value })),
  });
  const wrap = (name: keyof ContactData, label: string, control: React.ReactNode, full = false) => (
    <div className={full ? "sm:col-span-2" : ""}>
      <label htmlFor={name} className="text-xs text-white/90">{label}</label>
      {control}
      {errors[name] && <p id={`${name}-error`} className="mt-1.5 text-xs font-medium">+ {errors[name]}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
      {wrap("full_name", "Full Name *", <input {...props("full_name")} autoComplete="name" required />)}
      {wrap("work_email", "Work Email *", <input {...props("work_email")} type="email" autoComplete="email" required />)}
      {wrap("company", "Company", <input {...props("company")} autoComplete="organization" />)}
      {wrap("service", "Service Required *",
        <select {...props("service")} required>
          <option value="">Select a service</option>
          {[...services.map((s) => s.title), "Something else"].map((s) => <option key={s}>{s}</option>)}
        </select>)}
      {wrap("description", "Project Description *", <textarea {...props("description")} rows={4} required />, true)}
      <div className="hidden" aria-hidden="true"><label>Website<input {...props("website")} tabIndex={-1} autoComplete="off" /></label></div>
      <p className="text-xs leading-relaxed text-white/85 sm:col-span-2">
        We use these details only to respond to your enquiry. Read our{" "}
        <a href="/privacy" className="underline underline-offset-4 hover:text-white">Privacy Policy</a>.
      </p>
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="btn w-full justify-center bg-white text-sm text-ink hover:bg-soft disabled:opacity-60 sm:w-auto">
          {status === "sending" ? "Sending…" : "Start a Conversation"} <Arrow />
        </button>
        <p role="status" className="mt-4 text-sm font-medium">{message}</p>
      </div>
    </form>
  );
}
