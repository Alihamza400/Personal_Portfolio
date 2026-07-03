"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BackgroundBeams } from "./ui/background-beams";
import { PinContainer } from "./ui/3d-pin";
import { Button as MovingBorderButton } from "./ui/moving-border";
import { resumeData } from "@/data/resume";

const projectIcons = ["⚡", "🛒", "📞"];
const projectColors = [
  { from: "from-purple-600 via-fuchsia-500 to-pink-500" },
  { from: "from-cyan-500 via-blue-500 to-indigo-600" },
  { from: "from-orange-500 via-amber-500 to-yellow-400" },
];

type ProjectDetail = {
  name: string;
  description: string;
  icon: string;
  color: typeof projectColors[number];
  tags: { label: string; category: string }[];
  stack: { category: string; items: string[] }[];
  github: string;
  demo?: string;
};

const projectsData: ProjectDetail[] = [
  {
    name: resumeData.projects[0].name,
    description: resumeData.projects[0].description,
    icon: projectIcons[0],
    color: projectColors[0],
    tags: [
      { label: "Solidity", category: "blockchain" },
      { label: "Hardhat", category: "blockchain" },
      { label: "React.js", category: "frontend" },
      { label: "OpenAI SDK", category: "ai" },
      { label: "Web3.js", category: "blockchain" },
      { label: "Ethers.js", category: "blockchain" },
      { label: "MCP Server", category: "ai" },
      { label: "Ganache", category: "blockchain" },
      { label: "Qdrant", category: "ai" },
      { label: "Vector Database", category: "ai" },
      { label: "MySQL", category: "backend" },
    ],
    stack: [
      { category: "Blockchain", items: ["Ethereum", "Solidity", "Hardhat", "Ganache", "Web3.js", "Ethers.js", "Merkle Patricia Trie"] },
      { category: "AI", items: ["OpenAI Agents SDK", "MCP Server", "Qdrant", "Vector Database"] },
      { category: "Backend", items: ["MySQL"] },
      { category: "Frontend", items: ["React.js", "Tailwind CSS"] },
    ],
    github: "https://github.com/alihamza400/",
    demo: "https://demo.com",
  },
  {
    name: resumeData.projects[1].name,
    description: resumeData.projects[1].description,
    icon: projectIcons[1],
    color: projectColors[1],
    tags: [
      { label: "Claude Code", category: "ai" },
      { label: "Obsidian", category: "tools" },
      { label: "Python", category: "backend" },
      { label: "MCP Server", category: "ai" },
      { label: "Playwright", category: "tools" },
      { label: "Docker", category: "devops" },
      { label: "Oracle Cloud", category: "devops" },
      { label: "Odoo", category: "backend" },
    ],
    stack: [
      { category: "Brain", items: ["Claude Code", "Ralph Wiggum Loop", "Stop Hook"] },
      { category: "Memory", items: ["Obsidian Vault", "Markdown", "Git Sync"] },
      { category: "Watchers", items: ["Python", "Playwright", "Gmail API"] },
      { category: "Actions", items: ["MCP Servers", "Email", "Browser", "Filesystem"] },
    ],
    github: "https://github.com/alihamza400/",
  },
  {
    name: resumeData.projects[2].name,
    description: resumeData.projects[2].description,
    icon: projectIcons[2],
    color: projectColors[2],
    tags: [
      { label: "FastAPI", category: "backend" },
      { label: "React.js", category: "frontend" },
      { label: "Vapi.ai", category: "ai" },
      { label: "GPT-4o", category: "ai" },
      { label: "PostgreSQL", category: "backend" },
      { label: "Docker", category: "devops" },
    ],
    stack: [
      { category: "Frontend", items: ["React.js", "Tailwind CSS"] },
      { category: "Backend", items: ["Python", "FastAPI", "PostgreSQL"] },
      { category: "AI/Voice", items: ["Vapi.ai", "GPT-4o"] },
      { category: "DevOps", items: ["Docker", "GitHub Actions"] },
    ],
    github: "https://github.com/alihamza400/",
  },
];

function CountUp({ value, isInView }: { value: number; isInView: boolean }) {
  const [count, setCount] = React.useState(0);
  React.useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1500;
    const step = Math.ceil(value / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) { start = value; clearInterval(timer); }
      setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);
  return <span className="text-xl md:text-2xl font-bold text-white/80 tabular-nums">{count}</span>;
}

const categoryColors: Record<string, string> = {
  blockchain: "border-purple-500/25 text-purple-300 bg-purple-500/[0.06] hover:border-purple-500/40 hover:text-purple-200 hover:bg-purple-500/[0.1]",
  ai: "border-cyan-500/25 text-cyan-300 bg-cyan-500/[0.06] hover:border-cyan-500/40 hover:text-cyan-200 hover:bg-cyan-500/[0.1]",
  frontend: "border-blue-500/25 text-blue-300 bg-blue-500/[0.06] hover:border-blue-500/40 hover:text-blue-200 hover:bg-blue-500/[0.1]",
  backend: "border-emerald-500/25 text-emerald-300 bg-emerald-500/[0.06] hover:border-emerald-500/40 hover:text-emerald-200 hover:bg-emerald-500/[0.1]",
  devops: "border-amber-500/25 text-amber-300 bg-amber-500/[0.06] hover:border-amber-500/40 hover:text-amber-200 hover:bg-amber-500/[0.1]",
  tools: "border-rose-500/25 text-rose-300 bg-rose-500/[0.06] hover:border-rose-500/40 hover:text-rose-200 hover:bg-rose-500/[0.1]",
};

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="relative w-full py-32 overflow-hidden bg-slate-950">
      <BackgroundBeams className="absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-transparent to-slate-950/80 z-[1]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-20 space-y-4"
        >
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-amber-600 drop-shadow-lg">
            FEATURED PROJECTS
          </h2>
          <div className="h-1.5 w-40 bg-amber-500 mx-auto rounded-full" />
          <p className="mt-8 text-neutral-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Real-world applications built at the intersection of{" "}
            <span className="text-purple-400 font-semibold">AI</span>,{" "}
            <span className="text-blue-400 font-semibold">Blockchain</span>, and{" "}
            <span className="text-amber-400 font-semibold">Cloud</span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16"
        >
          {[
            { value: 3, label: "Projects Built", suffix: "+" },
            { value: 20, label: "Technologies Used", suffix: "+" },
            { value: 4, label: "AI Models Integrated", suffix: "+" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-3 md:gap-4 px-5 md:px-7 py-3 md:py-4 rounded-xl border border-white/[0.04] bg-white/[0.02] backdrop-blur-sm"
            >
              <CountUp value={stat.value} isInView={isInView} />
              <div className="h-6 w-px bg-white/[0.06]" />
              <span className="text-[11px] md:text-xs font-medium text-neutral-400 uppercase tracking-[0.15em] whitespace-nowrap">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2 md:gap-4">
          {projectsData.map((project, index) => {
            const delay = index * 0.2;
            const c = project.color;

            return (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 60 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease: "easeOut", delay }}
                className="flex justify-center"
              >
                <PinContainer
                  title="View on GitHub"
                  href={project.github}
                  containerClassName="w-full max-w-[380px]"
                >
                  <div className="flex flex-col w-[320px] sm:w-[340px]">
                    <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/[0.04]">
                      <span className="text-2xl">{project.icon}</span>
                      <div>
                        <h3 className="text-base font-semibold text-white/80 tracking-tight">
                          {project.name}
                        </h3>
                        <p className="text-[11px] text-neutral-500 leading-relaxed mt-1 line-clamp-2">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.tags.slice(0, 6).map((tag) => (
                        <span
                          key={tag.label}
                          className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium transition-all duration-300 ${categoryColors[tag.category] || "border-white/[0.06] text-neutral-500"}`}
                        >
                          {tag.label}
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-x-4 gap-y-3 mb-4 pt-4 border-t border-white/[0.04]">
                      {project.stack.map((group) => (
                        <div key={group.category}>
                          <p className="text-[9px] font-medium uppercase tracking-[0.25em] text-neutral-500 mb-1.5">
                            {group.category}
                          </p>
                          <div className="space-y-1">
                            {group.items.slice(0, 3).map((item) => (
                              <div key={item} className="flex items-center gap-1.5">
                                <div className="w-0.5 h-0.5 rounded-full bg-neutral-500 flex-shrink-0" />
                                <span className="text-[11px] text-neutral-500 truncate">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2 pt-3 border-t border-white/[0.04]">
                      <MovingBorderButton
                        borderRadius="0.5rem"
                        className="bg-zinc-950 text-white border-white/10 text-[10px] font-semibold px-3.5 py-2"
                        containerClassName="h-auto w-auto"
                        borderClassName="bg-[radial-gradient(#f59e0b_40%,transparent_60%)]"
                      >
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                          <span>Source</span>
                        </a>
                      </MovingBorderButton>
                      {project.demo && (
                        <MovingBorderButton
                          borderRadius="0.5rem"
                          className="bg-zinc-950 text-white border-white/10 text-[10px] font-semibold px-3.5 py-2"
                          containerClassName="h-auto w-auto"
                          borderClassName="bg-[radial-gradient(#f59e0b_40%,transparent_60%)]"
                        >
                          <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                            <span>Demo</span>
                          </a>
                        </MovingBorderButton>
                      )}
                    </div>
                  </div>
                </PinContainer>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
