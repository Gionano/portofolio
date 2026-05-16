"use client";

import { Terminal } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-violet-600 to-indigo-600">
              <Terminal className="h-3 w-3 text-white" />
            </div>
            <span>
              © {new Date().getFullYear()} Gionano. All rights reserved.
            </span>
          </div>

          <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-500">
            <span>Built with</span>
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Next.js
            </span>
            <span>+</span>
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Tailwind
            </span>
            <span>+</span>
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Framer Motion
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
