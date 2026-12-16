<script setup lang="ts">
// 学习路线（文档 5.6）：路径/步骤形式
interface Path {
  name: string
  desc: string
  steps: string[]
  link: string
}

const paths: Path[] = [
  {
    name: 'Go 入门到实战',
    desc: '从环境配置到并发编程，建立完整的 Go 工程能力。',
    steps: ['环境配置', '基础语法', '数据类型', '切片与 Map', 'Goroutine', 'Channel'],
    link: '/hedgehog-dev-notes/roadmaps/go'
  },
  {
    name: 'Vue 3 系统学习',
    desc: '组合式 API 到工程化实践，打通现代前端框架。',
    steps: ['基础语法', '响应式系统', '组件通信', '组合式 API', '状态管理'],
    link: '/hedgehog-dev-notes/roadmaps/vue3'
  },
  {
    name: '前端工程化',
    desc: '构建工具、规范与质量保障的完整链路。',
    steps: ['HTML/CSS', 'JavaScript 核心', 'TypeScript', 'Vite', '工程规范'],
    link: '/hedgehog-dev-notes/roadmaps/frontend'
  },
  {
    name: 'Docker 与 Linux',
    desc: '服务器侧基本功：从命令行到容器化部署。',
    steps: ['Linux 命令', '权限与进程', 'Docker 基础', 'Compose', 'Nginx'],
    link: '/hedgehog-dev-notes/roadmaps/engineering'
  },
  {
    name: 'React 系统学习',
    desc: '从 JSX 到 Hooks、状态管理与路由的完整路径。',
    steps: ['JSX 基础', 'Hooks 核心', '状态管理', '路由实践', '框架对比'],
    link: '/hedgehog-dev-notes/roadmaps/react'
  },
  {
    name: '数据库进阶',
    desc: '从 SQL 到索引、事务与线上性能排查。',
    steps: ['基础概念', 'SQL 基础', '索引原理', '事务 MVCC', 'MySQL 实战'],
    link: '/hedgehog-dev-notes/roadmaps/database'
  },
  {
    name: 'AI 工具工作流',
    desc: '把 AI 从问答工具变成可靠的开发协作伙伴。',
    steps: ['工具选型', '提示词工程', 'Agent 实战', '工作流', 'MCP'],
    link: '/hedgehog-dev-notes/roadmaps/ai'
  }
]
</script>

<template>
  <section class="hh-paths">
    <div class="hh-section-head">
      <h2>学习路线</h2>
      <p>系统化路径，按步骤建立完整知识体系。</p>
    </div>
    <div class="hh-paths-grid">
      <a v-for="p in paths" :key="p.name" class="hh-path" :href="p.link">
        <h3>{{ p.name }}</h3>
        <p class="hh-path-desc">{{ p.desc }}</p>
        <ol class="hh-path-steps">
          <li v-for="(s, i) in p.steps" :key="s">
            <span class="hh-step-no">{{ String(i + 1).padStart(2, '0') }}</span>
            {{ s }}
          </li>
        </ol>
      </a>
    </div>
  </section>
</template>

<style scoped>
.hh-paths {
  padding: 40px 0 8px;
}

.hh-section-head {
  max-width: 1152px;
  margin: 0 auto 24px;
  padding: 0 24px 14px;
  border-bottom: 2px solid var(--hh-text);
  display: flex;
  align-items: baseline;
  gap: 16px;
  flex-wrap: wrap;
}

.hh-section-head h2 {
  font-family: var(--hh-font-serif);
  font-size: 1.5rem;
  margin: 0;
  color: var(--hh-text);
}

.hh-section-head p {
  margin: 0;
  color: var(--hh-text-2);
  font-size: 0.9rem;
}

.hh-paths-grid {
  max-width: 1152px;
  margin: 0 auto;
  padding: 0 24px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
}

.hh-path {
  border: 1px solid var(--hh-line);
  padding: 22px 20px;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.hh-path:hover {
  transform: translateY(-4px);
  border-color: var(--hh-accent);
  box-shadow: 0 6px 18px rgba(32, 32, 30, 0.08);
}

.hh-path h3 {
  font-family: var(--hh-font-serif);
  font-size: 1.05rem;
  margin: 0 0 8px;
  color: var(--hh-text);
}

.hh-path-desc {
  margin: 0 0 14px;
  font-size: 0.84rem;
  color: var(--hh-text-2);
  line-height: 1.6;
}

.hh-path-steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.hh-path-steps li {
  font-size: 0.85rem;
  color: var(--hh-text);
  display: flex;
  align-items: center;
  gap: 10px;
}

.hh-step-no {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  color: var(--hh-accent);
}

@media (max-width: 960px) {
  .hh-paths-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .hh-paths-grid {
    grid-template-columns: 1fr;
  }
}
</style>
