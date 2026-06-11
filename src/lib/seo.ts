import { resumeData } from "@/data/resume"

export function generateStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": resumeData.name,
    "jobTitle": resumeData.title,
    "description": resumeData.summary,
    "url": "https://your-portfolio.com",
    "sameAs": [
      "https://github.com/alihamza400",
      "https://linkedin.com/in/yourprofile"
    ],
    "knowsAbout": [
      ...resumeData.skills.frontend,
      ...resumeData.skills.backend,
      ...resumeData.skills.ai,
      ...(resumeData.skills.cloud ?? []),
      ...resumeData.skills.blockchain,
      ...resumeData.skills.tools
    ]
  }
}
