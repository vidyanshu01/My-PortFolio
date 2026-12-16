"""Optional SMTP email notification service for contact form submissions."""

import asyncio
from email.message import EmailMessage
import logging
import smtplib

from app.core.config import Settings, get_settings

logger = logging.getLogger(__name__)


class EmailService:
    """Send contact inquiry notifications via SMTP when configured."""

    def __init__(self, settings: Settings | None = None) -> None:
        self.settings = settings or get_settings()

    @property
    def is_configured(self) -> bool:
        """Return True if SMTP host and credentials are set."""
        return bool(
            self.settings.SMTP_HOST.strip()
            and self.settings.SMTP_USERNAME.strip()
            and self.settings.SMTP_PASSWORD.strip()
            and self.settings.CONTACT_RECIPIENT_EMAIL.strip()
        )

    def _send_sync(
        self,
        *,
        sender_name: str,
        sender_email: str,
        subject: str,
        message: str,
    ) -> None:
        email = EmailMessage()
        email["Subject"] = f"[Portfolio Contact] {subject}"
        email["From"] = self.settings.SMTP_USERNAME
        email["To"] = self.settings.CONTACT_RECIPIENT_EMAIL
        email["Reply-To"] = sender_email
        email.set_content(
            f"New portfolio inquiry received:\n\n"
            f"Name: {sender_name}\n"
            f"Email: {sender_email}\n"
            f"Subject: {subject}\n\n"
            f"Message:\n{message}\n"
        )

        smtp_host = self.settings.SMTP_HOST.strip().removeprefix("https://").removeprefix("http://").rstrip("/")
        smtp_password = self.settings.SMTP_PASSWORD.replace(" ", "").strip()

        with smtplib.SMTP(smtp_host, self.settings.SMTP_PORT, timeout=15) as server:
            if self.settings.SMTP_USE_TLS:
                server.starttls()
            server.login(self.settings.SMTP_USERNAME.strip(), smtp_password)
            server.send_message(email)

    async def send_contact_notification(
        self,
        *,
        sender_name: str,
        sender_email: str,
        subject: str,
        message: str,
    ) -> bool:
        """Attempt SMTP delivery without blocking the async event loop."""
        if not self.is_configured:
            logger.info(
                "SMTP not configured; contact message saved to database only."
            )
            return False

        try:
            await asyncio.to_thread(
                self._send_sync,
                sender_name=sender_name,
                sender_email=sender_email,
                subject=subject,
                message=message,
            )
            logger.info(
                "Contact notification email sent to %s",
                self.settings.CONTACT_RECIPIENT_EMAIL,
            )
            return True
        except Exception as exc:
            logger.warning("Failed to send contact email notification: %s", exc)
            return False
