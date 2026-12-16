# Hedgehog Dev Notes

> Learn. Build. Document. — 把技术知识，沉淀为长期资产。

个人全领域技术知识库：持续记录、分类、检索、关联和复用技术知识。
基于 **VitePress + Vue 3 + TypeScript** 构建，部署于 GitHub Pages。

## 在线访问

**https://hedgehog-98.github.io/hedgehog-dev-notes/** ✅ 已上线

仓库：https://github.com/hedgehog-98/hedgehog-dev-notes
main 分支推送后由 GitHub Actions 自动构建并部署至 GitHub Pages。

## 快速开始

```bash
npm install        # 安装依赖
npm run dev        # 本地开发 http://localhost:5173
npm run build      # 生产构建 → docs/.vitepress/dist
npm run preview    # 预览构建产物
npm run validate   # Frontmatter 与内链校验
```

要求 Node.js ≥ 18（本机开发使用 v22）。

## 内容组织

```text
docs/
├── index.md               # 首页（Hero / 分类 / 最近更新 / 精选 / 路线）
├── categories/            # 技术领域总览
├── go/                    # Go 专题（环境、语法、并发…）
├── php/                   # PHP 专题
├── frontend/              # 前端专题
├── h5/                    # H5 专题
├── tools/                 # Git / GitHub / 工具链
├── computer-science/      # 计算机基础
├── engineering/           # Linux / Docker / Nginx
├── projects/              # 项目实战
├── roadmaps/              # 学习路线
└── about/                 # 关于
```

## 写新文章

1. 复制 `templates/article.md` 到对应分类目录。
2. 填写 Frontmatter（title / description / date / category / tags / type / level / featured）。
3. 运行 `npm run validate` 校验字段与内链。
4. 提交 PR，CI 通过后自动部署。

Frontmatter 规范见模板内注释；category 取值必须为：
`Go | PHP | Frontend | H5 | Tools | Computer Science | Engineering | Projects | Roadmaps`。

## 技术架构

- **框架**：VitePress 1.6（默认主题 + 品牌化扩展）
- **组件**：Vue 3 `<script setup>`（Hero / CategoryGrid / RecentUpdates / Featured / LearningPaths / Footer / 404）
- **设计**：Editorial × Swiss Grid × Minimal；品牌橙 `#E66A3D`、纸墨色系，深浅双主题
- **搜索**：VitePress local search（中文友好）
- **部署**：GitHub Actions → GitHub Pages（base: `/hedgehog-dev-notes/`）

## 品牌资产

- Logo：`public/logo/hedgehog.svg`（几何刺猬，暖橙 + 深墨）
- 吉祥物插画：`public/images/hedgehog-mascot.svg`（开发者刺猬）
- Favicon：`public/favicon.svg`

Logo 为候选设计，允许后续替换，不阻塞内容建设。

## 维护约定

- 不引入 V1.0 不需要的依赖与复杂度。
- 文章质量优先于数量；不确定内容标注「待验证」。
- 删除内容前必须说明原因并确认。
- 部署失败不得覆盖线上版本（CI 构建失败即阻断）。
