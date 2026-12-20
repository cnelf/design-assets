#!/usr/bin/env node
/**
 * rea_capture.mjs — call REA capture-browser-scenario for a URL or an existing scenario JSON.
 *
 * Usage:
 *   node rea_capture.mjs <url|scenario.json> --out <evidence.json>
 *        [--mode launch|connect] [--cdp http://127.0.0.1:9222] [--target-id ID]
 *        [--name route-name] [--wait-ms 4000] [--color light|dark]
 *        [--width 1440] [--height 900] [--executable /path/to/Chrome]
 *        [--capture url,dom,accessibility,screenshot,storage] [--events console,page-errors]
 *        [--detail summary|complete] [--timeout 60000]
 *
 * Requires REA via npx (rea-agents) by default. Set REA_BIN to override the executable.
 */
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync, spawnSync } from 'node:child_process'

const DEFAULTS = {
  capture: ['url', 'dom', 'accessibility', 'screenshot', 'storage'],
  events: ['console', 'page-errors'],
  executable: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
}

function parseArgs(argv) {
  const args = {
    source: '',
    out: '',
    mode: 'launch',
    cdp: 'http://127.0.0.1:9222',
    targetId: '',
    name: '',
    waitMs: 4000,
    color: 'light',
    width: 1440,
    height: 900,
    executable: DEFAULTS.executable,
    capture: [...DEFAULTS.capture],
    events: [...DEFAULTS.events],
    detail: 'summary',
    timeout: 60000,
  }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a === '--out') args.out = argv[++i]
    else if (a === '--mode') args.mode = argv[++i]
    else if (a === '--cdp') args.cdp = argv[++i]
    else if (a === '--target-id') args.targetId = argv[++i]
    else if (a === '--name') args.name = argv[++i]
    else if (a === '--wait-ms') args.waitMs = Number(argv[++i])
    else if (a === '--color') args.color = argv[++i]
    else if (a === '--width') args.width = Number(argv[++i])
    else if (a === '--height') args.height = Number(argv[++i])
    else if (a === '--executable') args.executable = argv[++i]
    else if (a === '--capture') args.capture = argv[++i].split(',').map(s => s.trim()).filter(Boolean)
    else if (a === '--events') args.events = argv[++i].split(',').map(s => s.trim()).filter(Boolean)
    else if (a === '--detail') args.detail = argv[++i]
    else if (a === '--timeout') args.timeout = Number(argv[++i])
    else if (!args.source) args.source = a
    else throw new Error(`unexpected argument: ${a}`)
  }
  return args
}

function slug(input) {
  return input.replace(/^https?:\/\//, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 80) || 'capture'
}

function buildScenario(args, source) {
  const isFile = fs.existsSync(source) && fs.statSync(source).isFile()
  if (isFile) return JSON.parse(fs.readFileSync(source, 'utf8'))

  const url = /^https?:\/\//i.test(source) ? source : `https://${source}`
  const browser = args.mode === 'connect'
    ? { mode: 'connect', cdp_endpoint: args.cdp, target_id: args.targetId }
    : { mode: 'launch', executable_path: args.executable, headless: true }
  if (args.mode === 'connect' && !args.targetId) {
    throw new Error('--target-id is required for --mode connect')
  }
  return {
    browser,
    environment: {
      viewport: { width: args.width, height: args.height, device_scale_factor: 1 },
      locale: 'zh-CN',
      timezone: 'Asia/Shanghai',
      color_scheme: args.color,
      reduced_motion: 'no-preference',
      service_workers: args.mode === 'connect' ? 'allow' : 'allow',
    },
    start_url: { url },
    actions: [
      { step_id: 'goto', action: 'goto', destination: { url }, wait_until: 'load' },
      { step_id: 'settle', action: 'wait_for_timeout', duration_ms: args.waitMs },
    ],
    capture: {
      at_end: args.capture,
      events: args.events,
      limits: { max_events: 300 },
    },
    command_timeout_ms: args.timeout,
  }
}

const args = parseArgs(process.argv.slice(2))
if (!args.source || !args.out) {
  console.error('usage: node rea_capture.mjs <url|scenario.json> --out <evidence.json> [--mode launch|connect] [--cdp URL] [--target-id ID]')
  process.exit(2)
}

const out = path.resolve(process.cwd(), args.out)
fs.mkdirSync(path.dirname(out), { recursive: true })
if (fs.existsSync(out)) fs.rmSync(out)

const scenario = buildScenario(args, args.source)
const scenarioPath = path.join(path.dirname(out), `.scenario-${args.name || slug(args.source)}.json`)
fs.writeFileSync(scenarioPath, JSON.stringify(scenario, null, 2) + '\n')

const reaBin = process.env.REA_BIN || 'npx'
const reaArgs = process.env.REA_BIN
  ? ['capture-browser-scenario', scenarioPath, '--detail', args.detail, '--evidence_output', out]
  : ['-y', 'rea-agents@latest', 'capture-browser-scenario', scenarioPath, '--detail', args.detail, '--evidence_output', out]

const result = spawnSync(reaBin, reaArgs, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 20 * 1024 * 1024 })
if (result.status !== 0) {
  console.error(result.stderr || result.stdout || `REA exited with ${result.status}`)
  process.exit(result.status || 1)
}

if (!fs.existsSync(out)) {
  console.error(`REA returned without evidence file: ${out}`)
  process.exit(1)
}

let summary = { bytes: fs.statSync(out).size, scenario: scenarioPath }
try {
  const ev = JSON.parse(fs.readFileSync(out, 'utf8'))
  const record = ev.records?.[0]
  summary = {
    bytes: summary.bytes,
    scenario: scenarioPath,
    evidence_format: ev.evidence_format,
    records: ev.records?.length ?? 0,
    completeness: record?.normalized_result?.completeness?.status,
    missing: record?.normalized_result?.completeness?.missing_sections || [],
    events: record?.normalized_result?.events?.items?.length ?? 0,
  }
} catch {}

console.log(JSON.stringify(summary, null, 2))
