"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProjectMetadata } from "@/lib/types";

interface TerminalModalProps {
  project: ProjectMetadata | null;
  isOpen: boolean;
  onClose: () => void;
}

function TerminalLine({
  line,
  index,
}: {
  line: string;
  index: number;
}) {
  const isCommand = line.startsWith("$");
  const isComment = line.startsWith("#");
  const isSuccess = line.includes("✓") || line.includes("✔");
  const isError = line.includes("✗") || line.includes("⚠") || line.includes("error");
  const isInfo = line.startsWith("  →") || line.startsWith("→");
  const isEmpty = line.trim() === "";

  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.03, duration: 0.2 }}
      className={cn(
        "font-mono text-sm leading-relaxed",
        isEmpty && "h-4",
        isCommand && "text-cyan-400 font-semibold mt-2",
        isComment && "text-slate-500",
        isSuccess && "text-emerald-400",
        isError && "text-red-400",
        isInfo && "text-amber-400",
        !isCommand && !isComment && !isSuccess && !isError && !isInfo && !isEmpty && "text-green-400/90"
      )}
    >
      {line || "\u00A0"}
    </motion.div>
  );
}

export function TerminalModal({ project, isOpen, onClose }: TerminalModalProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [visibleLines, setVisibleLines] = useState(0);

  // Progressively reveal terminal lines
  useEffect(() => {
    if (!isOpen || !project) {
      setVisibleLines(0);
      return;
    }

    setVisibleLines(0);
    const total = project.terminalLogs.length;
    let current = 0;

    const interval = setInterval(() => {
      current += 3;
      if (current >= total) {
        setVisibleLines(total);
        clearInterval(interval);
      } else {
        setVisibleLines(current);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [isOpen, project]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [visibleLines]);

  // Close on escape
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && project && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-4 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 z-50 sm:w-full sm:max-w-3xl sm:max-h-[85vh] flex flex-col rounded-xl overflow-hidden shadow-2xl shadow-black/50 border border-slate-700/50"
          >
            {/* Terminal title bar */}
            <div className="flex items-center justify-between bg-slate-800 border-b border-slate-700 px-4 py-3 shrink-0">
              <div className="flex items-center gap-2">
                <button
                  onClick={onClose}
                  className="group flex h-3.5 w-3.5 items-center justify-center rounded-full bg-red-500 hover:bg-red-400 transition-colors"
                  aria-label="Close terminal"
                >
                  <X className="h-2 w-2 text-red-800 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
                <div className="h-3.5 w-3.5 rounded-full bg-amber-500" />
                <div className="h-3.5 w-3.5 rounded-full bg-emerald-500" />
              </div>

              <div className="absolute left-1/2 -translate-x-1/2 text-xs font-mono text-slate-400">
                {project.title.toLowerCase().replace(/\s+/g, "-")} — bash
              </div>

              <div className="text-xs font-mono text-slate-500">
                {visibleLines}/{project.terminalLogs.length}
              </div>
            </div>

            {/* Terminal body */}
            <div
              ref={scrollRef}
              className="flex-1 bg-slate-950 px-4 sm:px-6 py-4 overflow-y-auto min-h-0"
            >
              {/* System header */}
              <div className="mb-4 pb-3 border-b border-slate-800">
                <div className="font-mono text-xs text-slate-500 mb-1">
                  Last login: {new Date().toUTCString()}
                </div>
                <div className="font-mono text-xs text-slate-600">
                  user@workspace ~ / projects / {project.id}
                </div>
              </div>

              {/* Terminal lines */}
              <div className="space-y-0.5">
                {project.terminalLogs.slice(0, visibleLines).map((line, i) => (
                  <TerminalLine key={`${project.id}-line-${i}`} line={line} index={i} />
                ))}
              </div>

              {/* Blinking cursor */}
              {visibleLines >= project.terminalLogs.length && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="mt-4 flex items-center gap-1 font-mono text-sm text-cyan-400"
                >
                  <span>$</span>
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear", repeatType: "reverse" }}
                    className="inline-block h-4 w-2 bg-cyan-400"
                  />
                </motion.div>
              )}
            </div>

            {/* Terminal footer / status bar */}
            <div className="flex items-center justify-between bg-slate-800 border-t border-slate-700 px-4 py-2 shrink-0">
              <div className="flex items-center gap-3">
                <span className={cn(
                  "inline-flex items-center gap-1.5 text-xs font-mono",
                  project.status === "online" ? "text-emerald-400" :
                  project.status === "offline" ? "text-red-400" :
                  "text-slate-400"
                )}>
                  <span className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    project.status === "online" ? "bg-emerald-400" :
                    project.status === "offline" ? "bg-red-400" :
                    "bg-slate-400"
                  )} />
                  {project.status}
                </span>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono text-slate-500">
                {project.metrics?.uptime && (
                  <span>uptime: {project.metrics.uptime}</span>
                )}
                {project.metrics?.latency && project.metrics.latency !== "—" && (
                  <span>latency: {project.metrics.latency}</span>
                )}
                <span>UTF-8</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
