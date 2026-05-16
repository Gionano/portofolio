"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Award,
  Calendar,
  MapPin,
  Code2,
  Layers,
  Database,
  Cloud,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const skills = [
  {
    category: "Frontend",
    icon: Code2,
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Backend",
    icon: Layers,
    items: ["Python", "FastAPI", "Node.js", "Go", "Rust", "C++"],
  },
  {
    category: "Data",
    icon: Database,
    items: ["PostgreSQL", "Redis", "ClickHouse", "MongoDB", "GraphQL"],
  },
  {
    category: "Infrastructure",
    icon: Cloud,
    items: ["Docker", "Kubernetes", "Terraform", "CI/CD"],
  },
];

const certifications = [
  {
    title: "Offensive Security Certified Professional",
    issuer: "Offensive Security",
    date: "2025",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "2025",
  },
  {
    title: "Ethical Hacker Certificate",
    issuer: "Cisco Networking Academy",
    date: "2025",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 px-4">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/50 to-transparent dark:via-slate-900/30" />
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-sm font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-400 mb-4">
            <GraduationCap className="h-3.5 w-3.5" />
            About Me
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
            Background & Expertise
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-lg mx-auto">
            A passionate engineer with expertise spanning the full stack.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Bio card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="h-full border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm">
              <CardContent className="p-6 sm:p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 shadow-lg shadow-violet-500/20 shrink-0">
                    <span className="text-lg font-bold text-white">D</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                      Full-Stack Engineer
                    </h3>
                    <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        Tangerang, Indonesia
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        2+ years
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  <p>
                    My name is Varel Giovano Aditama and I&apos;m a full-stack engineer who thrives at the intersection of design
                    and engineering. I specialize in building production-grade web
                    applications and distributed systems that handle millions of requests
                    daily.
                  </p>
                  <p>
                    My approach combines deep technical expertise with a strong eye for
                    user experience. I believe every line of code should serve the end
                    user, whether they&apos;re a customer or a fellow developer.
                  </p>
                  <p>
                    When I&apos;m not coding, you&apos;ll find me contributing to open-source
                    projects, writing technical articles, or exploring new technologies
                    at the frontier of web development.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Skills grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {skills.map((skill, i) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  key={skill.category}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                >
                  <Card className="h-full border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800">
                          <Icon className="h-3.5 w-3.5 text-slate-600 dark:text-slate-400" />
                        </div>
                        <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                          {skill.category}
                        </h4>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {skill.items.map((item) => (
                          <Badge
                            key={item}
                            variant="secondary"
                            className="text-[11px]"
                          >
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12"
        >
          <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white mb-4">
            <Award className="h-4 w-4 text-amber-500" />
            Certifications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <p className="text-sm font-medium text-slate-900 dark:text-white mb-1">
                      {cert.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {cert.issuer} · {cert.date}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
