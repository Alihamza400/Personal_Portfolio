"use client"
import { BackgroundBeamsWithCollision } from "./ui/background-beams-with-collision"
import { Timeline } from "./ui/timeline"
import { resumeData } from "@/data/resume"

export default function Background() {
  const data = [
    {
      title: "Experience",
      content: (
        <div className="group relative rounded-2xl border border-white/[0.06] bg-black/30 p-5 shadow-lg backdrop-blur-sm transition-all duration-500 ease-out hover:border-amber-500/20 hover:bg-black/40 hover:shadow-[0_8px_30px_rgba(251,146,60,0.08)] md:p-6">
          <div className="relative">
            <div className="flex items-start justify-between flex-col gap-3 md:flex-row md:items-center">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-amber-500">
                  {resumeData.experience[0].company}
                </p>
                <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-white/90 md:text-3xl">
                  {resumeData.experience[0].role}
                </h3>
                <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
                  {resumeData.location}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/15 bg-amber-500/[0.04] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-amber-400/60 backdrop-blur-sm transition-all duration-300 group-hover:border-amber-500/25 group-hover:text-amber-300">
                <span className="w-1 h-1 rounded-full bg-amber-400 animate-pulse" />
                {resumeData.experience[0].period}
              </span>
            </div>
            <div className="mt-4 h-px w-full bg-gradient-to-r from-amber-500/10 to-transparent" />
            <p className="mt-4 text-sm leading-7 text-neutral-400 max-w-3xl">
              {resumeData.experience[0].description}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {["Solidity", "React.js", "Web3.js", "Ethers.js", "Hardhat", "Ethereum"].map((tech) => (
                <span key={tech} className="rounded-full bg-white/[0.02] border border-white/[0.06] px-3 py-1 text-[11px] font-medium text-neutral-500 transition-all duration-300 hover:border-amber-500/20 hover:text-amber-300 hover:bg-amber-500/[0.04]">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Education",
      content: (
        <div className="group relative rounded-2xl border border-white/[0.06] bg-black/30 p-5 shadow-lg backdrop-blur-sm transition-all duration-500 ease-out hover:border-blue-500/20 hover:bg-black/40 hover:shadow-[0_8px_30px_rgba(59,130,246,0.08)] md:p-6">
          <div className="relative space-y-5">
            {resumeData.education.map((item, i) => (
              <div key={item.institution} className="group/item">
                {i > 0 && <div className="mb-5 h-px w-full bg-gradient-to-r from-blue-500/10 to-transparent" />}
                <div className="flex items-start justify-between flex-col gap-2 md:flex-row md:items-center">
                  <div>
                    <h4 className="text-base font-semibold text-white/90 group-hover/item:text-blue-400 transition-colors duration-300">
                      {item.institution}
                    </h4>
                    <p className="mt-0.5 text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                      {item.degree}
                    </p>
                  </div>
                  <span className="inline-flex items-center rounded-full border border-blue-500/15 bg-blue-500/[0.04] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-blue-400/60 backdrop-blur-sm transition-all duration-300 group-hover/item:border-blue-500/25 group-hover/item:text-blue-300">
                    {item.year}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-neutral-500">{item.details}</p>
                {"certifications" in item && item.certifications && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.certifications.map((cert) => (
                      <span key={cert} className="rounded-full bg-white/[0.02] border border-white/[0.06] px-3 py-1 text-[11px] font-medium text-neutral-500 transition-all duration-300 hover:border-blue-500/20 hover:text-blue-300 hover:bg-blue-500/[0.04]">
                        {cert}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ),
    },
  ]

  return (
    <div className="w-full relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-950 z-0" />
      <BackgroundBeamsWithCollision className="min-h-screen bg-transparent relative z-10">
        <Timeline data={data} />
      </BackgroundBeamsWithCollision>
    </div>
  )
}
