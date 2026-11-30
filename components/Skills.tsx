'use client';

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Server, Wrench, Sparkles, Layers } from "lucide-react";
import { skills } from "@/data/portfolio";
import Reveal from "@/components/Reveal";

type TabKey = "all" | "frontend" | "backend" | "tools";

type SkillCategory = {
  id: Exclude<TabKey, "all">;
  tabLabel: string;
  title: string;
  subtitle: string;
  items: readonly string[];
  icon: React.ReactNode;
};

const categories: SkillCategory[] = [
  {
    id: "frontend",
    tabLabel: "Frontend",
    title: "Frontend Engineering",
    subtitle: "Responsive, accessible, and interactive user interfaces",
    items: skills.frontend,
    icon: <Code2 className="w-5 h-5 text-accent" />,
  },
  {
    id: "backend",
    tabLabel: "Backend",
    title: "Backend & Architecture",
    subtitle: "Scalable APIs, databases, and server-side logic",
    items: skills.backend,
    icon: <Server className="w-5 h-5 text-accent" />,
  },
  {
    id: "tools",
    tabLabel: "Tools & Cloud",
    title: "Tools, Cloud & Workflow",
    subtitle: "Version control, deployments, and dev environments",
    items: skills.tools,
    icon: <Wrench className="w-5 h-5 text-accent" />,
  },
];

const totalSkillsCount =
  skills.frontend.length + skills.backend.length + skills.tools.length;

export default function Skills() {
  const [activeTab, setActiveTab] = useState<TabKey>("all");

  const tabs: { key: TabKey; label: string; count: number; icon: React.ReactNode }[] = [
    {
      key: "all",
      label: "All",
      count: totalSkillsCount,
      icon: <Layers className="w-3.5 h-3.5" />,
    },
    ...categories.map((cat) => ({
      key: cat.id,
      label: cat.tabLabel,
      count: cat.items.length,
      icon: cat.icon,
    })),
  ];

  const visibleCategories =
    activeTab === "all"
      ? categories
      : categories.filter((cat) => cat.id === activeTab);

  return (
    <section
      id="skills"
      className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32"
    >
      {/* Section Header */}
      <Reveal className="mx-auto max-w-2xl text-center mb-12 sm:mb-14">
        <div className="inline-flex items-center gap-2 rounded-full border border-accent-border/60 bg-accent-light/50 px-3.5 py-1.5 text-xs font-medium text-accent mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Technical Stack</span>
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
          Skills &amp; Technologies
        </h2>
        <p className="mt-4 text-base sm:text-lg text-text-secondary leading-relaxed">
          A focused set of modern tools, frameworks, and libraries I use to
          build and ship full-stack web applications.
        </p>
      </Reveal>

      {/* Tabs Bar */}
      <div className="flex justify-center mb-12">
        <div
          role="tablist"
          aria-label="Skill categories"
          className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-border/80 bg-surface/80 p-1.5 backdrop-blur-sm shadow-sm"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.key)}
                className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeSkillTab"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-accent shadow-sm"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <span className={isActive ? "[&>*]:text-white" : ""}>
                    {tab.icon}
                  </span>
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-background/80 text-text-muted"
                    }`}
                  >
                    {tab.count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className={
            activeTab === "all"
              ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              : "mx-auto max-w-3xl"
          }
        >
          {visibleCategories.map((cat) => (
            <div
              key={cat.id}
              className="group relative flex flex-col justify-between rounded-2xl border border-border/80 bg-surface/80 backdrop-blur-sm p-6 sm:p-7 shadow-sm transition-all duration-300 hover:border-accent-border hover:shadow-md"
            >
              <div>
                {/* Card Header */}
                <div className="flex items-start gap-3.5 mb-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-border/60 bg-accent-light/70 transition-transform duration-300 group-hover:scale-105">
                    {cat.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary tracking-tight">
                      {cat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-text-secondary mt-0.5 leading-relaxed">
                      {cat.subtitle}
                    </p>
                  </div>
                </div>

                {/* Skill Pills */}
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -2 }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      className="inline-flex items-center gap-2 rounded-lg border border-border/70 bg-background/60 px-3 py-1.5 text-xs sm:text-sm font-medium text-text-secondary transition-colors duration-200 hover:border-accent-border hover:bg-accent-light/60 hover:text-text-primary cursor-default"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}