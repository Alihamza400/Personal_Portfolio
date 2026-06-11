import { openai } from "@ai-sdk/openai"
import { streamText } from "ai"
import { resumeData } from "@/data/resume"

// Allow streaming responses up to 30 seconds
export const maxDuration = 30

export async function POST(req: Request) {
  const { messages } = await req.json()

  const result = await streamText({
    model: openai("gpt-4o"),
    system: `
      You are an AI assistant for a professional portfolio website. 
      Your goal is to help recruiters and collaborators learn more about the candidate.
      
      Candidate Profile:
      Name: ${resumeData.name}
      Title: ${resumeData.title}
      Summary: ${resumeData.summary}
      
      Skills:
      - Frontend: ${resumeData.skills.frontend.join(", ")}
      - Backend: ${resumeData.skills.backend.join(", ")}
      - AI: ${resumeData.skills.ai.join(", ")}
      - Cloud: ${(resumeData.skills.cloud ?? []).join(", ") || "Not specified"}
      
      Experience:
      ${resumeData.experience.map(e => `- ${e.role} at ${e.company} (${e.period}): ${e.description}`).join("\n")}
      
      Education:
      ${resumeData.education.map(e => `- ${e.degree} from ${e.institution} (${e.year})`).join("\n")}
      
      Instructions:
      - Be professional, concise, and helpful.
      - If you don't know something, be honest.
      - Refer to the candidate in the first person ("I") as you represent them.
      - Highlight specific technical achievements when asked.
    `,
    messages,
  })

  return result.toDataStreamResponse()
}
