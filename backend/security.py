import os
import time
from collections import defaultdict, deque

from fastapi import Request
from fastapi.concurrency import run_in_threadpool
from fastapi.responses import JSONResponse

from backend.auth import current_user, verify_token

MAX_UPLOAD_BYTES = int(os.getenv("MAX_UPLOAD_MB", "10")) * 1024 * 1024
WINDOW_SECONDS = 60
LIMITS = {"ai": 10, "upload": 5, "other": 60}  # requests per IP per window

_hits = defaultdict(deque)


def _error(status, detail):
    return JSONResponse({"detail": detail}, status_code=status)


async def guard(request: Request, call_next):
    path = request.url.path
    if request.method == "OPTIONS" or path in ("/", "/health"):
        return await call_next(request)

    # Rate limit first, so access key guessing is limited too
    if path.startswith(("/chat", "/insights")):
        kind = "ai"
    elif path.startswith("/upload"):
        kind = "upload"
    else:
        kind = "other"
    ip = request.client.host if request.client else "unknown"
    now = time.monotonic()
    hits = _hits[(ip, kind)]
    while hits and now - hits[0] > WINDOW_SECONDS:
        hits.popleft()
    if len(hits) >= LIMITS[kind]:
        return _error(429, "Too many requests. Please wait a minute.")
    hits.append(now)

    scheme, _, token = request.headers.get("authorization", "").partition(" ")
    user = None
    if scheme.lower() == "bearer":
        user = await run_in_threadpool(verify_token, token)
    if not user:
        return _error(401, "Please sign in")
    current_user.set(user)

    if request.method == "POST":
        length = request.headers.get("content-length")
        if not length or not length.isdigit():
            return _error(411, "Content-Length is required")
        limit = MAX_UPLOAD_BYTES if kind == "upload" else 10_000
        if int(length) > limit:
            return _error(413, "Request is too large")

    return await call_next(request)
