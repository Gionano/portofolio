"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon, Monitor } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const themes = [
  { value: "light", icon: Sun, label: "Light" },
  { value: "dark", icon: Moon, label: "Dark" },
  { value: "system", icon: Monitor, label: "System" },
] as const;

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="h-9 w-24 rounded-full bg-slate-200 dark:bg-slate-800 animate-pulse" />;
  }

  return (
    <div className="flex items-center gap-0.5 rounded-full border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800/50">
      {themes.map(({ value, icon: Icon, label }) => (
        <button
          key={value}
          onClick={() => setTheme(value)}
          className={cn(
            "relative flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100",
            theme === value && "text-slate-900 dark:text-white"
          )}
          aria-label={`Switch to ${label} mode`}
        >
          <AnimatePresence mode="wait">
            {theme === value && (
              <motion.div
                layoutId="theme-toggle-bg"
                className="absolute inset-0 rounded-full bg-white shadow-sm dark:bg-slate-700"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </AnimatePresence>
          <Icon className="relative z-10 h-3.5 w-3.5" />
        </button>
      ))}
    </div>
  );
}
