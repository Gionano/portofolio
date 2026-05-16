"""
Pydantic V2 settings for environment-driven configuration.
Loads from .env file and exposes typed config fields.
"""

from __future__ import annotations

from typing import List

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application configuration sourced from environment variables."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    # ── Application ────────────────────────────────────────────────
    APP_TITLE: str = "Portfolio API"
    APP_VERSION: str = "1.0.0"
    APP_DESCRIPTION: str = (
        "Backend microservice for the Unified Workspace portfolio. "
        "Serves project dashboard data and proxies AI chat via Ollama."
    )
    DEBUG: bool = False

    # ── Ollama ─────────────────────────────────────────────────────
    OLLAMA_URL: str = "http://localhost:11434"
    OLLAMA_MODEL: str = "llama3.2:1b"
    OLLAMA_TIMEOUT: float = 120.0  # seconds – generous for first-token latency

    # ── CORS ───────────────────────────────────────────────────────
    CORS_ORIGINS: List[str] = [
        "*",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://192.168.100.124:3000"
    ]

    # ── Server ─────────────────────────────────────────────────────
    HOST: str = "0.0.0.0"
    PORT: int = 8001

    # ── System Prompt ──────────────────────────────────────────────
    SYSTEM_PROMPT: str = (
        "You are a helpful AI assistant for a developer's portfolio website. "
        "You can answer questions about the developer's projects, skills, "
        "experience, and background. Be concise, professional, and friendly. "
        "Format responses in plain text with arrows (→) for lists. "
        "Keep answers under 200 words unless the user asks for detail."
    )

    @property
    def ollama_generate_url(self) -> str:
        """Full URL for the Ollama /api/generate endpoint."""
        return f"{self.OLLAMA_URL}/api/generate"


# Singleton instance used throughout the application
settings = Settings()
