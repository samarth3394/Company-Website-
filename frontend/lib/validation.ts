export type ContactData = { full_name: string; work_email: string; company: string; service: string; description: string; website: string };
export type ContactErrors = Partial<Record<keyof ContactData, string>>;

/** Mirrors the rules in backend/schemas.py. */
export function validate(d: ContactData): ContactErrors {
  const e: ContactErrors = {};
  const len = (v: string) => v.trim().length;
  if (len(d.full_name) < 2 || len(d.full_name) > 100) e.full_name = "Enter your full name (2 to 100 characters).";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(d.work_email.trim()) || len(d.work_email) > 254) e.work_email = "Enter a valid email address.";
  if (len(d.company) > 150) e.company = "Keep the company name under 150 characters.";
  if (!d.service) e.service = "Choose a service.";
  if (len(d.description) < 20 || len(d.description) > 4000) e.description = "Describe your project in 20 to 4000 characters.";
  return e;
}
