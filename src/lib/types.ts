// ─── AI Prompter Types ───────────────────────────────────────────────
export interface AIPromptRequest {
  query: string;
  context?: string;
}

export interface AIPromptResponse {
  answer: string;
  sources?: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

// ─── Project / Dashboard Types ───────────────────────────────────────
export type ProjectStatus = "online" | "offline" | "archived";

export interface ProjectMetadata {
  id: string;
  title: string;
  description: string;
  status: ProjectStatus;
  techStack: string[];
  terminalLogs: string[];
  metrics?: ProjectMetrics;
  repoUrl?: string;
  liveUrl?: string;
}

export interface ProjectMetrics {
  uptime: string;
  requests: string;
  latency: string;
  cpu?: string;
  memory?: string;
}

// ─── Terminal Types ──────────────────────────────────────────────────
export interface TerminalLog {
  id: string;
  type: "command" | "output" | "error" | "info" | "success";
  content: string;
  timestamp?: string;
}

// ─── Navigation Types ───────────────────────────────────────────────
export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}
