import logging
import os
import time
from collections import defaultdict, deque

import psycopg
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware

from schemas import ContactIn

DATABASE_URL = os.environ["DATABASE_URL"]
ORIGINS = [o.strip() for o in os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(",") if o.strip()]
LIMIT, WINDOW = 5, 3600
# In-memory limit: per process, resets on restart. Use a shared store if you run several instances.
hits: dict[str, deque] = defaultdict(deque)
log = logging.getLogger("contact")

app = FastAPI(title="Bharti Nexus contact API", docs_url=None, redoc_url=None, openapi_url=None)
app.add_middleware(CORSMiddleware, allow_origins=ORIGINS, allow_methods=["POST"], allow_headers=["Content-Type"])


def client_ip(request: Request) -> str:
    # Run uvicorn with --proxy-headers behind a trusted proxy so this is the real visitor.
    return request.client.host if request.client else "unknown"


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/api/contact", status_code=201)
def contact(data: ContactIn, request: Request):
    now, q = time.monotonic(), hits[client_ip(request)]
    while q and now - q[0] > WINDOW:
        q.popleft()
    if len(q) >= LIMIT:
        raise HTTPException(429, "Too many requests")
    q.append(now)

    if data.website:  # bot: accept silently, store nothing
        return {"status": "received"}
    try:
        with psycopg.connect(DATABASE_URL, connect_timeout=10) as conn:
            conn.execute(
                "INSERT INTO contact_messages (full_name, work_email, company, service, description) "
                "VALUES (%s, %s, %s, %s, %s)",
                (data.full_name, data.work_email, data.company or None, data.service, data.description),
            )
    except psycopg.Error as exc:
        log.error("database error: %s", type(exc).__name__)  # never log personal details
        raise HTTPException(503, "Could not save your message") from None
    return {"status": "received"}
