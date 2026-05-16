"""
Chat route — proxies AI requests to Ollama with streaming support.
"""
from __future__ import annotations
import json, logging
from typing import AsyncGenerator
import httpx
from fastapi import APIRouter, HTTPException, Query
from fastapi.responses import StreamingResponse
from models.schemas import ChatRequest, ChatResponse
from services.ollama_service import ollama_service

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api", tags=["Chat"])


async def _event_stream(prompt: str, context: str | None) -> AsyncGenerator[str, None]:
    """Wrap Ollama streaming into NDJSON for the frontend."""
    try:
        async for token in ollama_service.generate_stream(prompt, context):
            yield json.dumps({"token": token}) + "\n"
        yield json.dumps({"done": True}) + "\n"
    except httpx.ConnectError:
        logger.error("Cannot connect to Ollama")
        yield json.dumps({"error": "AI service is currently unavailable."}) + "\n"
    except httpx.TimeoutException:
        logger.error("Ollama request timed out")
        yield json.dumps({"error": "AI service timed out."}) + "\n"
    except httpx.HTTPStatusError as exc:
        logger.error("Ollama HTTP %d", exc.response.status_code)
        yield json.dumps({"error": f"AI service error (HTTP {exc.response.status_code})."}) + "\n"
    except Exception:
        logger.exception("Unexpected streaming error")
        yield json.dumps({"error": "An unexpected error occurred."}) + "\n"


@router.post("/chat", summary="Send a chat prompt to the AI", response_model=None)
async def chat(
    request: ChatRequest,
    stream: bool = Query(default=True, description="Stream tokens in real-time"),
):
    """Dual-mode chat: streaming NDJSON (default) or single JSON response."""
    if stream:
        return StreamingResponse(
            _event_stream(request.prompt, request.context),
            media_type="text/x-ndjson",
            headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
        )
    try:
        answer = await ollama_service.generate(request.prompt, request.context)
        return ChatResponse(answer=answer)
    except httpx.ConnectError:
        raise HTTPException(status_code=503, detail="AI service unavailable. Ensure Ollama is running.")
    except httpx.TimeoutException:
        raise HTTPException(status_code=504, detail="AI service timed out.")
    except httpx.HTTPStatusError as exc:
        raise HTTPException(status_code=502, detail=f"AI error (HTTP {exc.response.status_code}).")
    except Exception:
        logger.exception("Unexpected error in non-streaming chat")
        raise HTTPException(status_code=500, detail="Internal server error.")
