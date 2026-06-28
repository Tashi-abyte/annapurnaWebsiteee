"""
Rate limiting via slowapi (a FastAPI-friendly wrapper around limits).
Limits are applied per-route with a decorator — see routers/contact.py
for the actual usage on the public inquiry endpoint.
"""
from slowapi import Limiter
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)
