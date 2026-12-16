import { createContentLoader } from 'vitepress'

export interface PostItem {
  title: string
  description: string
  url: string
  category: string
  tags: string[]
  date: number
  featured: boolean
}

/**
 * 全站文章索引（驱动首页「最近更新」「精选文章」）。
 * 只收录有 Frontmatter category 的内容页，目录页/首页自动排除。
 */
export default createContentLoader('**/*.md', {
  excerpt: false,
  transform(raw) {
    return raw
      .filter((page) => page.frontmatter?.category)
      .map((page): PostItem => ({
        title: page.frontmatter.title,
        description: page.frontmatter.description || '',
        url: page.url,
        category: page.frontmatter.category,
        tags: page.frontmatter.tags || [],
        date:
          typeof page.frontmatter.date === 'number'
            ? page.frontmatter.date
            : Date.parse(String(page.frontmatter.date ?? '')) || 0,
        featured: Boolean(page.frontmatter.featured)
      }))
      .sort((a, b) => b.date - a.date)
  }
})
