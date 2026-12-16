<script setup lang="ts">
// 最近更新（文档 5.4）：清单式布局，数据来自统一文章索引
import { data } from '../../utils/posts.data'

const recent = data.slice(0, 6)

function formatDate(ts: number) {
  if (!ts || !Number.isFinite(ts)) return ''
  return new Date(ts).toISOString().slice(0, 10)
}
</script>

<template>
  <section class="hh-recent">
    <div class="hh-section-head">
      <h2>最近更新</h2>
      <p>最新整理与沉淀的知识条目。</p>
    </div>
    <ul class="hh-recent-list">
      <li v-for="p in recent" :key="p.url" class="hh-recent-item">
        <span class="hh-recent-date">{{ formatDate(p.date) }}</span>
        <span class="hh-recent-cat">{{ p.category }}</span>
        <div class="hh-recent-body">
          <a :href="p.url" class="hh-recent-title">{{ p.title }}</a>
          <p v-if="p.description">{{ p.description }}</p>
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.hh-recent {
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

.hh-recent-list {
  max-width: 1152px;
  margin: 0 auto;
  padding: 0 24px;
  list-style: none;
}

.hh-recent-item {
  display: grid;
  grid-template-columns: 110px 130px 1fr;
  gap: 20px;
  padding: 16px 0;
  border-bottom: 1px solid var(--hh-line);
  align-items: baseline;
}

.hh-recent-date {
  font-family: var(--vp-font-family-mono);
  font-size: 0.82rem;
  color: var(--hh-text-2);
}

.hh-recent-cat {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--hh-accent);
  border: 1px solid var(--hh-accent);
  padding: 2px 8px;
  justify-self: start;
  white-space: nowrap;
}

.hh-recent-title {
  font-weight: 600;
  color: var(--hh-text);
  text-decoration: none;
}

.hh-recent-title:hover {
  color: var(--hh-accent);
}

.hh-recent-body p {
  margin: 4px 0 0;
  font-size: 0.88rem;
  color: var(--hh-text-2);
  line-height: 1.6;
}

@media (max-width: 720px) {
  .hh-recent-item {
    grid-template-columns: 1fr;
    gap: 6px;
  }
}
</style>
