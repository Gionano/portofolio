"""
Pydantic V2 schemas for all request/response models.
Matches the frontend TypeScript interfaces for seamless integration.
"""

from __future__ import annotations

from typing import List, Literal, Optional

from pydantic import BaseModel, Field


# ─── Chat ──────────────────────────────────────────────────────────


class ChatRequest(BaseModel):
    """Incoming chat prompt from the frontend AI Prompter."""

    prompt: str = Field(
        ...,
        min_length=1,
        max_length=1000,
        description="The user's query to send to the AI model.",
        examples=["Tell me about your projects"],
    )
    context: Optional[str] = Field(
        default=None,
        max_length=2000,
        description="Optional conversation context for the AI.",
    )


class ChatResponse(BaseModel):
    """Non-streaming response (fallback mode)."""

    answer: str = Field(..., description="The AI-generated response text.")
    sources: Optional[List[str]] = Field(
        default=None, description="Optional reference sources."
    )


# ─── Projects ─────────────────────────────────────────────────────


class ProjectMetrics(BaseModel):
    """Simulated performance metrics for a deployed project."""

    uptime: str = Field(..., examples=["99.97%"])
    requests: str = Field(..., examples=["2.4M/day"])
    latency: str = Field(..., examples=["47ms"])
    cpu: Optional[str] = Field(default=None, examples=["34%"])
    memory: Optional[str] = Field(default=None, examples=["2.1GB"])


class Project(BaseModel):
    """A single portfolio project with dashboard-style metadata."""

    id: str
    title: str
    description: str
    status: Literal["online", "offline", "archived"]
    tech_stack: List[str] = Field(alias="techStack", serialization_alias="techStack")
    terminal_logs: List[str] = Field(
        alias="terminalLogs", serialization_alias="terminalLogs"
    )
    metrics: Optional[ProjectMetrics] = None
    repo_url: Optional[str] = Field(
        default=None, alias="repoUrl", serialization_alias="repoUrl"
    )
    live_url: Optional[str] = Field(
        default=None, alias="liveUrl", serialization_alias="liveUrl"
    )

    model_config = {"populate_by_name": True}


class ProjectListResponse(BaseModel):
    """Wrapper for the projects endpoint response."""

    projects: List[Project]
    total: int
    online_count: int = Field(serialization_alias="onlineCount")

    model_config = {"populate_by_name": True}


# ─── Health ────────────────────────────────────────────────────────


class HealthResponse(BaseModel):
    """Health check response."""

    status: str = "healthy"
    version: str
    ollama_reachable: bool
