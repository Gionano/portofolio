import type { AIPromptRequest, AIPromptResponse } from "./types";

// ─── Configuration ──────────────────────────────────────────────────
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

const ENDPOINTS = {
  chat: `${API_BASE_URL}/api/chat`,
  chatNonStream: `${API_BASE_URL}/api/chat?stream=false`,
  projects: `${API_BASE_URL}/api/projects`,
} as const;

// ─── Mock Responses ─────────────────────────────────────────────────
const MOCK_RESPONSES: Record<string, string> = {
  default:
    "I'm an AI assistant for this portfolio. I can tell you about projects, skills, and experience. Try asking about specific technologies or projects!",
  projects:
    "This portfolio features several full-stack projects built with modern technologies including Next.js, FastAPI, PostgreSQL, and Docker. Each project card on the dashboard shows real-time status indicators and deployment metrics. Click any card to explore its architecture in the terminal view.",
  skills:
    "Core competencies span across the full stack:\n\n→ Frontend: React, Next.js, TypeScript, Tailwind CSS, Framer Motion\n→ Backend: Python, FastAPI, Node.js, Express\n→ Infrastructure: Docker, Kubernetes, AWS, Terraform\n→ Data: PostgreSQL, Redis, MongoDB, GraphQL\n→ DevOps: CI/CD, GitHub Actions, Monitoring",
  experience:
    "5+ years building production-grade web applications and distributed systems. Experienced in leading cross-functional teams, architecting microservices, and implementing ML-powered features. Previously worked at scale-ups processing millions of requests daily.",
  contact:
    "Feel free to reach out!\n\n→ Email: giovano@gionano.my.id\n→ GitHub: github.com/Gionano\n→ LinkedIn: https://www.linkedin.com/in/varel-giovano-aditama-313106401/",
  about:
    "A passionate full-stack engineer who thrives at the intersection of design and engineering. I believe in building software that is not only functional but delightful to use. When I'm not coding, you'll find me contributing to open-source projects or writing technical articles.",
};

function getMockResponse(query: string): string {
  const q = query.toLowerCase();
  if (q.includes("project") || q.includes("work") || q.includes("build"))
    return MOCK_RESPONSES.projects;
  if (q.includes("skill") || q.includes("tech") || q.includes("stack"))
    return MOCK_RESPONSES.skills;
  if (
    q.includes("experience") ||
    q.includes("career") ||
    q.includes("background")
  )
    return MOCK_RESPONSES.experience;
  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("reach") ||
    q.includes("hire")
  )
    return MOCK_RESPONSES.contact;
  if (q.includes("about") || q.includes("who") || q.includes("yourself"))
    return MOCK_RESPONSES.about;
  return MOCK_RESPONSES.default;
}

// ─── Streaming API ──────────────────────────────────────────────────

/**
 * Streams AI response tokens from the FastAPI backend.
 * Each token is delivered via NDJSON (newline-delimited JSON).
 *
 * @param prompt  The user's query
 * @param context Optional conversation context
 * @param onToken Callback fired for each token received
 * @param onError Callback fired on error
 * @returns Promise that resolves when the stream completes
 */
export async function streamAIResponse(
  prompt: string,
  onToken: (token: string) => void,
  onError?: (error: string) => void,
  context?: string
): Promise<void> {
  const payload: AIPromptRequest = { query: prompt, context };

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 120_000);

    const res = await fetch(ENDPOINTS.chat, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: payload.query, context: payload.context }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      throw new Error(`API responded with status ${res.status}`);
    }

    const reader = res.body?.getReader();
    if (!reader) throw new Error("No response body");

    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";

      for (const line of lines) {
        if (!line.trim()) continue;
        try {
          const chunk = JSON.parse(line) as {
            token?: string;
            done?: boolean;
            error?: string;
          };
          if (chunk.error) {
            onError?.(chunk.error);
            return;
          }
          if (chunk.token) {
            onToken(chunk.token);
          }
          if (chunk.done) return;
        } catch {
          // Skip malformed lines
        }
      }
    }
  } catch {
    // Backend unreachable — caller should handle fallback
    throw new Error("Backend unavailable");
  }
}

// ─── Non-Streaming API (with mock fallback) ─────────────────────────

/**
 * Sends a prompt to the AI backend (non-streaming mode).
 * Falls back to mock responses when the backend is unavailable.
 */
export async function fetchAIResponse(
  prompt: string,
  context?: string
): Promise<AIPromptResponse> {
  const payload: AIPromptRequest = { query: prompt, context };

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10_000);

    const res = await fetch(ENDPOINTS.chatNonStream, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: payload.query, context: payload.context }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      throw new Error(`API responded with status ${res.status}`);
    }

    const data: AIPromptResponse = await res.json();
    return data;
  } catch {
    // Fallback to mock when backend is unavailable
    await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 1200));
    return { answer: getMockResponse(prompt) };
  }
}
