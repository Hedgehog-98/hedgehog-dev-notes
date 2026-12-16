// Hedgehog Dev Notes 主题扩展入口
import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import './custom.css'

import HomeHero from './components/HomeHero.vue'
import CategoryGrid from './components/CategoryGrid.vue'
import RecentUpdates from './components/RecentUpdates.vue'
import FeaturedArticles from './components/FeaturedArticles.vue'
import LearningPaths from './components/LearningPaths.vue'
import SiteFooter from './components/SiteFooter.vue'
import NotFound from './components/NotFound.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('HomeHero', HomeHero)
    app.component('CategoryGrid', CategoryGrid)
    app.component('RecentUpdates', RecentUpdates)
    app.component('FeaturedArticles', FeaturedArticles)
    app.component('LearningPaths', LearningPaths)
    app.component('SiteFooter', SiteFooter)
  },
  // 品牌化 404 页面：覆盖默认主题的 NotFound 插槽
  NotFound() {
    return h(NotFound)
  }
}
