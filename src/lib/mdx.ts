import fs from "fs"
import path from "path"
import matter from "gray-matter"

const PROJECTS_PATH = path.join(process.cwd(), "src/content/projects")

export type Project = {
  slug: string
  title: string
  description: string
  date: string
  tags: string[]
  image: string
  github?: string
  demo?: string
  content: string
}

export async function getAllProjects(): Promise<Project[]> {
  const files = fs.readdirSync(PROJECTS_PATH)

  const projects = files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const filePath = path.join(PROJECTS_PATH, file)
      const fileContent = fs.readFileSync(filePath, "utf8")
      const { data, content } = matter(fileContent)

      return {
        slug: file.replace(".mdx", ""),
        title: data.title,
        description: data.description,
        date: data.date,
        tags: data.tags,
        image: data.image,
        github: data.github,
        demo: data.demo,
        content: content,
      } as Project
    })

  return projects.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const filePath = path.join(PROJECTS_PATH, `${slug}.mdx`)
    const fileContent = fs.readFileSync(filePath, "utf8")
    const { data, content } = matter(fileContent)

    return {
      slug,
      title: data.title,
      description: data.description,
      date: data.date,
      tags: data.tags,
      image: data.image,
      github: data.github,
      demo: data.demo,
      content: content,
    } as Project
  } catch (error) {
    return null
  }
}
