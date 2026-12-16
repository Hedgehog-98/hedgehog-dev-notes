import type { DefaultTheme } from 'vitepress'

/**
 * 分类侧边栏。
 * 每个分类目录一个分组；items 由文件树决定，保持与 docs 目录一一对应。
 */
export const sidebar: DefaultTheme.Sidebar = {
  '/go/': [
    {
      text: 'Go',
      items: [
        { text: 'Go 专题总览', link: '/go/' },
        { text: '环境配置', link: '/go/environment-setup' },
        { text: '基础语法', link: '/go/basic-syntax' },
        { text: '数据类型', link: '/go/data-types' },
        { text: '数组与切片', link: '/go/arrays-and-slices' },
        { text: 'Map', link: '/go/map' },
        { text: 'Goroutine', link: '/go/goroutine' },
        { text: 'Channel', link: '/go/channel' }
      ]
    }
  ],
  '/php/': [
    {
      text: 'PHP',
      items: [
        { text: 'PHP 专题总览', link: '/php/' },
        { text: '环境配置', link: '/php/environment-setup' },
        { text: '基础语法', link: '/php/basic-syntax' },
        { text: '面向对象', link: '/php/oop' },
        { text: 'Composer 基础', link: '/php/composer' },
        { text: '常用开发实践', link: '/php/practice' }
      ]
    }
  ],
  '/frontend/': [
    {
      text: 'Frontend',
      items: [
        { text: '前端专题总览', link: '/frontend/' },
        { text: 'HTML 基础', link: '/frontend/html-basics' },
        { text: 'CSS 布局', link: '/frontend/css-layout' },
        { text: 'JavaScript 核心知识', link: '/frontend/javascript-core' },
        { text: 'TypeScript 基础', link: '/frontend/typescript-basics' },
        { text: 'Vue 3 基础', link: '/frontend/vue3-basics' }
      ]
    }
  ],
  '/h5/': [
    {
      text: 'H5',
      items: [{ text: 'H5 专题总览', link: '/h5/' }]
    }
  ],
  '/tools/': [
    {
      text: 'Tools',
      items: [
        { text: '开发工具专题总览', link: '/tools/' },
        { text: 'Git 常用命令', link: '/tools/git-commands' },
        { text: 'Git 分支管理', link: '/tools/git-branching' },
        { text: 'Git 冲突解决', link: '/tools/git-conflicts' },
        { text: 'GitHub 工作流', link: '/tools/github-workflow' }
      ]
    }
  ],
  '/computer-science/': [
    {
      text: 'Computer Science',
      items: [
        { text: '计算机基础专题总览', link: '/computer-science/' },
        { text: 'HTTP 基础', link: '/computer-science/http-basics' },
        { text: 'TCP/IP 基础', link: '/computer-science/tcp-ip-basics' },
        { text: '数据结构与算法入门', link: '/computer-science/dsa-intro' }
      ]
    }
  ],
  '/engineering/': [
    {
      text: 'Engineering',
      items: [
        { text: '工程实践专题总览', link: '/engineering/' },
        { text: 'Linux 常用命令', link: '/engineering/linux-commands' },
        { text: 'Linux 权限与进程', link: '/engineering/linux-permission-process' },
        { text: 'Docker 基础', link: '/engineering/docker-basics' },
        { text: 'Docker Compose', link: '/engineering/docker-compose' },
        { text: 'Nginx 反向代理', link: '/engineering/nginx-reverse-proxy' }
      ]
    }
  ],
  '/projects/': [
    {
      text: 'Projects',
      items: [{ text: '项目实战总览', link: '/projects/' }]
    }
  ],
  '/roadmaps/': [
    {
      text: 'Roadmaps',
      items: [
        { text: '学习路线总览', link: '/roadmaps/' },
        { text: 'Go 入门到实战', link: '/roadmaps/go' },
        { text: 'PHP 学习路线', link: '/roadmaps/php' },
        { text: '前端学习路线', link: '/roadmaps/frontend' },
        { text: 'Vue 3 系统学习', link: '/roadmaps/vue3' },
        { text: '工程实践路线', link: '/roadmaps/engineering' },
        { text: '计算机基础学习路线', link: '/roadmaps/computer-science' }
      ]
    }
  ],
  '/categories/': [
    {
      text: 'Categories',
      items: [{ text: '技术领域总览', link: '/categories/' }]
    }
  ],
  '/about/': [
    {
      text: 'About',
      items: [{ text: '关于本站', link: '/about/' }]
    }
  ]
}
