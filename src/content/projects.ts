export interface Project {
  title: string
  year: string
  description: string
  cover: string
  tags: string[]
  link?: string
}

// 占位虚构项目，便于后续替换为真实作品
const projects: Project[] = [
  {
    title: 'Aurora — 实时音频可视化',
    year: '2025',
    description: '基于 Web Audio 与 Canvas 的沉浸式音频可视化，声波驱动粒子流体。',
    cover: '/images/proj-aurora.jpg',
    tags: ['Canvas', 'Web Audio', '可视化'],
  },
  {
    title: 'Drift — 滚动叙事框架',
    year: '2024',
    description: '一个把长文转为电影感滚动叙事的轻量框架，逐段编排镜头。',
    cover: '/images/proj-drift.jpg',
    tags: ['TypeScript', 'anime.js', '叙事'],
  },
  {
    title: 'Monolith — 极简笔记应用',
    year: '2024',
    description: '本地优先、零干扰的写作环境，专注排版与节奏。',
    cover: '/images/proj-monolith.jpg',
    tags: ['Vue3', '本地优先', '产品'],
  },
  {
    title: 'Pulse — 部署监控面板',
    year: '2023',
    description: '为独立开发者打造的极简监控面板，实时脉冲式数据流。',
    cover: '/images/proj-pulse.jpg',
    tags: ['Dashboard', '实时', 'DX'],
  },
]

export function getProjects(): Project[] {
  return projects
}
