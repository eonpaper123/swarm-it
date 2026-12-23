// Read-only host snapshot. NEW is already limited by ready work and session slots.
const os = require('node:os')
const { readFileSync } = require('node:fs')
const { execFileSync } = require('node:child_process')
const { setTimeout: wait } = require('node:timers/promises')

function sample(read) {
  try { return read() } catch { return null }
}

function cpuTimes() {
  const totals = { idle: 0, total: 0 }
  for (const { times } of os.cpus()) {
    totals.idle += times.idle
    totals.total += Object.values(times).reduce((a, b) => a + b, 0)
  }
  return totals
}

function query(command, args) {
  return sample(() => execFileSync(command, args, {
    encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 2000
  }).trim())
}

function memory() {
  let ratio
  if (os.platform() === 'darwin') {
    const level = query('/usr/sbin/sysctl', ['-n', 'kern.memorystatus_vm_pressure_level'])
    const pressure = { 1: 'normal', 2: 'warning', 4: 'critical' }[level]
    if (pressure) return { pressure, source: 'system' }
    // In restricted sessions this percentage is an approximation, not a kernel alert.
    const summary = query('/usr/bin/memory_pressure', ['-Q'])
    ratio = Number(summary?.match(/free percentage:\s*(\d+)%/i)?.[1]) / 100
  } else if (os.platform() === 'linux') {
    const info = sample(() => readFileSync('/proc/meminfo', 'utf8'))
    const host = sample(() => Number(info?.match(/MemAvailable:\s*(\d+)/)?.[1]) * 1024 / os.totalmem())
    const limit = sample(() => process.constrainedMemory?.())
    const container = limit > 0 ? sample(() => process.availableMemory?.() / limit) : null
    const available = [host, container].filter(x => Number.isFinite(x) && x >= 0 && x <= 1)
    ratio = available.length ? Math.min(...available) : NaN
  } else {
    ratio = os.freemem() / os.totalmem()
  }
  if (!(ratio >= 0 && ratio <= 1)) return { pressure: 'unknown', source: 'unavailable' }
  const warning = os.platform() === 'darwin' ? 0.35 : 0.2
  const pressure = ratio < 0.1 ? 'critical' : ratio < warning ? 'warning' : 'normal'
  return { pressure, source: 'estimate', available_pct: Math.round(ratio * 100) }
}

function budget(ready, active, { cores, idle, pressure }) {
  const reserve = 0.20
  if (pressure === 'critical' || idle === 0) return { launch: 0, local_cpu_workers: 0 }
  if (!Number.isFinite(idle) || pressure === 'unknown' || !cores) {
    return { launch: 'incremental', local_cpu_workers: 0 }
  }
  // Scale the total before deducting active children, so refills respect pressure.
  const fraction = Math.min(1, idle / reserve) * (pressure === 'warning' ? 0.5 : 1)
  const target = Math.ceil((ready + active) * fraction)
  const workers = pressure === 'normal' ? Math.floor(cores * Math.max(0, idle - reserve)) : 0
  return { launch: Math.max(0, Math.min(ready, target - active)), local_cpu_workers: workers }
}

async function main() {
  const args = process.argv.slice(2)
  if (args.length !== 2 || args.some(x => !/^\d+$/.test(x) || !Number.isSafeInteger(Number(x)))) {
    throw new Error('Usage: node local-budget.cjs NEW ACTIVE')
  }
  const [ready, active] = args.map(Number)
  const cores = sample(() => os.availableParallelism?.() || os.cpus().length)
  const before = sample(cpuTimes)
  await wait(750)
  const after = sample(cpuTimes)
  const delta = after?.total - before?.total
  const ratio = delta > 0 ? (after.idle - before.idle) / delta : NaN
  const idle = ratio >= 0 && ratio <= 1 ? ratio : null
  const host = { cores, idle, ...(sample(memory) || { pressure: 'unknown', source: 'unavailable' }) }
  const result = budget(ready, active, host)
  console.log(JSON.stringify({ ...host, ...result }))
}

module.exports = { budget }
if (require.main === module) main().catch(error => { console.error(error.message); process.exitCode = 1 })
