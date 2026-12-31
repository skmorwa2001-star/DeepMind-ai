import os
from contextvars import ContextVar
from functools import lru_cache

import jwt

current_user = ContextVar("current_user", default=None)


@lru_cache
def _jwks_client(url):
    return jwt.PyJWKClient(f"{url}/auth/v1/.well-known/jwks.json")


def verify_token(token):
    """Return the Supabase user id, or None if the token is not valid."""
    url = os.getenv("SUPABASE_URL", "").rstrip("/")
    if not url or not token:
        return None
    try:
        key = _jwks_client(url).get_signing_key_from_jwt(token).key
        claims = jwt.decode(
            token,
            key,
            algorithms=["ES256", "RS256"],
            audience="authenticated",
            issuer=f"{url}/auth/v1",
            options={"require": ["exp", "sub"]},
        )
    except jwt.PyJWTError:
        return None
    
    return claims["sub"]
