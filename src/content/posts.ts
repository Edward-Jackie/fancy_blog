import MarkdownIt from 'markdown-it'
import type { Post, PostMeta } from './types'

const md = new MarkdownIt({ html: false, linkify: true, typographer: true })

/** 解析极简 frontmatter（key: value），返回元数据与正文 */
export function parseFrontmatter(
  raw: string,
  slug: string,
): { meta: PostMeta; body: string } {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  const fields: Record<string, string> = {}
  let body = raw
  if (match) {
    body = match[2]
    for (const line of match[1].split('\n')) {
      const idx = line.indexOf(':')
      if (idx === -1) continue
      const key = line.slice(0, idx).trim()
      const value = line.slice(idx + 1).trim()
      fields[key] = value
    }
  }
  return {
    meta: {
      slug,
      title: fields.title ?? slug,
      date: fields.date ?? '',
      excerpt: fields.excerpt ?? '',
      cover: fields.cover ?? '',
    },
    body,
  }
}

// 构建时加载 posts 目录下所有 markdown 原文
const modules = import.meta.glob('../../posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function slugFromPath(path: string): string {
  return path.split('/').pop()!.replace(/\.md$/, '')
}

const allPosts: Post[] = Object.entries(modules)
  .map(([path, raw]) => {
    const { meta, body } = parseFrontmatter(raw, slugFromPath(path))
    return { ...meta, html: md.render(body) }
  })
  .sort((a, b) => b.date.localeCompare(a.date))  // 新→旧

export function getPosts(): Post[] {
  return allPosts
}

export function getPost(slug: string): Post | undefined {
  return allPosts.find((p) => p.slug === slug)
}
