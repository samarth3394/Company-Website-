# Bharti Nexus Technologies website

`frontend/` Next.js + TypeScript + Tailwind. `backend/` FastAPI + PostgreSQL.
`preview.html` is a standalone local preview (not for deployment).

## Run
    cd frontend && cp .env.example .env.local && npm install && npm run build && npm start
    cd backend && pip install -r requirements.txt && psql "$DATABASE_URL" -f schema.sql
    uvicorn main:app --reload      # needs DATABASE_URL and ALLOWED_ORIGINS exported
    pytest tests

## Deploy
- Vercel: root directory `frontend`; set NEXT_PUBLIC_API_URL to the backend URL, then redeploy.
- Render: root directory `backend`; build `pip install -r requirements.txt`;
  start `uvicorn main:app --host 0.0.0.0 --port $PORT --proxy-headers`.
  Add `--forwarded-allow-ips` for your host's proxy, then check that the rate limit sees visitor IPs.
- Supabase: run schema.sql; use its Postgres connection string (pooler string if direct fails).

## Not yet verified
Next.js build, FastAPI endpoint and database insert have not been run (packages unavailable).

## Before launch
- Confirm the technology list, solution descriptions, capability text and principles (lib/content.ts).
- Add verified email, phone and social links (lib/content.ts).
- Replace every image in public/images (keep paths or update them, and update alt text). Use only images you have rights to.
- Write the three articles, then add dates and links.
- Add a reviewed Privacy Policy (the form collects personal data), plus Terms if needed.
- Decide how you will be told about new messages: they are only saved to the database; no email is sent.

## Differences from the brief
- Scroll motion uses CSS and IntersectionObserver; GSAP and Framer Motion are not used.
- Icons are small inline SVGs instead of Lucide React.
- Technology ticker uses text names, not third-party logos.
- Testimonials are replaced by draft principles; metrics are capability labels.
