"""
Asynchronous service layer for communication with a local Ollama instance.
Supports both streaming and non-streaming generation.
"""

from __future__ import annotations

import json
import logging
from typing import AsyncGenerator

import httpx

from core.config import settings

logger = logging.getLogger(__name__)


class OllamaService:
    """Async client wrapper for the Ollama HTTP API."""

    def __init__(self) -> None:
        self._timeout = httpx.Timeout(
            connect=10.0,
            read=settings.OLLAMA_TIMEOUT,
            write=10.0,
            pool=5.0,
        )

    # ── Streaming generation ──────────────────────────────────────

    async def generate_stream(
        self,
        prompt: str,
        context: str | None = None,
    ) -> AsyncGenerator[str, None]:
        """
        Stream tokens from Ollama's /api/generate endpoint.

        Yields individual response tokens as they arrive, enabling
        real-time typewriter rendering on the frontend.
        """
        system_msg = settings.SYSTEM_PROMPT
        if context:
            system_msg += f"\n\nAdditional context: {context}"

        payload = {
            "model": settings.OLLAMA_MODEL,
            "prompt": prompt,
            "system": system_msg,
            "stream": True,
            "options": {
                "temperature": 0.7,
                "top_p": 0.9,
                "num_predict": 512,
            },
        }

        async with httpx.AsyncClient(timeout=self._timeout) as client:
            async with client.stream(
                "POST",
                settings.ollama_generate_url,
                json=payload,
            ) as response:
                response.raise_for_status()

                async for line in response.aiter_lines():
                    if not line.strip():
                        continue

                    try:
                        chunk = json.loads(line)
                    except json.JSONDecodeError:
                        logger.warning("Skipping malformed Ollama chunk: %s", line)
                        continue

                    token: str = chunk.get("response", "")
                    if token:
                        yield token

                    # Ollama signals completion with "done": true
                    if chunk.get("done", False):
                        return

    # ── Non-streaming generation (fallback) ───────────────────────

    async def generate(
        self,
        prompt: str,
        context: str | None = None,
    ) -> str:
        """
        Single-shot generation. Returns the complete response text.
        Used as a fallback when streaming is not needed.
        """
        system_msg = settings.SYSTEM_PROMPT
        if context:
            system_msg += f"\n\nAdditional context: {context}"

        payload = {
            "model": settings.OLLAMA_MODEL,
            "prompt": prompt,
            "system": system_msg,
            "stream": False,
            "options": {
                "temperature": 0.7,
                "top_p": 0.9,
                "num_predict": 512,
            },
        }

        async with httpx.AsyncClient(timeout=self._timeout) as client:
            response = await client.post(
                settings.ollama_generate_url,
                json=payload,
            )
            response.raise_for_status()
            data = response.json()
            return data.get("response", "")

    # ── Health check ──────────────────────────────────────────────

    async def is_reachable(self) -> bool:
        """Ping the Ollama service to check availability."""
        try:
            async with httpx.AsyncClient(
                timeout=httpx.Timeout(5.0)
            ) as client:
                resp = await client.get(settings.OLLAMA_URL)
                return resp.status_code == 200
        except (httpx.ConnectError, httpx.TimeoutException):
            return False


# Singleton service instance
ollama_service = OllamaService()
