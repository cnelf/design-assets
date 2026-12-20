#!/usr/bin/env node
/**
 * validate.mjs — validate one design-system directory against the reusable asset contract.
 *
 * Usage:
 *   node validate.mjs <system-dir> [--prefix ds] [--source-name sitor] [--strict]
 *
 * Exit code 0 when there are no errors. Warnings do not fail unless --strict is passed.
 */
import fs from 'node:fs'
import path from 'node:path'

const ICON_EXT = '.svg'
const REQUIRED = [
  'README.md',
  'design.md',
  'tokens/tokens.css',
  'tokens/tokens.json',
  'tokens/tailwind.css',
  'ui/base.css',
  'ui/elements.css',
  'ui/preview.html',
  'components/README.md',
  'components/react/index.ts',
  'icons/manifest.json',
  'icons/icon-nodes.ts',
  'icons/LICENSE-lucide.txt',
]
const REQUIRED_ICON_DIR = 'icons/svg'
const SCAN_EXT = new Set(['.md', '.html', '.json', '.css', '.ts', '.tsx', '.mjs'])
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', 'svg'])
const ALLOWED_SCAN = new Set(['.md', '.html', '.json', '.css', '.ts', '.tsx'])

function parseArgs(argv) {
  const args = { dir: '', prefix: 'ds', sourceName: '', strict: false }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a === '--prefix') args.prefix = argv[++i]
    else if (a === '--source-name') args.sourceName = argv[++i]
    else if (a === '--strict') args.strict = true
    else if (!args.dir) args.dir = a
    else throw new Error(`unexpected argument: ${a}`)
  }
  if (!args.dir) {
    console.error('usage: node validate.mjs <system-dir> [--prefix ds] [--source-name sitor] [--strict]')
    process.exit(2)
  }
  return args
}

const args = parseArgs(process.argv.slice(2))
const root = path.resolve(process.cwd(), args.dir)
const errors = []
const warnings = []

function exists(rel) {
  return fs.existsSync(path.join(root, rel))
}

function read(rel) {
  return fs.readFileSync(path.join(root, rel), 'utf8')
}

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || SKIP_DIRS.has(entry.name)) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, acc)
    else acc.push(full)
  }
  return acc
}

function rel(full) {
  return path.relative(root, full).split(path.sep).join('/')
}

function lineOf(source, needle) {
  const i = source.toLowerCase().indexOf(needle.toLowerCase())
  return i < 0 ? 1 : source.slice(0, i).split('\n').length
}

function checkJson(relPath, data) {
  if (Array.isArray(data) || data === null || typeof data !== 'object') {
    errors.push(`${relPath}: top-level JSON value must be an object`)
    return false
  }
  return true
}

function parseTsObjectKeys(relPath) {
  const text = read(relPath)
  const start = text.indexOf('ICON_NODES')
  if (start < 0) return null
  const open = text.indexOf('{', start)
  if (open < 0) return null
  const tail = text.slice(open + 1)
  const end = tail.search(/\}\s+as\s+const/)
  const body = end >= 0 ? tail.slice(0, end) : tail
  const keys = new Set()
  let depth = 0
  let quote = ''
  let atLineStart = true
  for (let i = 0; i < body.length; i++) {
    const c = body[i]
    if (quote) {
      if (c === '\\') { i++; continue }
      if (c === quote) quote = ''
      continue
    }
    if (c === '"' || c === "'" || c === '`') { quote = c; continue }
    if (c === '{' || c === '[') { depth++; atLineStart = false; continue }
    if (c === '}' || c === ']') { depth--; atLineStart = false; continue }
    if (c === '\n') { atLineStart = true; continue }
    if (depth === 0 && atLineStart) {
      const m = body.slice(i).match(/^\s*['"]([a-z0-9-]+)['"]\s*:/)
      if (m) {
        keys.add(m[1])
        i += m[0].length - 1
        atLineStart = false
      }
    }
  }
  return keys
}

function countClassTokens(text) {
  const rules = text.match(/\.[A-Za-z_][\w-]*/g) || []
  return new Set(rules.map(x => x.slice(1))).size
}

function checkCss(relPath) {
  const text = read(relPath)
  let depth = 0
  let quote = ''
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quote) {
      if (c === '\\') { i++; continue }
      if (c === quote) quote = ''
      continue
    }
    if (c === '"' || c === "'") { quote = c; continue }
    if (c === '/' && text[i + 1] === '*') {
      const end = text.indexOf('*/', i + 2)
      if (end < 0) { errors.push(`${relPath}: unclosed CSS comment`); return }
      i = end + 1
      continue
    }
    if (c === '{') depth++
    else if (c === '}') {
      depth--
      if (depth < 0) { errors.push(`${relPath}: unexpected closing brace`); return }
    }
  }
  if (depth !== 0) errors.push(`${relPath}: unbalanced CSS braces (${depth})`)
  if (quote) errors.push(`${relPath}: unclosed CSS string`)
}

function checkHtml(relPath) {
  const text = read(relPath)
  const opens = (text.match(/<svg\b/gi) || []).length
  const closes = (text.match(/<\/svg\s*>/gi) || []).length
  if (opens !== closes) errors.push(`${relPath}: <svg> balance ${opens} open / ${closes} close`)
  const selfClosing = (text.match(/<svg\b[^>]*\/>/gis) || []).length
  if (selfClosing && opens !== closes) {
    errors.push(`${relPath}: ${selfClosing} self-closing svg tag(s) need explicit close tags`)
  }
  const external = text.match(/<(?:script|link|img)\b[^>]*(?:src|href)\s*=\s*["'](?:https?:)?\/\//gi) || []
  if (external.length) errors.push(`${relPath}: external runtime asset(s) found: ${external.length}`)
  if (/@import\s+url\(\s*["']?https?:/i.test(text)) errors.push(`${relPath}: remote @import found`)
}

function main() {
  if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
    console.error(`not a directory: ${root}`)
    process.exit(1)
  }

  for (const relPath of REQUIRED) {
    if (!exists(relPath)) errors.push(`missing required file: ${relPath}`)
  }
  if (!exists(REQUIRED_ICON_DIR) || !fs.statSync(path.join(root, REQUIRED_ICON_DIR)).isDirectory()) {
    errors.push(`missing required directory: ${REQUIRED_ICON_DIR}`)
  }

  const files = walk(root)
  for (const full of files) {
    const r = rel(full)
    const ext = path.extname(full)
    if (ext === '.json') {
      try { checkJson(r, JSON.parse(fs.readFileSync(full, 'utf8'))) }
      catch (err) { errors.push(`${r}: invalid JSON (${err.message})`) }
    }
    if (ext === '.css') checkCss(r)
    if (ext === '.html') checkHtml(r)
    if (ext === '.svg') {
      const s = fs.readFileSync(full, 'utf8')
      const opens = (s.match(/<svg\b/g) || []).length
      const closes = (s.match(/<\/svg\s*>/g) || []).length
      if (opens !== closes || opens !== 1) errors.push(`${r}: malformed SVG wrapper`)
      if (!/viewBox\s*=\s*["']0 0 24 24["']/.test(s)) warnings.push(`${r}: non-24px viewBox`)
    }
  }

  const scanned = files.filter(f => SKIP_DIRS.has(path.basename(path.dirname(f))) ? false : ALLOWED_SCAN.has(path.extname(f)))
  const brand = args.sourceName.trim()
  const systemName = path.basename(root).toLowerCase()
  const brandIsSystem = brand && brand.toLowerCase() === systemName
  const banned = [
    ...(brand && !brandIsSystem ? [{ label: brand, re: new RegExp(`(?<![\\w-])${brand.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-])`, 'i') }] : []),
    { label: 'bookshelf-', re: /(?<![\w-])bookshelf-/i },
    { label: 'landing-', re: /(?<![\w-])landing-/i },
    { label: 'ls-', re: new RegExp(`(?<![\\w-])${args.prefix === 'ls' ? 'ds' : 'ls'}-`) },
  ]
  for (const full of scanned) {
    const r = rel(full)
    const text = fs.readFileSync(full, 'utf8')
    for (const item of banned) {
      if (!item.re.test(text)) continue
      const line = lineOf(text, item.label)
      const target = item.label.toLowerCase() === brand.toLowerCase() ? errors : warnings
      target.push(`${r}:${line}: source/business residue "${item.label}"`)
    }
  }

  if (exists('design.md')) {
    const d = read('design.md')
    const headings = [...d.matchAll(/^##\s+\d+\.\s+/gm)].length
    if (headings < 14) warnings.push(`design.md: only ${headings} numbered sections (expected 14)`)
    const lines = d.split('\n').length
    if (lines < 250) warnings.push(`design.md: ${lines} lines (expected >= 250)`)
  }

  if (exists('ui/elements.css')) {
    const classes = countClassTokens(read('ui/elements.css'))
    if (classes < 60) warnings.push(`ui/elements.css: only ${classes} class selectors (expected >= 60)`)
  }

  if (exists('components/react/index.ts')) {
    const index = read('components/react/index.ts')
    const exports = [...index.matchAll(/\bexport\s+(?:type\s+)?\{[^}]*\}\s+from\s+['"]\.\/([A-Za-z0-9_-]+)['"]/g)]
      .map(m => m[1])
    if (!exports.length && !/export\s*\{\}/.test(index)) warnings.push('components/react/index.ts: no component exports found')
    for (const name of new Set(exports)) {
      if (!exists(`components/react/${name}.tsx`)) errors.push(`components/react/index.ts: missing module ./${name}.tsx`)
    }
    const tsx = files.filter(f => path.dirname(f) === path.join(root, 'components/react') && f.endsWith('.tsx'))
    const names = new Set(tsx.map(f => path.basename(f, '.tsx')))
    for (const name of names) {
      if (!exports.includes(name)) warnings.push(`components/react/${name}.tsx: not exported from index.ts`)
    }
  }

  let iconNames = []
  if (exists('icons/manifest.json')) {
    try {
      const manifest = JSON.parse(read('icons/manifest.json'))
      if (!Array.isArray(manifest.icons)) errors.push('icons/manifest.json: icons must be an array')
      else iconNames = manifest.icons.map(i => i && i.name).filter(Boolean)
      if (manifest.$meta && typeof manifest.$meta.count === 'number' && manifest.$meta.count !== iconNames.length) {
        errors.push(`icons/manifest.json: count=${manifest.$meta.count} but ${iconNames.length} icons`)
      }
    } catch {}
  }

  if (iconNames.length) {
    const svgFiles = exists(REQUIRED_ICON_DIR)
      ? fs.readdirSync(path.join(root, REQUIRED_ICON_DIR)).filter(f => f.endsWith(ICON_EXT)).map(f => f.slice(0, -ICON_EXT.length))
      : []
    const svgSet = new Set(svgFiles)
    const manifestSet = new Set(iconNames)
    for (const name of manifestSet) if (!svgSet.has(name)) errors.push(`icons/manifest.json: missing svg/${name}.svg`)
    for (const name of svgSet) if (!manifestSet.has(name)) warnings.push(`icons/svg/${name}.svg: not listed in manifest.json`)

    if (exists('icons/icon-nodes.ts')) {
      const keys = parseTsObjectKeys('icons/icon-nodes.ts')
      if (!keys) errors.push('icons/icon-nodes.ts: ICON_NODES object not found')
      else {
        for (const name of manifestSet) if (!keys.has(name)) errors.push(`icons/icon-nodes.ts: missing key "${name}"`)
        for (const name of keys) if (!manifestSet.has(name)) warnings.push(`icons/icon-nodes.ts: extra key "${name}"`)
      }
    }
  } else if (exists('icons/icon-nodes.ts')) {
    const keys = parseTsObjectKeys('icons/icon-nodes.ts')
    if (keys && keys.size === 0 && !/export\s+const\s+ICON_NODES\s*=\s*\{\s*\}/.test(read('icons/icon-nodes.ts'))) {
      warnings.push('icons/icon-nodes.ts: no icon nodes found')
    }
  }

  const problems = [...errors]
  if (args.strict) problems.push(...warnings)
  console.log(`validated ${root}`)
  console.log(`  files: ${files.length}, icons: ${iconNames.length}`)
  for (const w of warnings) console.log(`  warning: ${w}`)
  for (const e of errors) console.log(`  error: ${e}`)
  if (problems.length) {
    console.log(`FAILED (${errors.length} error(s), ${warnings.length} warning(s))`)
    process.exit(1)
  }
  console.log(`OK (0 errors, ${warnings.length} warning(s))`)
}

main()
