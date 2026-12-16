<script setup>
// 404 页面：品牌化 + 返回入口
</script>

<template>
  <div class="hh-404">
    <p class="hh-404-code">404</p>
    <h1>这一页还没有沉淀</h1>
    <p class="hh-404-desc">
      页面不存在，或者内容还在路上。可以从下面两个入口继续探索。
    </p>
    <div class="hh-404-actions">
      <a class="hh-btn" href="/hedgehog-dev-notes/">回到首页</a>
      <a class="hh-btn hh-btn-ghost" href="/hedgehog-dev-notes/categories/">浏览分类</a>
    </div>
  </div>
</template>

<style scoped>
.hh-404 {
  max-width: 640px;
  margin: 0 auto;
  padding: 96px 24px;
  text-align: center;
}

.hh-404-code {
  font-family: var(--vp-font-family-mono);
  font-size: 4rem;
  font-weight: 700;
  color: var(--hh-accent);
  margin: 0 0 8px;
  letter-spacing: 0.08em;
}

h1 {
  font-family: var(--hh-font-serif);
  font-size: 1.6rem;
  color: var(--hh-text);
  margin: 0 0 12px;
  border: none;
  padding: 0;
}

.hh-404-desc {
  color: var(--hh-text-2);
  margin: 0 0 28px;
}

.hh-404-actions {
  display: flex;
  gap: 14px;
  justify-content: center;
  flex-wrap: wrap;
}

.hh-btn {
  padding: 10px 22px;
  border: 1.5px solid var(--hh-dark-bg);
  background: var(--hh-dark-bg);
  color: #f4f1ea;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;
}

.hh-btn:hover {
  background: var(--hh-accent);
  border-color: var(--hh-accent);
  color: #fff;
}

.hh-btn-ghost {
  background: transparent;
  color: var(--hh-text);
}

.hh-btn-ghost:hover {
  color: var(--hh-accent);
  background: transparent;
}
</style>
