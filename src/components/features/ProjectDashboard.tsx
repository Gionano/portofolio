"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Clock,
  Gauge,
  ExternalLink,
  Code2,
  Terminal as TerminalIcon,
  Server,
  Archive,
  Wifi,
  WifiOff,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { projects } from "@/lib/data";
import { TerminalModal } from "./TerminalModal";
import type { ProjectMetadata, ProjectStatus } from "@/lib/types";

// ─── Status indicator with ping animation ────────────────────────────
function StatusIndicator({ status }: { status: ProjectStatus }) {
  const config = {
    online: {
      color: "bg-emerald-500",
      ping: "bg-emerald-400",
      label: "Online",
      icon: Wifi,
    },
    offline: {
      color: "bg-red-500",
      ping: "bg-red-400",
      label: "Offline",
      icon: WifiOff,
    },
    archived: {
      color: "bg-slate-400",
      ping: "bg-slate-300",
      label: "Archived",
      icon: Archive,
    },
  }[status];

  const Icon = config.icon;

  return (
    <div className="flex items-center gap-2">
      <span className="relative flex h-2.5 w-2.5">
        {status === "online" && (
          <span
            className={cn(
              "absolute inline-flex h-full w-full animate-ping rounded-full opacity-75",
              config.ping
            )}
          />
        )}
        <span
          className={cn(
            "relative inline-flex h-2.5 w-2.5 rounded-full",
            config.color
          )}
        />
      </span>
      <span
        className={cn(
          "flex items-center gap-1 text-xs font-medium",
          status === "online"
            ? "text-emerald-600 dark:text-emerald-400"
            : status === "offline"
              ? "text-red-600 dark:text-red-400"
              : "text-slate-500 dark:text-slate-400"
        )}
      >
        <Icon className="h-3 w-3" />
        {config.label}
      </span>
    </div>
  );
}

// ─── Metric pill ─────────────────────────────────────────────────────
function MetricPill({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  if (value === "—") return null;

  return (
    <div className="flex items-center gap-1.5 rounded-md bg-slate-100 px-2 py-1 text-xs dark:bg-slate-800/50">
      <Icon className="h-3 w-3 text-slate-500 dark:text-slate-400" />
      <span className="text-slate-500 dark:text-slate-400">{label}</span>
      <span className="font-semibold text-slate-700 dark:text-slate-200">
        {value}
      </span>
    </div>
  );
}

// ─── Project Card ────────────────────────────────────────────────────
function ProjectCard({
  project,
  index,
  onOpenTerminal,
}: {
  project: ProjectMetadata;
  index: number;
  onOpenTerminal: (project: ProjectMetadata) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -4 }}
      className="group"
    >
      <Card className="relative h-full overflow-hidden transition-shadow duration-300 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-slate-950/50 border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm">
        {/* Gradient accent line */}
        <div
          className={cn(
            "absolute top-0 left-0 right-0 h-0.5",
            project.status === "online"
              ? "bg-gradient-to-r from-emerald-500 to-cyan-500"
              : project.status === "offline"
                ? "bg-gradient-to-r from-red-500 to-orange-500"
                : "bg-gradient-to-r from-slate-400 to-slate-300"
          )}
        />

        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <CardTitle className="text-base font-semibold text-slate-900 dark:text-white">
              {project.title}
            </CardTitle>
            <StatusIndicator status={project.status} />
          </div>

          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 mt-1.5 line-clamp-2">
            {project.description}
          </p>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Tech stack badges */}
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="outline" className="text-[11px] font-normal">
                {tech}
              </Badge>
            ))}
          </div>

          {/* Metrics */}
          {project.metrics && (
            <div className="flex flex-wrap gap-1.5">
              <MetricPill
                icon={Clock}
                label="Uptime"
                value={project.metrics.uptime}
              />
              <MetricPill
                icon={Activity}
                label=""
                value={project.metrics.requests}
              />
              <MetricPill
                icon={Gauge}
                label=""
                value={project.metrics.latency}
              />
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-2 pt-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onOpenTerminal(project)}
              className="flex-1 gap-1.5 text-xs h-8 hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-900 transition-all"
            >
              <TerminalIcon className="h-3 w-3" />
              Terminal
            </Button>

            {project.repoUrl && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0"
                asChild
              >
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <Code2 className="h-3.5 w-3.5" />
                </a>
              </Button>
            )}

            {project.liveUrl && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0"
                asChild
              >
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} live`}
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ─── Dashboard ──────────────────────────────────────────────────────
export function ProjectDashboard() {
  const [selectedProject, setSelectedProject] = useState<ProjectMetadata | null>(null);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  const handleOpenTerminal = useCallback((project: ProjectMetadata) => {
    setSelectedProject(project);
    setIsTerminalOpen(true);
  }, []);

  const handleCloseTerminal = useCallback(() => {
    setIsTerminalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  }, []);

  const onlineCount = projects.filter((p) => p.status === "online").length;
  const totalCount = projects.length;

  return (
    <section id="projects" className="relative py-24 px-4">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-sm font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-400 mb-4">
            <Server className="h-3.5 w-3.5" />
            System Dashboard
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
            Project Infrastructure
          </h2>

          <p className="text-slate-600 dark:text-slate-400 max-w-lg mx-auto">
            Real-time status dashboard for all deployed services and projects.
          </p>

          {/* Status summary */}
          <div className="flex items-center justify-center gap-6 mt-6">
            <div className="flex items-center gap-2 text-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-slate-600 dark:text-slate-400">
                <span className="font-semibold text-slate-900 dark:text-white">
                  {onlineCount}
                </span>{" "}
                / {totalCount} Online
              </span>
            </div>

            <div className="h-4 w-px bg-slate-200 dark:bg-slate-700" />

            <div className="text-sm text-slate-600 dark:text-slate-400">
              <span className="font-semibold text-slate-900 dark:text-white">
                99.97%
              </span>{" "}
              Avg Uptime
            </div>
          </div>
        </motion.div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenTerminal={handleOpenTerminal}
            />
          ))}
        </div>
      </div>

      {/* Terminal Modal */}
      <TerminalModal
        project={selectedProject}
        isOpen={isTerminalOpen}
        onClose={handleCloseTerminal}
      />
    </section>
  );
}
