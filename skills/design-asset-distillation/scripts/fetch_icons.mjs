#!/usr/bin/env node
/**
 * fetch_icons.mjs — 从 lucide-static 取图标子集，生成 svg/ + icon-nodes.ts + manifest.json + LICENSE。
 *
 * Usage:
 *   node fetch_icons.mjs --out <system-dir>/icons --names house,book-open,search [--keep-default]
 *   node fetch_icons.mjs --out ... --list <file with one name per line>
 *
 * Requires: network, npm pack lucide-static (cached under /tmp/design-asset-distillation/lucide).
 * --keep-default: 在传入 names 基础上并入 DEFAULT_NAMES（约 80 个常用导航/操作图标）。
 */
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'

const DEFAULT_NAMES = `house book-open book library layout-grid compass clock calendar flame map-pin user settings search bell menu ellipsis
plus minus check x chevron-down chevron-up chevron-left chevron-right arrow-left arrow-right arrow-up arrow-down
external-link link share-2 copy pencil trash-2 download upload filter sliders-horizontal refresh-cw rotate-ccw
eye eye-off lock unlock save send image video mic headphones play pause volume-2
highlighter pen-line eraser bookmark notebook-pen graduation-cap file-text folder
info circle-alert circle-check circle-x loader-circle sparkles star heart lightbulb
sun moon monitor smartphone panel-left command keyboard globe code terminal database credit-card gift mail`.split(/\s+/)

function parseArgs(argv) {
  const args = { out: '', names: [], keepDefault: false, clear: false, prefix: 'ds' }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a === '--out') args.out = argv[++i]
    else if (a === '--names') args.names.push(...argv[++i].split(','))
    else if (a === '--list') args.names.push(...fs.readFileSync(argv[++i], 'utf8').split(/\r?\n/).map(s => s.trim()).filter(Boolean))
    else if (a === '--keep-default') args.keepDefault = true
    else if (a === '--clear') args.clear = true
    else if (a === '--prefix') args.prefix = argv[++i]
  }
  return args
}

const args = parseArgs(process.argv.slice(2))
if (!args.out) { console.error('usage: node fetch_icons.mjs --out <dir> --names a,b,c [--prefix ds]'); process.exit(1) }

const CACHE = '/tmp/design-asset-distillation/lucide'
function ensureLucide() {
  if (fs.existsSync(path.join(CACHE, 'package', 'icon-nodes.json'))) return
  fs.mkdirSync(CACHE, { recursive: true })
  const tgz = execFileSync('npm', ['pack', 'lucide-static', '--silent'], { cwd: CACHE, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim().split('\n').pop()
  execFileSync('tar', ['xzf', tgz], { cwd: CACHE })
}
ensureLucide()

const PKG = path.join(CACHE, 'package')
const nodes = JSON.parse(fs.readFileSync(path.join(PKG, 'icon-nodes.json'), 'utf8'))
const tags = JSON.parse(fs.readFileSync(path.join(PKG, 'tags.json'), 'utf8'))
const wanted = args.keepDefault ? [...new Set([...DEFAULT_NAMES, ...args.names])] : [...new Set(args.names)]
const known = wanted.filter(n => nodes[n])
const unknown = wanted.filter(n => !nodes[n])
if (unknown.length) console.warn('not in lucide-static (skipped):', unknown.join(', '))
if (!known.length) { console.error('no valid icon names'); process.exit(1) }

const out = path.resolve(args.out)
const svgDir = path.join(out, 'svg')
if (args.clear && fs.existsSync(svgDir)) fs.rmSync(svgDir, { recursive: true, force: true })
fs.mkdirSync(svgDir, { recursive: true })

const allowed = new Set(['path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'ellipse'])

let ts = `// Generated from lucide-static — ISC License, see ../LICENSE-lucide.txt\n`
ts += `// Node data for the ${known.length}-icon subset. Element tuples: [tag, attrs].\n`
ts += `export const ICON_NODES = {\n`
const manifestIcons = []
for (const name of known) {
  let raw = fs.readFileSync(path.join(PKG, 'icons', `${name}.svg`), 'utf8')
  raw = raw.replace(new RegExp(`\\s*class="lucide lucide-${name}"\\n`), '\n')
  raw = raw.replace(/stroke-width="2"/, 'stroke-width="1.75"')
  fs.writeFileSync(path.join(svgDir, `${name}.svg`), raw)

  const children = nodes[name].filter(([t]) => allowed.has(t)).map(([t, a]) => [t, Object.fromEntries(Object.entries(a).filter(([k]) => k !== 'key').map(([k, v]) => [k, String(v)]))])
  ts += `  '${name}': ${JSON.stringify(children)},\n`
  manifestIcons.push({ name, tags: (tags[name] || []).slice(0, 6) })
}
ts += `} as const\n\nexport type IconName = keyof typeof ICON_NODES\n`
fs.writeFileSync(path.join(out, 'icon-nodes.ts'), ts)
fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify({
  $meta: { name: 'Design System Icons', source: 'lucide-static', license: 'ISC', count: known.length, strokeWidth: 1.75, sizes: [14, 17, 19, 26] },
  icons: manifestIcons,
}, null, 2) + '\n')
fs.copyFileSync(path.join(PKG, 'LICENSE'), path.join(out, 'LICENSE-lucide.txt'))
console.log(`wrote ${known.length} icons to ${out}`)
