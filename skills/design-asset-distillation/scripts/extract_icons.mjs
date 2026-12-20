#!/usr/bin/env node
/**
 * extract_icons.mjs — collect icon candidates from HTML/CSS/JS/JSON/SVG files or a URL.
 *
 * Usage:
 *   node extract_icons.mjs <dir-or-url> --out <candidates.json> [--download-dir <dir>] [--limit 300]
 *
 * Recognizes inline <svg> snippets, local .svg files, and icon-name references such as
 * data-lucide="house", <Icon name="search" />, and lucide icon URLs.
 */
import fs from 'node:fs'
import path from 'node:path'

function parseArgs(argv) {
  const args = { source: '', out: '', downloadDir: '', limit: 300 }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a === '--out') args.out = argv[++i]
    else if (a === '--download-dir') args.downloadDir = argv[++i]
    else if (a === '--limit') args.limit = Number(argv[++i])
    else if (!args.source) args.source = a
    else throw new Error(`unexpected argument: ${a}`)
  }
  return args
}

const args = parseArgs(process.argv.slice(2))
if (!args.source || !args.out) {
  console.error('usage: node extract_icons.mjs <dir-or-url> --out <candidates.json> [--download-dir <dir>]')
  process.exit(2)
}

const TEXT_EXT = new Set(['.html', '.htm', '.css', '.js', '.mjs', '.cjs', '.ts', '.tsx', '.jsx', '.json', '.svg', '.vue', '.svelte'])
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.next', '.cache'])
const names = new Set()
const svgs = new Map()

function addName(name) {
  const n = String(name).trim().toLowerCase()
  if (/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(n) || /^(house|search|menu|x|check|plus|minus|star|heart|info|bell|lock|user|home|folder|file|mail|clock|link|eye|code|play|pause|sun|moon|filter|trash|edit|copy|save|send|upload|download|settings|book|bookmark|image|video|mic|globe|layers|grid|list|tag|flag|share|help|refresh|arrow-[a-z-]+|chevron-[a-z-]+|circle-[a-z-]+|rotate-[a-z0-9-]+|square-[a-z0-9-]+)$/.test(n)) names.add(n)
}

function scanText(text) {
  const patterns = [
    /data-lucide=["']([a-z0-9-]+)["']/gi,
    /<Icon\b[^>]*\bname=["']([a-z0-9-]+)["']/gi,
    /\bname:\s*["']([a-z0-9-]+)["']/gi,
    /lucide(?:-static)?[^"' ]*?([a-z][a-z0-9-]+)\.svg/gi,
    /\bicon(?:Name)?\s*[:=]\s*["']([a-z0-9-]+)["']/gi,
  ]
  for (const re of patterns) for (const m of text.matchAll(re)) addName(m[1])
  const svgRe = /<svg\b[\s\S]*?<\/svg>/gi
  for (const m of text.matchAll(svgRe)) {
    const snippet = m[0]
    if (snippet.length > 40000) continue
    const title = snippet.match(/aria-label=["']([^"']+)["']/i)?.[1] || snippet.match(/data-icon=["']([^"']+)["']/i)?.[1]
    if (title) addName(title)
    if (!svgs.has(snippet)) svgs.set(snippet, { source: 'inline', name: title || 'inline', bytes: snippet.length })
  }
}

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || SKIP_DIRS.has(entry.name)) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, files)
    else if (TEXT_EXT.has(path.extname(entry.name).toLowerCase())) files.push(full)
  }
  return files
}

function download(url) {
  return fetch(url).then(async (res) => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const text = await res.text()
    scanText(text)
    for (const m of text.matchAll(/<link\b[^>]*href=["']([^"']+\.css[^"']*)["']/gi)) {
      const cssUrl = new URL(m[1], url).href
      const css = await fetch(cssUrl)
      if (css.ok) scanText(await css.text())
    }
  })
}

async function main() {
  const source = /^https?:\/\//i.test(args.source) ? args.source : path.resolve(process.cwd(), args.source)
  if (/^https?:\/\//i.test(source)) await download(source)
  else if (fs.statSync(source).isFile()) scanText(fs.readFileSync(source, 'utf8'))
  else for (const f of walk(source)) {
    const text = fs.readFileSync(f, 'utf8')
    scanText(text)
    if (f.toLowerCase().endsWith('.svg')) {
      const base = path.basename(f, '.svg').toLowerCase()
      addName(base)
      if (!svgs.has(text)) svgs.set(text, { source: path.relative(process.cwd(), f), name: base, bytes: text.length })
    }
  }

  const top = Array.from(names).sort().slice(0, Math.max(1, args.limit))
  const inline = Array.from(svgs.entries()).slice(0, Math.max(1, args.limit)).map(([snippet, meta]) => ({ ...meta, svg: snippet }))
  const out = { generated_at: new Date().toISOString(), source, icon_names: top, inline_svgs: inline }
  const outPath = path.resolve(process.cwd(), args.out)
  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + '\n')

  if (args.downloadDir) {
    const dir = path.resolve(process.cwd(), args.downloadDir)
    fs.mkdirSync(dir, { recursive: true })
    inline.forEach((item, i) => {
      const safe = (item.name || `inline-${i}`).replace(/[^a-z0-9-]+/gi, '-').toLowerCase()
      fs.writeFileSync(path.join(dir, `${safe}${i ? `-${i}` : ''}.svg`), item.svg)
    })
  }
  console.log(JSON.stringify({ out: outPath, names: top.length, inline_svgs: inline.length }, null, 2))
}

main().catch((err) => { console.error(err.message); process.exit(1) })
