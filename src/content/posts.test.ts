import { describe, it, expect } from 'vitest'
import { parseFrontmatter } from './posts'

describe('parseFrontmatter', () => {
  it('从 markdown 原文解析出 frontmatter 和正文', () => {
    const raw = [
      '---',
      'title: 测试标题',
      'date: 2026-01-01',
      'excerpt: 一句话摘要',
      'cover: /images/x.jpg',
      '---',
      '',
      '## 正文标题',
      '内容',
    ].join('\n')

    const { meta, body } = parseFrontmatter(raw, 'my-slug')
    expect(meta.slug).toBe('my-slug')
    expect(meta.title).toBe('测试标题')
    expect(meta.date).toBe('2026-01-01')
    expect(meta.excerpt).toBe('一句话摘要')
    expect(meta.cover).toBe('/images/x.jpg')
    expect(body.trim().startsWith('## 正文标题')).toBe(true)
  })
})
