<script setup lang="ts">
// Hero 首屏：左文右图，移动端上下布局（文档 5.1 / 8.1 / 8.2）
import { withBase } from 'vitepress'

const mascotSrc = withBase('/images/hedgehog-mascot.svg')
</script>

<template>
  <section class="hh-hero">
    <div class="hh-hero-inner">
      <div class="hh-hero-left">
        <p class="hh-hero-tag hh-anim-1">PERSONAL KNOWLEDGE BASE / EST. 2026</p>
        <h1 class="hh-hero-title hh-anim-2">
          <span>Learn.</span>
          <span>Build.</span>
          <span class="hh-accent">Document.</span>
        </h1>
        <p class="hh-hero-sub hh-anim-3">把技术知识，沉淀为长期资产。</p>
        <p class="hh-hero-desc hh-anim-3">
          一个持续更新的个人开发者知识库，记录编程、工具、工程实践与学习成长。
        </p>
        <div class="hh-hero-actions hh-anim-4">
          <a class="hh-btn hh-btn-primary" href="/hedgehog-dev-notes/categories/">
            探索知识库 <span class="hh-arrow">→</span>
          </a>
          <a
            class="hh-btn hh-btn-ghost"
            href="https://github.com/hedgehog-98/hedgehog-dev-notes"
            target="_blank"
            rel="noopener"
          >
            GitHub 仓库
          </a>
        </div>
      </div>
      <div class="hh-hero-right hh-anim-3">
        <img
          class="hh-hero-mascot"
          :src="mascotSrc"
          alt="戴眼镜使用笔记本电脑的开发者刺猬"
          width="420"
          height="388"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hh-hero {
  padding: 64px 0 48px;
  background: var(--hh-page-bg);
}

.hh-hero-inner {
  max-width: 1152px;
  margin: 0 auto;
  padding: 0 24px;
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: 48px;
  align-items: center;
}

.hh-hero-tag {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  letter-spacing: 0.14em;
  color: var(--hh-text-2);
  margin: 0 0 20px;
}

.hh-hero-title {
  font-family: var(--hh-font-serif);
  font-size: clamp(2.6rem, 6vw, 4.2rem);
  line-height: 1.08;
  margin: 0 0 20px;
  color: var(--hh-text);
  display: flex;
  flex-direction: column;
}

.hh-hero-title .hh-accent {
  color: var(--hh-accent);
}

.hh-hero-sub {
  font-size: 1.35rem;
  font-weight: 600;
  color: var(--hh-text);
  margin: 0 0 10px;
}

.hh-hero-desc {
  font-size: 1rem;
  color: var(--hh-text-2);
  max-width: 480px;
  line-height: 1.7;
  margin: 0 0 32px;
}

.hh-hero-actions {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}

.hh-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 22px;
  font-size: 0.95rem;
  font-weight: 600;
  border: 1.5px solid var(--hh-dark-bg);
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease;
}

.hh-btn .hh-arrow {
  transition: transform 0.2s ease;
}

.hh-btn:hover .hh-arrow {
  transform: translateX(4px);
}

.hh-btn-primary {
  background: var(--hh-dark-bg);
  color: #f4f1ea;
}

.hh-btn-primary:hover {
  background: var(--hh-accent);
  border-color: var(--hh-accent);
  color: #ffffff;
}

/* 深色模式：主按钮改用品牌橙，避免与深墨背景同色而失去对比 */
.dark .hh-btn-primary {
  background: var(--hh-accent);
  border-color: var(--hh-accent);
  color: #ffffff;
}

.dark .hh-btn-primary:hover {
  background: #f08a5f;
  border-color: #f08a5f;
}

.hh-btn-ghost {
  background: transparent;
  color: var(--hh-text);
}

.hh-btn-ghost:hover {
  border-color: var(--hh-accent);
  color: var(--hh-accent);
}

.hh-hero-right {
  display: flex;
  justify-content: center;
}

.hh-hero-mascot {
  width: 100%;
  max-width: 420px;
  height: auto;
  animation: hh-float 4s ease-in-out infinite;
}

@media (max-width: 860px) {
  .hh-hero {
    padding: 40px 0 32px;
  }

  .hh-hero-inner {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .hh-hero-right {
    order: -1;
  }

  .hh-hero-mascot {
    max-width: 300px;
  }
}
</style>
