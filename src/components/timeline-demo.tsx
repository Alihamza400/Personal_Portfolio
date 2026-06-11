import React from "react";
import { Timeline } from "@/components/ui/timeline";
import { resumeData } from "@/data/resume";

export default function TimelineDemo() {
  const data = [
    {
      title: "Experience",
      content: (
        <div className="group relative rounded-[2rem] border border-white/10 bg-neutral-900/95 p-12 shadow-[0_20px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl transition-all duration-700 hover:shadow-[0_30px_80px_rgba(251,146,60,0.3)] md:p-16">
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-amber-500/20 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          
          <div className="relative flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="space-y-4">
              <div className="relative inline-block">
                <p className="text-sm font-bold uppercase tracking-[0.45em] text-amber-400">
                  {resumeData.experience[0].company}
                </p>
                <div className="absolute -inset-2 bg-amber-500/30 blur-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
              <h3 className="text-4xl font-black tracking-tight text-white md:text-5xl lg:text-6xl">
                {resumeData.experience[0].role}
              </h3>
              <div className="flex items-center gap-4">
                <div className="h-1 w-16 bg-gradient-to-r from-amber-500 to-transparent rounded-full" />
                <p className="text-base font-medium uppercase tracking-[0.35em] text-neutral-400">
                  {resumeData.location}
                </p>
              </div>
            </div>

            <div className="relative">
              <span className="inline-flex w-fit rounded-full border-2 border-amber-400/30 bg-gradient-to-r from-amber-500/20 to-amber-600/20 px-6 py-3 text-xs font-black uppercase tracking-[0.45em] text-amber-300 shadow-[0_10px_40px_rgba(251,146,60,0.4)] backdrop-blur-md transition-all duration-500 group-hover:scale-105 group-hover:shadow-[0_15px_50px_rgba(251,146,60,0.6)]">
                {resumeData.experience[0].period}
              </span>
              <div className="absolute -inset-1 rounded-full bg-amber-500/40 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>
          </div>

          <div className="relative mt-12 space-y-8">
            <p className="text-xl leading-9 text-neutral-200 max-w-4xl">
              {resumeData.experience[0].description}
            </p>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
              {[
                "Architected and deployed secure, gas-optimized Solidity smart contracts on Ethereum mainnet and testnet.",
                "Built sophisticated React-based dApps with comprehensive Ethers.js and Web3.js integrations for seamless blockchain interactions.",
                "Implemented advanced Ethereum data-structure optimizations to enhance on-chain workflow efficiency and reliability.",
                "Developed cutting-edge healthcare and crypto payment solutions with enterprise-grade security and scalability.",
                "Established automated testing frameworks ensuring 99.9% contract deployment success rates.",
                "Integrated AI-powered analytics for real-time transaction monitoring and risk assessment.",
              ].map((item, index) => (
                <div
                  key={item}
                  className="group/item relative rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent p-8 transition-all duration-500 hover:border-amber-500/50 hover:from-amber-500/[0.08] hover:to-transparent hover:shadow-[0_15px_40px_rgba(251,146,60,0.3)]"
                >
                  <div className="absolute -inset-px rounded-3xl border border-amber-500/0 bg-gradient-to-r from-amber-500/0 to-amber-500/0 opacity-0 transition-opacity duration-500 group-hover/item:opacity-100" />
                  <div className="relative flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                      {index + 1}
                    </div>
                    <span className="text-lg leading-7 text-neutral-200 group-hover/item:text-white transition-colors duration-300">
                      {item}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Education",
      content: (
        <div className="group relative rounded-[2rem] border border-white/10 bg-neutral-900/95 p-12 shadow-[0_20px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl transition-all duration-700 hover:shadow-[0_30px_80px_rgba(59,130,246,0.3)] md:p-16">
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-blue-500/20 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          
          <div className="relative flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="space-y-4">
              <div className="relative inline-block">
                <p className="text-sm font-bold uppercase tracking-[0.45em] text-blue-400">
                  Academic Background
                </p>
                <div className="absolute -inset-2 bg-blue-500/30 blur-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
              <h3 className="text-4xl font-black tracking-tight text-white md:text-5xl lg:text-6xl">
                Computer Science Journey
              </h3>
              <div className="flex items-center gap-4">
                <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-transparent rounded-full" />
                <p className="text-base font-medium uppercase tracking-[0.35em] text-neutral-400">
                  Transforming Ideas into Code
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 space-y-8">
            {resumeData.education.map((item) => (
              <div
                key={`${item.institution}-${item.year}`}
                className="group/item relative rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent p-10 transition-all duration-500 hover:border-blue-500/50 hover:from-blue-500/[0.08] hover:to-transparent hover:shadow-[0_20px_50px_rgba(59,130,246,0.3)]"
              >
                <div className="absolute -inset-px rounded-3xl border border-blue-500/0 bg-gradient-to-r from-blue-500/0 to-blue-500/0 opacity-0 transition-opacity duration-500 group-hover/item:opacity-100" />
                <div className="relative flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                  <div className="space-y-3">
                    <h4 className="text-2xl font-bold text-white group-hover/item:text-blue-400 transition-colors duration-300">
                      {item.institution}
                    </h4>
                    <p className="text-base uppercase tracking-[0.35em] text-neutral-400 font-medium">
                      {item.degree}
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-500" />
                      <span className="text-sm text-neutral-500">Est. {item.year}</span>
                    </div>
                  </div>
                  <div className="relative">
                    <span className="inline-flex w-fit rounded-full border-2 border-blue-400/30 bg-gradient-to-r from-blue-500/20 to-blue-600/20 px-6 py-3 text-xs font-black uppercase tracking-[0.45em] text-blue-300 shadow-[0_10px_40px_rgba(59,130,246,0.4)] backdrop-blur-md transition-all duration-500 group-hover/item:scale-105 group-hover/item:shadow-[0_15px_50px_rgba(59,130,246,0.6)]">
                      {item.year}
                    </span>
                  </div>
                </div>
                <div className="mt-8 relative">
                  <p className="text-lg leading-8 text-neutral-300 group-hover/item:text-neutral-200 transition-colors duration-300">
                    {item.details}
                  </p>
                  <div className="absolute -bottom-2 left-0 w-32 h-0.5 bg-gradient-to-r from-blue-500 to-transparent rounded-full opacity-0 transition-opacity duration-500 group-hover/item:opacity-100" />
                </div>
              </div>
            ))}
          </div>

        </div>
      ),
    },
  ];

  return (
    <div className="relative w-full overflow-clip">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-950" />
      <div className="relative z-10">
        <Timeline data={data} />
      </div>
    </div>
  );
}
