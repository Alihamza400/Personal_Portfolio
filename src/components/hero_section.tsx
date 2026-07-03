"use client";
import React from "react";
import Image from "next/image";
import { SparklesCore } from "./ui/sparkles";
import { Spotlight } from "./ui/spotlight";
import { CometCard } from "./ui/comet-card";

export default function HeroSection() {
  return (
    <div id="hero" className="relative flex flex-col items-center justify-center h-screen overflow-hidden bg-slate-950">
      {/* Full‑screen particles */}
      <SparklesCore
        id="hero-sparkles"
        background="transparent"
        minSize={0.5}
        maxSize={1.5}
        particleDensity={120}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        particleColor="#ffdd57"
      />

      {/* Full‑screen spotlight */}
      <Spotlight className="absolute inset-0 pointer-events-none z-0" fill="white" />

<div className="relative z-10 w-full max-w-6xl mx-auto flex flex-row items-stretch justify-between px-8 gap-8 pt-20 min-h-[300px]">
  {/* Text block (left) */}
  <div className="flex-1 bg-black/50 backdrop-blur-lg rounded-xl p-8 mr-2 flex flex-col justify-between h-full overflow-y-auto transition-transform duration-300 hover:scale-105">

  <h1 className="whitespace-nowrap text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight text-amber-600 drop-shadow-lg">AI Agentic &amp; Blockchain Developer</h1>
  <p className="mt-4 text-base md:text-lg lg:text-xl text-gray-200">
    Results‑driven AI and Blockchain Engineer specializing in Agentic AI, Enterprise Automation, Blockchain Infrastructure, and Intelligent SaaS Development. Proven experience building autonomous AI agents, decentralized applications, voice AI platforms, RAG systems, MCP‑based architectures, and scalable cloud‑native solutions. Adept at integrating Large Language Models, vector databases, smart contracts, and modern web technologies to create secure, intelligent, and high‑performance business platforms. Passionate about developing next‑generation systems that combine artificial intelligence, automation, and decentralized technologies at enterprise scale.
  </p>
  </div>
  {/* Image card (right) */}
  <CometCard className="bg-card/80 backdrop-blur-sm rounded-xl shadow-lg p-4 w-80 flex-shrink-0 self-center transition-transform duration-300 hover:scale-105">
    <Image src="/hamza.png" alt="Hamza" width={300} height={300} className="rounded-full" />
  </CometCard>
</div>
    </div>
  );
}