<script setup lang="ts">
// 精选文章（文档 5.5）：由 Frontmatter featured 字段驱动
import { data } from '../../utils/posts.data'

const featured = data.filter((p) => p.featured).slice(0, 4)
</script>

<template>
  <section v-if="featured.length" class="hh-featured">
    <div class="hh-section-head">
      <h2>精选文章</h2>
      <p>最值得阅读的沉淀。由 featured 字段管理。</p>
    </div>
    <div class="hh-featured-grid">
      <a v-for="p in featured" :key="p.url" :href="p.url" class="hh-featured-item">
        <span class="hh-featured-cat">{{ p.category }}</span>
        <h3>{{ p.title }}</h3>
        <p>{{ p.description }}</p>
        <span class="hh-featured-more">阅读全文 <span class="hh-arrow">→</span></span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.hh-featured {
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

.hh-featured-grid {
  max-width: 1152px;
  margin: 0 auto;
  padding: 0 24px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.hh-featured-item {
  border: 1px solid var(--hh-line);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  text-decoration: none;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.hh-featured-item:hover {
  transform: translateY(-4px);
  border-color: var(--hh-accent);
  box-shadow: 0 6px 18px rgba(32, 32, 30, 0.08);
}

.hh-featured-cat {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--hh-accent);
  letter-spacing: 0.04em;
}

.hh-featured-item h3 {
  font-family: var(--hh-font-serif);
  font-size: 1.2rem;
  margin: 0;
  color: var(--hh-text);
  line-height: 1.4;
}

.hh-featured-item p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--hh-text-2);
  line-height: 1.65;
  flex: 1;
}

.hh-featured-more {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--hh-accent);
}

.hh-arrow {
  display: inline-block;
  transition: transform 0.2s ease;
}

.hh-featured-item:hover .hh-arrow {
  transform: translateX(4px);
}

@media (max-width: 720px) {
  .hh-featured-grid {
    grid-template-columns: 1fr;
  }
}
</style>
