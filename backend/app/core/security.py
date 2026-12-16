"""Security utilities: rate limiting, input sanitization, and spam checks."""

import html
import re

from slowapi import Limiter
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)

_CONTROL_CHARS_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")
_MULTI_SPACE_RE = re.compile(r"[ \t]{2,}")


def sanitize_text(value: str, *, preserve_newlines: bool = False) -> str:
    """Strip control characters, normalize whitespace, and escape HTML tags."""
    cleaned = _CONTROL_CHARS_RE.sub("", value).strip()
    if not preserve_newlines:
        cleaned = " ".join(cleaned.splitlines())
    cleaned = _MULTI_SPACE_RE.sub(" ", cleaned)
    return html.escape(cleaned, quote=False)


def is_honeypot_triggered(honeypot_value: str | None) -> bool:
    """Return True if a hidden anti-spam honeypot field was populated by a bot."""
    return bool(honeypot_value and honeypot_value.strip())
