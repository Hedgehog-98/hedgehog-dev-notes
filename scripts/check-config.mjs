import { resolveConfig } from 'vitepress'

// VitePress 1.6 签名: resolveConfig(root, command, mode)
const config = await resolveConfig(
  '/Users/panjunfu/CodeBuddy/learn-explore/hedgehog-dev-notes',
  'build',
  'production'
)
console.log("keys:", Object.keys(config).join(","))
console.log('srcDir:', config.site.srcDir)
console.log('base:', config.site.base)
console.log('lang:', config.site.lang)
console.log('configFile:', config.configPath || '(default resolved)')
