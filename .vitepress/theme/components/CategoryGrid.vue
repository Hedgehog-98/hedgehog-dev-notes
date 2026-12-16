<script setup lang="ts">
// 技术领域网格（文档 5.3 / 8.4）：瑞士网格、编号、细线，不做重卡片
interface Category {
  no: string
  name: string
  desc: string
  link: string
  glyph: string
}

const categories: Category[] = [
  { no: '01', name: 'Go', desc: '并发、工程化与云原生时代的系统语言', link: '/hedgehog-dev-notes/go/', glyph: 'GO' },
  { no: '02', name: 'PHP', desc: '语言基础、生态与工程实践', link: '/hedgehog-dev-notes/php/', glyph: 'PHP' },
  { no: '03', name: 'Frontend', desc: 'HTML / CSS / JS / TS / Vue / React 与工程化', link: '/hedgehog-dev-notes/frontend/', glyph: 'FE' },
  { no: '04', name: 'H5', desc: '移动端开发、适配与交互实践', link: '/hedgehog-dev-notes/h5/', glyph: 'H5' },
  { no: '05', name: 'Tools', desc: 'Git、GitHub、IDE 与效率工具链', link: '/hedgehog-dev-notes/tools/', glyph: 'TL' },
  { no: '06', name: 'Computer Science', desc: '数据结构、算法、网络与操作系统', link: '/hedgehog-dev-notes/computer-science/', glyph: 'CS' },
  { no: '07', name: 'Engineering', desc: 'Linux、Docker、Nginx、部署与架构', link: '/hedgehog-dev-notes/engineering/', glyph: 'EN' },
  { no: '08', name: 'Projects', desc: '项目实战、踩坑记录与可复用方案', link: '/hedgehog-dev-notes/projects/', glyph: 'PR' },
  { no: '09', name: 'AI', desc: 'AI 编程工具、提示词工程与 MCP 实践', link: '/hedgehog-dev-notes/ai/', glyph: 'AI' }
]
</script>

<template>
  <section class="hh-cats">
    <div class="hh-section-head">
      <h2>技术领域</h2>
      <p>按技术领域组织，持续积累，长期检索。</p>
    </div>
    <div class="hh-cats-grid">
      <a v-for="c in categories" :key="c.no" class="hh-cat" :href="c.link">
        <div class="hh-cat-top">
          <span class="hh-cat-no">{{ c.no }}</span>
          <span class="hh-cat-glyph">{{ c.glyph }}</span>
        </div>
        <h3>{{ c.name }}</h3>
        <p>{{ c.desc }}</p>
        <span class="hh-cat-link">进入 <span class="hh-arrow">→</span></span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.hh-cats {
  padding: 40px 0 8px;
}

.hh-section-head {
  max-width: 1152px;
  margin: 0 auto 28px;
  padding: 0 24px;
  border-bottom: 2px solid var(--hh-text);
  padding-bottom: 14px;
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

.hh-cats-grid {
  max-width: 1152px;
  margin: 0 auto;
  padding: 0 24px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid var(--hh-line);
  border-left: 1px solid var(--hh-line);
}

.hh-cat {
  border-right: 1px solid var(--hh-line);
  border-bottom: 1px solid var(--hh-line);
  padding: 22px 20px 18px;
  background: transparent;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}

.hh-cat:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 18px rgba(32, 32, 30, 0.08);
  border-color: var(--hh-accent);
}

.hh-cat-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.hh-cat-no {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: var(--hh-text-2);
}

.hh-cat-glyph {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  font-weight: 700;
  color: var(--hh-accent);
  border: 1px solid var(--hh-accent);
  padding: 2px 7px;
}

.hh-cat h3 {
  font-family: var(--hh-font-serif);
  font-size: 1.15rem;
  margin: 0 0 6px;
  color: var(--hh-text);
}

.hh-cat p {
  margin: 0 0 14px;
  font-size: 0.86rem;
  color: var(--hh-text-2);
  line-height: 1.6;
}

.hh-cat-link {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--hh-accent);
}

.hh-cat-link .hh-arrow {
  display: inline-block;
  transition: transform 0.2s ease;
}

.hh-cat:hover .hh-arrow {
  transform: translateX(4px);
}

@media (max-width: 960px) {
  .hh-cats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .hh-cats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
