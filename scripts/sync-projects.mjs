import { readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const sourcePath = path.join(root, 'src/data/projects.json')
const outputPath = path.join(root, 'src/data/generated-projects.json')
const publicOutputPath = path.join(root, 'public/data/generated-projects.json')
const username = process.env.GITHUB_USERNAME || 'Vighnesh-SV'
const token = process.env.GITHUB_TOKEN
const headers = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
}

async function api(url) {
  const response = await fetch(url, { headers })
  if (!response.ok) throw new Error(`GitHub API ${response.status} for ${url}`)
  return response.json()
}

function excerpt(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/[#>*`_~]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 320)
}

const projects = JSON.parse(await readFile(sourcePath, 'utf8'))
if (!Array.isArray(projects) || projects.length === 0) {
  throw new Error('The selected project list is empty; preserving the previous project index')
}

const generated = await Promise.all(projects.map(async (project) => {
  if (!project.repository) return null
  const repo = await api(`https://api.github.com/repos/${encodeURIComponent(username)}/${encodeURIComponent(project.repository)}`)
  if (repo.private || repo.archived) throw new Error(`${project.repository} is private or archived; refusing to publish its metadata`)

  let readme = ''
  try {
    const data = await api(`https://api.github.com/repos/${encodeURIComponent(username)}/${encodeURIComponent(project.repository)}/readme`)
    readme = Buffer.from(data.content, 'base64').toString('utf8')
  } catch (error) {
    if (!String(error.message).includes('GitHub API 404')) throw error
    console.warn(`README unavailable for ${repo.full_name}`)
  }

  return {
    name: project.repository,
    url: repo.html_url,
    language: repo.language,
    topics: repo.topics || [],
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    updatedAt: repo.updated_at,
    homepage: repo.homepage || '',
    readmeExcerpt: excerpt(readme),
  }
}))

const repositories = generated.filter(Boolean)
if (!repositories.length) throw new Error('GitHub returned no selected repositories; preserving the previous project index')

const document = `${JSON.stringify({ username, generatedAt: new Date().toISOString(), repositories }, null, 2)}\n`
await mkdir(path.dirname(outputPath), { recursive: true })
await mkdir(path.dirname(publicOutputPath), { recursive: true })
await writeFile(outputPath, document, 'utf8')
await writeFile(publicOutputPath, document, 'utf8')
console.log(`Synchronized metadata for ${repositories.length} selected projects for ${username}`)
