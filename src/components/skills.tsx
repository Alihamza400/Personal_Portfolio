"use client";
import React from "react";
import { BackgroundBeams } from "./ui/background-beams";
import { CardBody, CardContainer, CardItem } from "./ui/3d-card";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";
import { Button as MovingBorderButton } from "./ui/moving-border";

const categories = [
  {
    title: "Agentic AI Architect",
    description: "Designing autonomous intelligence layers using state-of-the-art LLMs and agent frameworks. Specializing in tool-calling, multi-agent orchestration, and cognitive architectures.",
    skills: ["OpenAI Agents SDK", "MCP Server", "Claude Code", "OpenClaw", "Opencode", "Python", "RAG Systems", "Prompt Engineering"],
    icon: "🤖",
    color: "from-cyan-500 via-blue-500 to-indigo-600",
    glow: "shadow-blue-500/20",
  },
  {
    title: "Blockchain Engineer",
    description: "Building the backbone of decentralized finance. Expert in gas-optimized smart contracts, cross-chain protocols, and deep Ethereum architecture (Merkle Patricia Tries).",
    skills: ["Solidity", "Web3.js / Ethers.js", "Hardhat", "Remix IDE", "DApps", "Defi Protocols", "Smart Contract Audit", "EVM Internals", "Layer 2s"],
    icon: "⛓️",
    color: "from-purple-600 via-fuchsia-500 to-pink-500",
    glow: "shadow-purple-500/20",
  },
  {
    title: "Systems Architect",
    description: "Developing robust, high-concurrency backend infrastructures and scalable cloud-native applications that bridge AI and Blockchain into production-ready SaaS.",
    skills: ["FastAPI / Python", "Node.js", "PostgreSQL", "MongoDB", "Docker / K8s", "Redis", "Next.js 15+"],
    icon: "🏗️",
    color: "from-orange-500 via-amber-500 to-yellow-400",
    glow: "shadow-amber-500/20",
  },
];

const quotes = [
  { quote: "Engineering autonomous agents that don't just respond, but reason and act.", name: "AI Philosophy", title: "Agentic Systems" },
  { quote: "Immutable code is the ultimate law. Security and optimization are non-negotiable.", name: "Blockchain Ethics", title: "Smart Contracts" },
  { quote: "Bridging the gap between intelligent reasoning and decentralized execution.", name: "Vision", title: "Web3 + AI" },
  { quote: "High-concurrency systems built for the scale of tomorrow.", name: "Scalability", title: "Infrastructure" },
];

export default function Skills() {
  return (
    <section className="relative w-full py-32 overflow-hidden bg-slate-950 flex flex-col items-center">
      <BackgroundBeams className="absolute inset-0" />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        <div className="text-center mb-24 space-y-4">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-amber-600 drop-shadow-lg">
            TECHNOLOGY STACK
          </h2>
          <div className="h-1.5 w-40 bg-amber-500 mx-auto rounded-full" />
          <p className="mt-8 text-neutral-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Pioneering the intersection of <span className="text-blue-400 font-semibold">Agentic AI</span> and <span className="text-purple-400 font-semibold">Blockchain Infrastructure</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
          {categories.map((cat, index) => (
            <CardContainer key={index} className="inter-var">
              <CardBody className={`bg-neutral-900/50 backdrop-blur-xl relative group/card border-white/10 w-full h-[550px] rounded-3xl p-8 border hover:border-white/20 transition-all duration-500 shadow-2xl ${cat.glow}`}>
                <CardItem translateZ="100" className="text-4xl mb-4">
                  {cat.icon}
                </CardItem>
                <CardItem translateZ="50" className="text-3xl font-bold text-amber-600 mb-4">
                  {cat.title}
                </CardItem>
                <CardItem as="p" translateZ="60" className="text-neutral-400 text-sm leading-relaxed mb-8">
                  {cat.description}
                </CardItem>

                <div className="space-y-3 mt-auto">
                  <CardItem translateZ="40" className="text-xs font-bold uppercase tracking-widest text-amber-500/80 mb-4">
                    Core Technologies
                  </CardItem>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill, sIndex) => (
                      <CardItem
                        key={sIndex}
                        translateZ={30 + sIndex * 2}
                        className="px-4 py-1.5 rounded-lg bg-white/5 text-neutral-300 text-xs font-semibold border border-white/5 hover:bg-white/10 transition-colors"
                      >
                        {skill}
                      </CardItem>
                    ))}
                  </div>
                </div>

                <CardItem translateZ="100" className="absolute bottom-0 left-0 w-full h-1.5 overflow-hidden rounded-b-3xl">
                  <div className={`h-full w-full bg-gradient-to-r ${cat.color} opacity-50`} />
                </CardItem>
              </CardBody>
            </CardContainer>
          ))}
        </div>

        <div className="flex justify-center mb-12">
          <MovingBorderButton
            borderRadius="1.75rem"
            className="bg-zinc-950 text-white border-white/10 text-xl font-bold py-3 px-8"
            containerClassName="h-auto w-auto"
            borderClassName="bg-[radial-gradient(#f59e0b_40%,transparent_60%)]"
          >
            <span className="flex items-center space-x-2">
              <span>Explore Skills</span>
              <svg
                fill="none"
                height="24"
                viewBox="0 0 24 24"
                width="24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10.75 8.75L14.25 12L10.75 15.25"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
              </svg>
            </span>
          </MovingBorderButton>
        </div>

        <div className="mt-20 relative">
          <InfiniteMovingCards
            items={quotes}
            direction="left"
            speed="normal"
            className="py-10"
          />
        </div>

        </div>
    </section>
  );
}