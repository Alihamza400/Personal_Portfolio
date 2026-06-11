export type GithubStats = {
  followers: number
  public_repos: number
  stars: number
}

export async function getGithubStats(username: string): Promise<GithubStats> {
  try {
    const res = await fetch(`https://api.github.com/users/${username}`, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    })
    const data = await res.json()

    // Fetch stars separately as the user API doesn't provide total stars
    const reposRes = await fetch(`https://api.github.com/users/${username}/repos?per_page=100`, {
      next: { revalidate: 3600 },
    })
    const repos = await reposRes.json()
    const stars = repos.reduce((acc: number, repo: any) => acc + repo.stargazers_count, 0)

    return {
      followers: data.followers || 0,
      public_repos: data.public_repos || 0,
      stars: stars || 0,
    }
  } catch (error) {
    console.error("Error fetching GitHub stats:", error)
    return { followers: 0, public_repos: 0, stars: 0 }
  }
}
