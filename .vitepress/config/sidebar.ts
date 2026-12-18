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
        { text: 'TypeScript 基础', link: '/frontend/typescript-basics' }
      ]
    },
    {
      text: 'Vue 3',
      items: [
        { text: 'Vue 3 基础', link: '/frontend/vue3-basics' },
        { text: '响应式原理', link: '/frontend/vue3-reactivity' },
        { text: '组件通信与插槽', link: '/frontend/vue3-components' },
        { text: 'Pinia 状态管理', link: '/frontend/pinia' }
      ]
    },
    {
      text: 'React',
      items: [
        { text: 'React 基础与 JSX', link: '/frontend/react-basics' },
        { text: 'React Hooks 核心', link: '/frontend/react-hooks' },
        { text: 'React 状态管理', link: '/frontend/react-state' },
        { text: 'React Router 路由实践', link: '/frontend/react-router' },
        { text: 'React 与 Vue 3 对比', link: '/frontend/react-vs-vue' }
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
        { text: 'GitHub 工作流', link: '/tools/github-workflow' },
        { text: 'Git Rebase 深入', link: '/tools/git-rebase' },
        { text: 'Git 高级技巧', link: '/tools/git-advanced' },
        { text: 'Git 内部原理', link: '/tools/git-internals' }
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
    },
    {
      text: '数据库',
      items: [
        { text: '数据库基础概念', link: '/computer-science/database-basics' },
        { text: 'SQL 基础', link: '/computer-science/sql-basics' },
        { text: '数据库索引原理', link: '/computer-science/database-index' },
        { text: '数据库事务', link: '/computer-science/database-transaction' },
        { text: 'MySQL 实战要点', link: '/computer-science/mysql-practice' }
      ]
    }
  ],
  '/ai/': [
    {
      text: 'AI',
      items: [
        { text: 'AI 专题总览', link: '/ai/' },
        { text: 'AI 编程工具全景', link: '/ai/tools-overview' },
        { text: 'Codex CLI 实战', link: '/ai/codex-cli' },
        { text: 'Claude Code 实战', link: '/ai/claude-code' },
        { text: '提示词工程', link: '/ai/prompt-engineering' },
        { text: 'MCP 协议入门', link: '/ai/mcp-basics' },
        { text: 'AI 辅助开发工作流', link: '/ai/workflow' }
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
        { text: 'Bash 脚本编程', link: '/engineering/bash-scripting' },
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
        { text: 'React 学习路线', link: '/roadmaps/react' },
        { text: '数据库学习路线', link: '/roadmaps/database' },
        { text: 'AI 工具学习路线', link: '/roadmaps/ai' },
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
