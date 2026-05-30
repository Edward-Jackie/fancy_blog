import { describe, it, expect } from 'vitest'
import { getProjects } from './projects'

describe('getProjects', () => {
  it('返回至少 3 个结构完整的占位项目', () => {
    const list = getProjects()
    expect(list.length).toBeGreaterThanOrEqual(3)
    for (const p of list) {
      expect(p.title).toBeTruthy()
      expect(p.description).toBeTruthy()
      expect(p.cover).toMatch(/^\//)
      expect(Array.isArray(p.tags)).toBe(true)
    }
  })
})
