import { defineConfig } from 'vitepress'
import { nav } from './config/nav'
import { sidebar } from './config/sidebar'

// Hedgehog Dev Notes V1.0
// 部署目标：GitHub Pages（仓库 hedgehog-98/hedgehog-dev-notes）
const repo = 'https://github.com/hedgehog-98/hedgehog-dev-notes'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Hedgehog Dev Notes',
  description:
    '把技术知识，沉淀为长期资产。一个持续更新的个人开发者知识库，记录编程、工具、工程实践与学习成长。',
  srcDir: 'docs',
  base: '/hedgehog-dev-notes/',
  srcExclude: ['**/README.md'],
  ignoreDeadLinks: false,

  // SEO 基础（P1）：VitePress 1.6 内置 sitemap
  sitemap: {
    hostname: 'https://hedgehog-98.github.io',
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/hedgehog-dev-notes/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#F7F6F2' }],
    ['meta', { property: 'og:title', content: 'Hedgehog Dev Notes' }],
    [
      'meta',
      {
        property: 'og:description',
        content: '把技术知识，沉淀为长期资产。Learn. Build. Document.'
      }
    ],
    ['meta', { property: 'og:type', content: 'website' }]
  ],

  themeConfig: {
    nav,
    sidebar,
    logo: '/logo/hedgehog.svg',
    siteTitle: 'Hedgehog Dev Notes',

    outline: { level: [2, 3], label: '本页目录' },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索知识', buttonAriaLabel: '搜索' },
          modal: {
            noResultsText: '未找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    },

    socialLinks: [{ icon: 'github', link: repo }],

    editLink: {
      pattern: `${repo}/edit/main/docs/:path`,
      text: '在 GitHub 上编辑此页'
    },

    lastUpdated: { text: '最后更新于' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '回到顶部',

    footer: {
      message: 'Learn. Build. Document. · 把技术知识，沉淀为长期资产。',
      copyright: `Copyright © 2026 Hedgehog Dev Notes`
    }
  }
})
