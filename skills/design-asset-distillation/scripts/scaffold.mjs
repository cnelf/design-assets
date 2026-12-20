#!/usr/bin/env node
/**
 * scaffold.mjs — 生成一套符合目录契约的设计系统骨架。
 *
 * Usage:
 *   node scaffold.mjs <name> [--out <design-assets dir>] [--prefix ds] [--style "一句话风格"]
 *
 * Creates: <out>/<name>/{design.md,README.md,tokens,ui,components,icons} + 根 README 索引行。
 * 已存在的文件不会被覆盖；只补缺失文件，便于在已有系统上增量使用。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const TEMPLATES = path.join(__dirname, '..', 'assets', 'scaffold')

function parseArgs(argv) {
  const args = { out: 'design-assets', prefix: 'ds', style: '一句话描述这套视觉风格' }
  const positional = []
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a === '--out') args.out = argv[++i]
    else if (a === '--prefix') args.prefix = argv[++i]
    else if (a === '--style') args.style = argv[++i]
    else positional.push(a)
  }
  args.name = positional[0]
  return args
}

const args = parseArgs(process.argv.slice(2))
if (!args.name) {
  console.error('usage: node scaffold.mjs <name> [--out design-assets] [--prefix ds] [--style "..."]')
  process.exit(1)
}
if (!/^[a-z0-9-]+$/.test(args.name)) {
  console.error(`name must be lowercase-hyphen: got "${args.name}"`)
  process.exit(1)
}

const root = path.resolve(process.cwd(), args.out, args.name)
const created = []
const skipped = []

function writeIfMissing(rel, content) {
  const target = path.join(root, rel)
  if (fs.existsSync(target)) { skipped.push(rel); return }
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, content)
  created.push(rel)
}

function readTemplate(rel) {
  const p = path.join(TEMPLATES, rel)
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : ''
}

const vars = {
  NAME: args.name,
  TITLE: args.name.charAt(0).toUpperCase() + args.name.slice(1),
  PREFIX: args.prefix,
  STYLE: args.style,
}

function fill(text) {
  return text.replace(/\{\{(\w+)\}\}/g, (_, k) => vars[k] ?? '')
}

// skeleton dirs + placeholder files
writeIfMissing('tokens/tokens.css', fill(readTemplate('tokens/tokens.css')))
writeIfMissing('tokens/tokens.json', fill(readTemplate('tokens/tokens.json')))
writeIfMissing('tokens/tailwind.css', fill(readTemplate('tokens/tailwind.css')))
writeIfMissing('ui/base.css', fill(readTemplate('ui/base.css')))
writeIfMissing('ui/elements.css', fill(readTemplate('ui/elements.css')))
writeIfMissing('ui/preview.html', fill(readTemplate('ui/preview.html')))
writeIfMissing('design.md', fill(readTemplate('design.md')))
writeIfMissing('README.md', fill(readTemplate('README.md')))
writeIfMissing('components/README.md', fill(readTemplate('components/README.md')))
writeIfMissing('components/react/index.ts', '// Export components here.\nexport {}\n')
writeIfMissing('icons/manifest.json', JSON.stringify({ $meta: { name: `${vars.TITLE} Icons`, count: 0 }, icons: [] }, null, 2) + '\n')
writeIfMissing('icons/icon-nodes.ts', 'export const ICON_NODES = {} as const\nexport type IconName = keyof typeof ICON_NODES\n')
writeIfMissing('icons/LICENSE-lucide.txt', fill(readTemplate('icons/LICENSE-lucide.txt')))
fs.mkdirSync(path.join(root, 'icons/svg'), { recursive: true })

// root index (design-assets/README.md)
const indexPath = path.resolve(process.cwd(), args.out, 'README.md')
if (fs.existsSync(indexPath)) {
  let s = fs.readFileSync(indexPath, 'utf8')
  const row = `| \`${args.name}/\` | ${vars.TITLE} | ${vars.STYLE} | 可用 |`
  if (!s.includes(`\`${args.name}/\``)) {
    s = s.replace(/(\| --- \| --- \| --- \| --- \|\n)/, `$1${row}\n`)
    fs.writeFileSync(indexPath, s)
  }
} else {
  fs.mkdirSync(path.dirname(indexPath), { recursive: true })
  fs.writeFileSync(indexPath, `# Design Assets\n\n| 目录 | 名称 | 风格 | 状态 |\n| --- | --- | --- | --- |\n| \`${args.name}/\` | ${vars.TITLE} | ${args.style} | 可用 |\n`)
  created.push('README.md (index)')
}

console.log(`created ${created.length} file(s) in ${root}${skipped.length ? `, skipped ${skipped.length} existing` : ''}`)
for (const f of created) console.log('  +', f)
