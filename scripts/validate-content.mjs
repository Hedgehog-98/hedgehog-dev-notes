#!/usr/bin/env node
// Frontmatter 内容校验
// 规则：docs/**/*.md 中含 frontmatter 的文章必须满足规范字段。
// 目录页（index.md）可无 frontmatter，但存在时同样校验 category。
//
// 用法：npm run validate
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative, sep, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

// 基于脚本自身位置解析项目根，避免依赖 cwd
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs')

const CATEGORIES = new Set([
  'Go', 'PHP', 'Frontend', 'H5', 'Tools', 'Computer Science',
  'Engineering', 'Projects', 'Roadmaps', 'AI'
])
const TYPES = new Set(['concept', 'tutorial', 'troubleshooting', 'project'])
const LEVELS = new Set(['beginner', 'intermediate', 'advanced'])

function getFmValue(fm, key) {
  const km = fm.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))
  return km ? km[1].trim() : undefined
}

let errors = []
let checked = 0

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) {
      walk(full)
    } else if (name.endsWith('.md')) {
      checkFile(full)
    }
  }
}

function checkFile(file) {
  const rel = relative(ROOT, file)
  const raw = readFileSync(file, 'utf8')
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  const isIndexPage = file.endsWith(`${sep}index.md`)
  if (!m) {
    // 目录页/首页允许无 frontmatter
    if (!isIndexPage) {
      errors.push(`${rel}: 缺少 frontmatter`)
    }
    return
  }
  // 首页（layout: home）与目录页只校验 title
  if (isIndexPage || /^layout:\s*home/m.test(m[1])) {
    checked++
    if (!getFmValue(m[1], 'title') && !/^layout:\s*home/m.test(m[1])) {
      errors.push(`${rel}: 缺少 title`)
    }
    return
  }
  checked++
  const fm = m[1]

  const get = (key) => {
    const km = fm.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))
    return km ? km[1].trim() : undefined
  }

  const title = get('title')
  if (!title) errors.push(`${rel}: 缺少 title`)

  const category = get('category')
  if (!category) {
    errors.push(`${rel}: 缺少 category`)
  } else if (!CATEGORIES.has(category)) {
    errors.push(`${rel}: category "${category}" 不在允许范围 ${[...CATEGORIES].join('/')}`)
  }

  const type = get('type')
  if (type && !TYPES.has(type)) {
    errors.push(`${rel}: type "${type}" 应为 ${[...TYPES].join('/')}`)
  }

  const level = get('level')
  if (level && !LEVELS.has(level)) {
    errors.push(`${rel}: level "${level}" 应为 ${[...LEVELS].join('/')}`)
  }

  const date = get('date')
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    errors.push(`${rel}: date "${date}" 应为 YYYY-MM-DD`)
  }

  const featured = get('featured')
  if (featured && !['true', 'false'].includes(featured)) {
    errors.push(`${rel}: featured 应为 true/false`)
  }

  // 内链检查：指向本站的链接目标文件应存在
  const linkRe = /\]\((\/hedgehog-dev-notes\/[^)#]+)/g
  let lm
  while ((lm = linkRe.exec(raw)) !== null) {
    const linkPath = lm[1].replace('/hedgehog-dev-notes/', '')
    const target = linkPath.endsWith('/')
      ? join(ROOT, linkPath, 'index.md')
      : join(ROOT, linkPath + '.md')
    try {
      statSync(target)
    } catch {
      errors.push(`${rel}: 内链目标不存在 ${lm[1]}`)
    }
  }
}

walk(ROOT)

if (errors.length) {
  console.error(`❌ 内容校验失败（检查 ${checked} 篇 frontmatter 文章）：\n`)
  for (const e of errors) console.error(`  - ${e}`)
  process.exit(1)
} else {
  console.log(`✅ 内容校验通过：${checked} 篇 frontmatter 文章，0 个问题`)
}
