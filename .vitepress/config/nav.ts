import type { DefaultTheme } from 'vitepress'

// 顶部导航：只放核心入口，保持克制（完整分类见「分类」页与侧边栏）
export const nav: DefaultTheme.NavItem[] = [
  { text: '分类', link: '/categories/', activeMatch: '/categories/' },
  {
    text: '技术领域',
    items: [
      { text: 'Go', link: '/go/' },
      { text: 'PHP', link: '/php/' },
      { text: 'Frontend', link: '/frontend/' },
      { text: 'H5', link: '/h5/' },
      { text: 'Tools', link: '/tools/' },
      { text: 'Computer Science', link: '/computer-science/' },
      { text: 'Engineering', link: '/engineering/' },
      { text: 'Projects', link: '/projects/' },
      { text: 'AI', link: '/ai/' }
    ]
  },
  { text: '学习路线', link: '/roadmaps/', activeMatch: '/roadmaps/' },
  { text: '关于', link: '/about/', activeMatch: '/about/' }
]
