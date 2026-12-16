<script setup lang="ts">
// Footer（文档 5.7）：品牌标识、介绍、仓库链接、版权、页面入口
import { withBase } from 'vitepress'

const logoSrc = withBase('/logo/hedgehog.svg')
const year = new Date().getFullYear()
</script>

<template>
  <footer class="hh-footer">
    <div class="hh-footer-inner">
      <div class="hh-footer-brand">
        <div class="hh-footer-logo">
          <img :src="logoSrc" alt="Hedgehog Dev Notes" width="40" height="40" />
          <span>Hedgehog Dev Notes</span>
        </div>
        <p>Learn. Build. Document.</p>
        <p class="hh-footer-desc">把技术知识，沉淀为长期资产。一个持续更新的个人开发者知识库。</p>
      </div>
      <nav class="hh-footer-nav" aria-label="页脚导航">
        <div class="hh-footer-col">
          <h4>入口</h4>
          <a href="/hedgehog-dev-notes/categories/">技术分类</a>
          <a href="/hedgehog-dev-notes/roadmaps/">学习路线</a>
          <a href="/hedgehog-dev-notes/about/">关于</a>
        </div>
        <div class="hh-footer-col">
          <h4>热门领域</h4>
          <a href="/hedgehog-dev-notes/go/">Go</a>
          <a href="/hedgehog-dev-notes/frontend/">Frontend</a>
          <a href="/hedgehog-dev-notes/engineering/">Engineering</a>
        </div>
        <div class="hh-footer-col">
          <h4>链接</h4>
          <a href="https://github.com/hedgehog-98/hedgehog-dev-notes" target="_blank" rel="noopener">GitHub 仓库</a>
        </div>
      </nav>
    </div>
    <div class="hh-footer-bottom">
      <span>Copyright © {{ year }} Hedgehog Dev Notes</span>
      <span class="hh-footer-slogan">Learn. Build. Document.</span>
    </div>
  </footer>
</template>

<style scoped>
.hh-footer {
  margin-top: 56px;
  border-top: 2px solid var(--hh-text);
  background: var(--hh-page-bg);
}

.hh-footer-inner {
  max-width: 1152px;
  margin: 0 auto;
  padding: 40px 24px 28px;
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 40px;
}

.hh-footer-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.hh-footer-logo span {
  font-family: var(--hh-font-serif);
  font-weight: 700;
  font-size: 1.1rem;
  color: var(--hh-text);
}

.hh-footer-brand > p {
  margin: 0 0 6px;
  font-size: 0.9rem;
  color: var(--hh-accent);
  font-weight: 600;
}

.hh-footer-desc {
  color: var(--hh-text-2) !important;
  font-weight: 400 !important;
  max-width: 420px;
  line-height: 1.7;
}

.hh-footer-nav {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.hh-footer-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.hh-footer-col h4 {
  margin: 0 0 4px;
  font-size: 0.8rem;
  letter-spacing: 0.08em;
  color: var(--hh-text-2);
  text-transform: uppercase;
}

.hh-footer-col a {
  font-size: 0.9rem;
  color: var(--hh-text);
  text-decoration: none;
}

.hh-footer-col a:hover {
  color: var(--hh-accent);
}

.hh-footer-bottom {
  max-width: 1152px;
  margin: 0 auto;
  padding: 16px 24px 28px;
  border-top: 1px solid var(--hh-line);
  display: flex;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  color: var(--hh-text-2);
}

@media (max-width: 720px) {
  .hh-footer-inner {
    grid-template-columns: 1fr;
  }

  .hh-footer-nav {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
