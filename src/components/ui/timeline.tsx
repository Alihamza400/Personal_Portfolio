"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 20%", "end 80%"],
  });

  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="w-full bg-slate-950 font-sans relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-950" />
      <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 lg:px-10 relative z-10">
        <div className="mb-20 text-center">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-amber-600 mb-4">
            Professional Journey
          </h2>
          <div className="h-1 w-32 bg-gradient-to-r from-amber-500 via-blue-500 to-purple-500 mx-auto rounded-full" />
          <p className="mt-6 text-neutral-400 text-lg max-w-2xl mx-auto">
            A comprehensive timeline showcasing expertise in AI, Blockchain, and Systems Architecture
          </p>
        </div>

        <div ref={containerRef} className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-white/5 hidden md:block" />
          <motion.div
            className="absolute left-4 top-0 w-0.5 bg-gradient-to-b from-amber-500 via-blue-500 to-purple-500 hidden md:block origin-top"
            style={{ height }}
          />

          {data.map((item, index) => {
            const itemRef = useRef<HTMLDivElement>(null);
            const isInView = useInView(itemRef, { once: true, margin: "-100px" });

            return (
            <motion.div
              key={index}
              ref={itemRef}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
              className="group relative pl-0 md:pl-16 pb-20 last:pb-0"
            >
              <div className="absolute left-2.5 top-2 w-3 h-3 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 shadow-[0_0_20px_rgba(251,146,60,0.6)] hidden md:group-first:block md:group-last:block md:block" />
              <div className="absolute left-0.5 top-2 w-1 h-1 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.4)] hidden md:block" />

              <div className="grid gap-6 md:grid-cols-[200px_minmax(0,1fr)] md:gap-16">
                <div className="md:sticky md:top-32 self-start">
                  <div className="relative inline-flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-white text-xs font-black shadow-lg shadow-amber-500/30 md:hidden">
                      {index + 1}
                    </div>
                    <span className="inline-flex rounded-full border border-amber-500/30 bg-gradient-to-br from-amber-500/10 to-amber-600/5 px-6 py-2 text-sm font-bold uppercase tracking-[0.35em] text-amber-600 shadow-lg shadow-amber-500/10 backdrop-blur-sm transition-all duration-300 group-hover:shadow-amber-500/20 group-hover:border-amber-400/50">
                      {item.title}
                    </span>
                    <div className="absolute -inset-1 rounded-full bg-amber-500/20 blur-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </div>
                </div>

                <div className="w-full">
                  <div className="mx-auto max-w-4xl">{item.content}</div>
                </div>
              </div>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
