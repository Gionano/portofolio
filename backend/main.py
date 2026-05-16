"""
Portfolio API — Application entry point.

Initializes FastAPI, configures CORS for Cloudflare Tunnel / reverse proxy
deployment, and mounts all API routers.
"""
from __future__ import annotations

import logging

import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware

from api.routes.chat import router as chat_router
from api.routes.projects import router as projects_router
from core.config import settings
from models.schemas import HealthResponse
from services.ollama_service import ollama_service

# ─── Logging ──────────────────────────────────────────────────────
logging.basicConfig(
    level=logging.DEBUG if settings.DEBUG else logging.INFO,
    format="%(asctime)s │ %(levelname)-7s │ %(name)s │ %(message)s",
    datefmt="%H:%M:%S",
)
logger = logging.getLogger(__name__)

# ─── App ──────────────────────────────────────────────────────────
app = FastAPI(
    title=settings.APP_TITLE,
    version=settings.APP_VERSION,
    description=settings.APP_DESCRIPTION,
    docs_url="/docs",
    redoc_url="/redoc",
)

# ─── Middleware ───────────────────────────────────────────────────

# CORS — allow the Next.js frontend and any additional origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
    expose_headers=["X-Request-Id"],
)

# Trusted Host — prevents host-header attacks behind reverse proxies
# Wildcard allows Cloudflare Tunnel subdomains
app.add_middleware(
    TrustedHostMiddleware,
    allowed_hosts=["*"],
)

# ─── Routers ─────────────────────────────────────────────────────
app.include_router(chat_router)
app.include_router(projects_router)


# ─── Health ──────────────────────────────────────────────────────
@app.get("/health", response_model=HealthResponse, tags=["Health"])
async def health_check() -> HealthResponse:
    """Health check endpoint — verifies API and Ollama connectivity."""
    reachable = await ollama_service.is_reachable()
    return HealthResponse(
        status="healthy",
        version=settings.APP_VERSION,
        ollama_reachable=reachable,
    )


@app.get("/", tags=["Health"])
async def root() -> dict[str, str]:
    """Root endpoint — confirms the API is running."""
    return {
        "service": settings.APP_TITLE,
        "version": settings.APP_VERSION,
        "docs": "/docs",
    }


# ─── Entry point ─────────────────────────────────────────────────
if __name__ == "__main__":
    logger.info("Starting %s v%s", settings.APP_TITLE, settings.APP_VERSION)
    uvicorn.run(
        "main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=settings.DEBUG,
        proxy_headers=True,          # Trust X-Forwarded-* from CF Tunnel
        forwarded_allow_ips="*",     # Accept forwarded headers from any proxy
        log_level="debug" if settings.DEBUG else "info",
    )
