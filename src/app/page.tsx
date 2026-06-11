"use client"

import HeroSection from "@/components/hero_section"
import Skills from "@/components/skills"
import Projects from "@/components/projects"
import Background from "@/components/background"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 flex flex-col">
      <HeroSection />
      <div id="skills"><Skills /></div>
      <div id="journey"><Background /></div>
      <div id="projects"><Projects /></div>
      <Footer />
    </main>
  )
}
