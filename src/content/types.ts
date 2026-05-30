export interface PostMeta {
  slug: string
  title: string
  date: string
  excerpt: string
  cover: string
}

export interface Post extends PostMeta {
  html: string  // 渲染后的正文 HTML
}
