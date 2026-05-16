"""
Projects route — serves portfolio project data for the dashboard.
"""
from __future__ import annotations

from fastapi import APIRouter

from models.schemas import Project, ProjectListResponse, ProjectMetrics

router = APIRouter(prefix="/api", tags=["Projects"])

# ─── Mock project data (mirrors frontend src/lib/data.ts) ────────
_PROJECTS: list[Project] = [
    Project(
        id="sentinel-ai",
        title="Sentinel AI",
        description=(
            "Real-time anomaly detection platform using transformer models. "
            "Processes 50k+ events/sec with sub-100ms alert latency across "
            "distributed microservices."
        ),
        status="online",
        techStack=["Python", "FastAPI", "PyTorch", "Kafka", "Redis", "Docker"],
        metrics=ProjectMetrics(
            uptime="99.97%", requests="2.4M/day", latency="47ms",
            cpu="34%", memory="2.1GB",
        ),
        repoUrl="https://github.com/developer/sentinel-ai",
        liveUrl="https://sentinel.demo.dev",
        terminalLogs=[
            "$ cat README.md",
            "# Sentinel AI — Real-Time Anomaly Detection",
            "",
            "## Architecture",
            "┌─────────────┐   ┌──────────┐   ┌───────────┐",
            "│  Kafka Bus   │──▶│ Sentinel │──▶│ Alert Svc │",
            "│  (Ingest)    │   │  Engine  │   │ (Notify)  │",
            "└─────────────┘   └──────────┘   └───────────┘",
            "        │               │               │",
            "        ▼               ▼               ▼",
            "   ┌─────────┐   ┌──────────┐   ┌───────────┐",
            "   │  Redis   │   │ Postgres │   │  Grafana  │",
            "   │ (Cache)  │   │  (Store) │   │  (Dash)   │",
            "   └─────────┘   └──────────┘   └───────────┘",
            "",
            "$ docker compose ps",
            "NAME              STATUS     PORTS",
            "sentinel-api      Up 14d     0.0.0.0:8000->8000/tcp",
            "sentinel-worker   Up 14d     —",
            "sentinel-redis    Up 14d     6379/tcp",
            "sentinel-pg       Up 14d     5432/tcp",
            "sentinel-kafka    Up 14d     9092/tcp",
            "",
            "$ python -m sentinel.benchmark --events 10000",
            "Processing 10,000 events...",
            "  ✓ Throughput: 52,341 events/sec",
            "  ✓ P99 latency: 89ms",
            "  ✓ Anomalies detected: 23 (0.23%)",
            "  ✓ False positive rate: 0.02%",
            "Benchmark complete.",
        ],
    ),
    Project(
        id="nexus-cloud",
        title="Nexus Cloud",
        description=(
            "Multi-tenant infrastructure management dashboard with real-time "
            "resource monitoring, auto-scaling policies, and cost optimization."
        ),
        status="online",
        techStack=["Next.js", "TypeScript", "tRPC", "Prisma", "PostgreSQL", "AWS"],
        metrics=ProjectMetrics(
            uptime="99.99%", requests="890K/day", latency="32ms",
            cpu="22%", memory="1.4GB",
        ),
        repoUrl="https://github.com/developer/nexus-cloud",
        liveUrl="https://nexus.demo.dev",
        terminalLogs=[
            "$ cat infrastructure.md",
            "# Nexus Cloud — Infrastructure Dashboard",
            "",
            "## Stack Overview",
            "┌──────────────────────────────────────┐",
            "│          Next.js Frontend            │",
            "│   ┌────────────┬───────────────┐     │",
            "│   │  Dashboard │  Admin Panel  │     │",
            "│   └────────────┴───────────────┘     │",
            "└──────────────┬───────────────────────┘",
            "               │ tRPC",
            "┌──────────────▼───────────────────────┐",
            "│         API Layer (Node.js)          │",
            "└──────────────┬───────────────────────┘",
            "               │ Prisma ORM",
            "┌──────────────▼───────────────────────┐",
            "│         PostgreSQL + Redis           │",
            "└─────────────────────────────────────┘",
            "",
            "$ npm run db:status",
            "  ✓ Database connection: healthy",
            "  ✓ Active tenants: 147",
            "  ✓ Pending migrations: 0",
        ],
    ),
    Project(
        id="forge-cli",
        title="Forge CLI",
        description=(
            "A developer-first CLI toolkit for scaffolding, testing, and "
            "deploying full-stack applications with plugin architecture."
        ),
        status="archived",
        techStack=["Rust", "Clap", "Tokio", "WASM", "GitHub Actions"],
        metrics=ProjectMetrics(uptime="—", requests="12K downloads", latency="—"),
        repoUrl="https://github.com/developer/forge-cli",
        terminalLogs=[
            "$ forge --version",
            "forge-cli v2.4.1 (rust 1.75.0)",
            "",
            "$ forge init my-project --template fullstack",
            "  ◐ Fetching template 'fullstack'...",
            "  ✓ Template downloaded",
            "  ✓ Dependencies resolved",
            "  ✓ Project scaffolded at ./my-project",
            "",
            "$ forge deploy --env production",
            "  ✓ Build complete (2.3s)",
            "  ✓ Deployed successfully",
            "  → https://my-project.forge.sh",
        ],
    ),
    Project(
        id="pulse-analytics",
        title="Pulse Analytics",
        description=(
            "Privacy-first web analytics platform. Lightweight tracking "
            "script (<1KB), real-time dashboard, GDPR-compliant pipeline."
        ),
        status="online",
        techStack=["Go", "ClickHouse", "React", "D3.js", "Cloudflare Workers"],
        metrics=ProjectMetrics(
            uptime="99.95%", requests="5.1M/day", latency="12ms",
            cpu="18%", memory="820MB",
        ),
        repoUrl="https://github.com/developer/pulse-analytics",
        liveUrl="https://pulse.demo.dev",
        terminalLogs=[
            "$ cat system_overview.txt",
            "# Pulse Analytics — Privacy-First Web Analytics",
            "",
            "$ curl -s localhost:9000/health | jq .",
            '{  "status": "healthy",',
            '  "version": "3.2.0",',
            '  "events_today": 5142837 }',
            "",
            "$ pulse stats --last 7d",
            "  Total events:    35.8M",
            "  Unique visitors: 1.9M",
            "  Avg load time:   142ms",
            "  Bounce rate:     34.2%",
        ],
    ),
    Project(
        id="echo-stream",
        title="Echo Stream",
        description=(
            "WebSocket-based real-time collaboration engine supporting "
            "live cursors and document co-editing for 1000+ concurrent users."
        ),
        status="offline",
        techStack=["Node.js", "Socket.IO", "Y.js", "Redis", "React"],
        metrics=ProjectMetrics(uptime="—", requests="—", latency="—"),
        repoUrl="https://github.com/developer/echo-stream",
        terminalLogs=[
            "$ cat README.md",
            "# Echo Stream — Real-Time Collaboration Engine",
            "",
            "⚠  Status: Currently offline for v2 rewrite",
            "",
            "$ echo 'Rewrite in progress — ETA Q3 2026'",
            "Rewrite in progress — ETA Q3 2026",
        ],
    ),
    Project(
        id="vaultguard",
        title="VaultGuard",
        description=(
            "End-to-end encrypted secrets manager with team sharing, "
            "audit logging, and browser extension. Zero-knowledge architecture."
        ),
        status="online",
        techStack=["TypeScript", "Next.js", "Rust (WASM)", "SQLite", "Argon2"],
        metrics=ProjectMetrics(
            uptime="99.98%", requests="340K/day", latency="28ms",
            cpu="12%", memory="560MB",
        ),
        repoUrl="https://github.com/developer/vaultguard",
        liveUrl="https://vault.demo.dev",
        terminalLogs=[
            "$ vaultguard status",
            "VaultGuard v4.1.0",
            "  ✓ Encryption engine: operational (AES-256-GCM)",
            "  ✓ Key derivation: Argon2id",
            "  ✓ Active vaults: 2,341",
            "  ✓ Team members: 892",
            "",
            "$ vaultguard audit --last 24h",
            "  Total operations: 12,847",
            "  Secret reads:     8,231",
            "  Secret writes:    3,102",
            "  Admin actions:    1,514",
            "  Security alerts:  0",
        ],
    ),
]


@router.get(
    "/projects",
    response_model=ProjectListResponse,
    summary="Get all portfolio projects",
)
async def get_projects() -> ProjectListResponse:
    """Return the full list of portfolio projects with dashboard metadata."""
    online = sum(1 for p in _PROJECTS if p.status == "online")
    return ProjectListResponse(
        projects=_PROJECTS,
        total=len(_PROJECTS),
        online_count=online,
    )


@router.get(
    "/projects/{project_id}",
    response_model=Project,
    summary="Get a single project by ID",
)
async def get_project(project_id: str) -> Project:
    """Return a single project by its ID."""
    from fastapi import HTTPException

    for project in _PROJECTS:
        if project.id == project_id:
            return project
    raise HTTPException(status_code=404, detail=f"Project '{project_id}' not found.")
