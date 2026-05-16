import { AIPrompter } from "@/components/features/AIPrompter";
import { ProjectDashboard } from "@/components/features/ProjectDashboard";
import { AboutSection } from "@/components/features/AboutSection";
import { ContactSection } from "@/components/features/ContactSection";

export default function HomePage() {
  return (
    <>
      {/* Hero — AI Prompter */}
      <AIPrompter />

      {/* Divider */}
      <div className="mx-auto max-w-7xl px-4">
        <div className="h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent dark:via-slate-700" />
      </div>

      {/* Projects — Server Dashboard */}
      <ProjectDashboard />

      {/* Divider */}
      <div className="mx-auto max-w-7xl px-4">
        <div className="h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent dark:via-slate-700" />
      </div>

      {/* About — Modern Academic */}
      <AboutSection />

      {/* Divider */}
      <div className="mx-auto max-w-7xl px-4">
        <div className="h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent dark:via-slate-700" />
      </div>

      {/* Contact */}
      <ContactSection />
    </>
  );
}
