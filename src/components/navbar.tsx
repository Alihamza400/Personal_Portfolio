"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import { Menu, MenuItem, ProductItem, HoveredLink } from "./ui/navbar-menu";
import { resumeData } from "@/data/resume";

export default function Navbar() {
  const [active, setActive] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const { scrollYProgress } = useScroll();

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    const direction = current - scrollYProgress.getPrevious()!;
    if (current < 0.02) { setVisible(true); return; }
    setVisible(direction < 0);
  });

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed top-4 inset-x-0 z-[5000] flex justify-center px-4"
        >
          <div className="w-full max-w-5xl">
            <Menu setActive={setActive}>
              <a href="#" className="flex items-center gap-2.5 mr-4 pr-4 border-r border-white/[0.06]">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center">
                  <span className="text-[10px] font-black text-white">A</span>
                </div>
                <span className="hidden sm:block text-sm font-semibold text-white/80 tracking-tight">Portfolio</span>
              </a>

              <div className="hidden md:flex items-center gap-1">
                <a
                  href="#hero"
                  className="px-3.5 py-1.5 text-sm font-medium text-neutral-400 hover:text-white transition-colors duration-200 rounded-lg hover:bg-white/[0.04]"
                >
                  Home
                </a>

                <MenuItem setActive={setActive} active={active} item="Skills">
                  <div className="flex flex-col space-y-3 p-3 w-52">
                    <HoveredLink href="#skills">Blockchain Development</HoveredLink>
                    <HoveredLink href="#skills">Agentic AI</HoveredLink>
                    <HoveredLink href="#skills">Full-Stack Engineering</HoveredLink>
                    <HoveredLink href="#skills">Cloud Architecture</HoveredLink>
                    <HoveredLink href="#skills">Smart Contract Audit</HoveredLink>
                  </div>
                </MenuItem>

                <MenuItem setActive={setActive} active={active} item="Projects">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 w-[540px]">
                    <ProductItem
                      title="Agentic Dex"
                      href="#projects"
                      src="https://assets.aceternity.com/demos/algochurn.webp"
                      description="AI-powered DEX with autonomous arbitrage agents on Ethereum."
                    />
                    <ProductItem
                      title="AI Digital Employee"
                      href="#projects"
                      src="https://assets.aceternity.com/demos/tailwindmasterkit.webp"
                      description="Autonomous AI agent framework for full-time digital workers."
                    />
                    <ProductItem
                      title="AI Calling System"
                      href="#projects"
                      src="https://assets.aceternity.com/demos/Screenshot+2024-02-21+at+11.51.31%E2%80%AFPM.png"
                      description="Production-grade AI SaaS for intelligent outbound calling."
                    />
                    <ProductItem
                      title="Agentic Learning"
                      href="#projects"
                      src="https://assets.aceternity.com/demos/Screenshot+2024-02-21+at+11.47.07%E2%80%AFPM.png"
                      description="Intelligent learning assistant with automated content generation."
                    />
                  </div>
                </MenuItem>

                <MenuItem setActive={setActive} active={active} item="Journey">
                  <div className="flex flex-col space-y-3 p-3 w-52">
                    <HoveredLink href="#journey">Professional Experience</HoveredLink>
                    <HoveredLink href="#journey">Education</HoveredLink>
                    <HoveredLink href="#journey">Certifications</HoveredLink>
                    <HoveredLink href="#journey">Timeline</HoveredLink>
                  </div>
                </MenuItem>
              </div>

              <div className="flex-1" />

              <div className="flex items-center gap-3">
                <MenuItem setActive={setActive} active={active} item="Resume">
                  <div className="flex flex-col p-2 w-48">
                    <a
                      href="/Ali%20Hamza.pdf"
                      target="_blank"
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-white/[0.04] transition-colors duration-200"
                    >
                      <svg className="w-4 h-4 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-white/80">Open</span>
                        <span className="text-[10px] text-neutral-500">View in browser</span>
                      </div>
                    </a>
                    <a
                      href="/Ali%20Hamza.pdf"
                      download
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-white/[0.04] transition-colors duration-200"
                    >
                      <svg className="w-4 h-4 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-white/80">Download</span>
                        <span className="text-[10px] text-neutral-500">Save as PDF</span>
                      </div>
                    </a>
                  </div>
                </MenuItem>
                <div className="hidden md:flex items-center gap-2 pl-2 border-l border-white/[0.06]">
                  <a href={resumeData.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-7 h-7 rounded-lg text-neutral-500 hover:text-white hover:bg-white/[0.04] transition-all duration-200" aria-label="GitHub">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                  </a>
                  <a href={resumeData.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-7 h-7 rounded-lg text-neutral-500 hover:text-white hover:bg-white/[0.04] transition-all duration-200" aria-label="LinkedIn">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  </a>
                </div>
                <a
                  href={`mailto:${resumeData.email}`}
                  className="hidden md:inline-flex items-center gap-1.5 rounded-lg border border-amber-500/20 bg-amber-500/[0.06] px-4 py-1.5 text-xs font-medium text-amber-400 hover:bg-amber-500/[0.1] hover:border-amber-500/30 transition-all duration-300"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                  Hire Me
                </a>
              </div>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden ml-3 w-8 h-8 rounded-lg border border-white/[0.06] flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
                aria-label="Menu"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </Menu>

            <AnimatePresence>
              {mobileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="md:hidden mt-2 rounded-2xl border border-white/[0.06] bg-black/90 backdrop-blur-xl p-4 shadow-2xl"
                >
                  <div className="flex flex-col gap-1">
                    <a href="#hero" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-lg text-sm text-neutral-400 hover:text-white hover:bg-white/[0.04] transition-all duration-200">Home</a>
                    <div className="mt-1 pt-2 border-t border-white/[0.06]">
                      <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">Skills</p>
                      <a href="#skills" onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 rounded-lg text-sm text-neutral-400 hover:text-white hover:bg-white/[0.04] transition-all duration-200">Blockchain Development</a>
                      <a href="#skills" onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 rounded-lg text-sm text-neutral-400 hover:text-white hover:bg-white/[0.04] transition-all duration-200">Agentic AI</a>
                      <a href="#skills" onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 rounded-lg text-sm text-neutral-400 hover:text-white hover:bg-white/[0.04] transition-all duration-200">Full-Stack Engineering</a>
                      <a href="#skills" onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 rounded-lg text-sm text-neutral-400 hover:text-white hover:bg-white/[0.04] transition-all duration-200">Cloud Architecture</a>
                    </div>
                    <div className="mt-1 pt-2 border-t border-white/[0.06]">
                      <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">Projects</p>
                      <a href="#projects" onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 rounded-lg text-sm text-neutral-400 hover:text-white hover:bg-white/[0.04] transition-all duration-200">Agentic Dex</a>
                      <a href="#projects" onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 rounded-lg text-sm text-neutral-400 hover:text-white hover:bg-white/[0.04] transition-all duration-200">AI Digital Employee</a>
                      <a href="#projects" onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 rounded-lg text-sm text-neutral-400 hover:text-white hover:bg-white/[0.04] transition-all duration-200">AI Calling System</a>
                      <a href="#projects" onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 rounded-lg text-sm text-neutral-400 hover:text-white hover:bg-white/[0.04] transition-all duration-200">Agentic Learning</a>
                    </div>
                    <div className="mt-1 pt-2 border-t border-white/[0.06]">
                      <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">Journey</p>
                      <a href="#journey" onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 rounded-lg text-sm text-neutral-400 hover:text-white hover:bg-white/[0.04] transition-all duration-200">Professional Experience</a>
                      <a href="#journey" onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 rounded-lg text-sm text-neutral-400 hover:text-white hover:bg-white/[0.04] transition-all duration-200">Education</a>
                      <a href="#journey" onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 rounded-lg text-sm text-neutral-400 hover:text-white hover:bg-white/[0.04] transition-all duration-200">Certifications</a>
                      <a href="#journey" onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 rounded-lg text-sm text-neutral-400 hover:text-white hover:bg-white/[0.04] transition-all duration-200">Timeline</a>
                    </div>
                    <div className="mt-1 pt-2 border-t border-white/[0.06]">
                      <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">Resume</p>
                      <a href="/Ali%20Hamza.pdf" target="_blank" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-neutral-400 hover:text-white hover:bg-white/[0.04] transition-all duration-200">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                        Open Resume
                      </a>
                      <a href="/Ali%20Hamza.pdf" download onClick={() => setMobileOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-neutral-400 hover:text-white hover:bg-white/[0.04] transition-all duration-200">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                        Download Resume
                      </a>
                    </div>
                    <a href={`mailto:${resumeData.email}`} onClick={() => setMobileOpen(false)} className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-amber-500/20 bg-amber-500/[0.06] px-4 py-2.5 text-sm font-medium text-amber-400">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                      Hire Me
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </AnimatePresence>
    </>
  );
}
