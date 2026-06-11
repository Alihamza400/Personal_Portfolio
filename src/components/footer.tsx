"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { resumeData } from "@/data/resume";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/alihamza400/",
    icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ali-hamza-545965281",
    icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
  },
  {
    label: "Email",
    href: `mailto:${resumeData.email}`,
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>,
  },
];

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer ref={ref} className="relative w-full bg-slate-950 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950 to-black/80" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0 }}
            className="md:col-span-5 space-y-5"
          >
            <div>
              <h3 className="text-lg font-bold text-white/90 tracking-tight">
                {resumeData.name}
              </h3>
              <div className="mt-2 h-0.5 w-10 bg-amber-500/60 rounded-full" />
            </div>
            <p className="text-sm text-neutral-500 leading-relaxed max-w-sm">
              {resumeData.title}. Specializing in autonomous AI agents, blockchain infrastructure, and intelligent SaaS platforms.
            </p>
            <div className="flex gap-2.5 pt-1">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative w-9 h-9 rounded-xl border border-white/[0.06] bg-white/[0.02] flex items-center justify-center text-neutral-500 transition-all duration-500 hover:border-amber-500/30 hover:bg-amber-500/[0.06] hover:text-amber-400 hover:shadow-[0_0_20px_rgba(251,146,60,0.15)]"
                  aria-label={link.label}
                >
                  <span className="relative z-10">{link.icon}</span>
                  <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-amber-500/0 via-amber-500/0 to-amber-500/0 transition-all duration-500 group-hover:from-amber-500/[0.03] group-hover:via-amber-500/[0.02] group-hover:to-amber-500/0" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="md:col-span-3 space-y-5"
          >
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-500">
              Navigate
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "#" },
                { label: "Skills", href: "#" },
                { label: "Projects", href: "#" },
                { label: "Journey", href: "#" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-amber-400 transition-colors duration-300"
                  >
                    <span className="w-0 h-px bg-amber-400/60 transition-all duration-300 group-hover:w-3" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="md:col-span-4 space-y-5"
          >
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-500">
              Get in touch
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${resumeData.email}`}
                  className="group inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-amber-400 transition-colors duration-300"
                >
                  <svg className="w-3.5 h-3.5 text-neutral-600 group-hover:text-amber-400/60 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                  {resumeData.email}
                </a>
              </li>
              <li className="group inline-flex items-center gap-2 text-sm text-neutral-500">
                <svg className="w-3.5 h-3.5 text-neutral-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                {resumeData.phone}
              </li>
              <li className="group inline-flex items-center gap-2 text-sm text-neutral-500">
                <svg className="w-3.5 h-3.5 text-neutral-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                {resumeData.location}
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 pt-6 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-[11px] text-neutral-600">
            &copy; {new Date().getFullYear()} {resumeData.name}. Built with Next.js, Tailwind CSS &amp; Framer Motion.
          </p>
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-[11px] text-neutral-500 hover:text-amber-400 transition-colors duration-300"
          >
            <span>Back to top</span>
            <span className="w-5 h-5 rounded-full border border-neutral-700 group-hover:border-amber-500/50 flex items-center justify-center transition-all duration-300 group-hover:-translate-y-0.5">
              <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"/></svg>
            </span>
          </button>
        </motion.div>
      </div>
    </footer>
  );
}
