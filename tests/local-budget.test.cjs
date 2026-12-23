const test = require('node:test')
const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const script = require.resolve('../scripts/local-budget.cjs')
const { budget } = require(script)

const host = { cores: 8, idle: 0.6, pressure: 'normal' }
const paused = { launch: 0, local_cpu_workers: 0 }

test('new assignments already fit the available slots', () => {
  assert.deepEqual(budget(5, 2, host), { launch: 5, local_cpu_workers: 3 })
  assert.deepEqual(budget(0, 2, host), { launch: 0, local_cpu_workers: 3 })
})

test('a memory warning shrinks the whole wave, including active children', () => {
  const warning = { ...host, pressure: 'warning' }
  assert.deepEqual(budget(3, 0, warning), { launch: 2, local_cpu_workers: 0 })
  assert.deepEqual(budget(2, 1, warning), { launch: 1, local_cpu_workers: 0 })
  assert.deepEqual(budget(1, 2, warning), paused)
  assert.equal(budget(1, 2, host).launch, 1)
})

test('the CPU reserve limits local jobs separately from agent launches', () => {
  assert.deepEqual(budget(4, 0, { ...host, idle: 0.2 }), { launch: 4, local_cpu_workers: 0 })
  assert.deepEqual(budget(4, 0, { ...host, idle: 0.1 }), { launch: 2, local_cpu_workers: 0 })
  assert.deepEqual(budget(4, 0, { ...host, idle: 0 }), paused)
})

test('known stop signals take priority over missing telemetry', () => {
  assert.deepEqual(budget(4, 0, { idle: null, pressure: 'critical' }), paused)
  assert.deepEqual(budget(4, 0, { idle: 0, pressure: 'unknown' }), paused)
  for (const missing of [{ idle: null }, { cores: null }, { pressure: 'unknown' }]) {
    assert.deepEqual(budget(4, 0, { ...host, ...missing }), {
      launch: 'incremental', local_cpu_workers: 0
    })
  }
})

test('higher pressure never increases concurrency across simulated hosts', () => {
  for (const cores of [2, 4, 8, 16, 32]) {
    for (const active of [0, 1, 3, 8]) {
      for (const ready of [0, 1, 2, 3, 9, 16]) {
        for (const idle of [0, 0.02, 0.1, 0.19, 0.2, 0.35, 0.6, 0.75, 0.9, 1]) {
          const at = pressure => budget(ready, active, { cores, idle, pressure })
          const normal = at('normal')
          const warning = at('warning')
          assert.deepEqual(at('critical'), paused)
          assert.ok(0 <= warning.launch && warning.launch <= normal.launch && normal.launch <= ready)
          assert.equal(warning.local_cpu_workers, 0)
          assert.ok(normal.local_cpu_workers >= 0)
          assert.ok(normal.local_cpu_workers <= cores * Math.max(0, idle - 0.2))
        }
      }
    }
  }
})

function run(...args) {
  return spawnSync(process.execPath, [script, ...args], { encoding: 'utf8', timeout: 10000 })
}

test('CLI rejects missing, extra, negative, fractional or unsafe counts', () => {
  for (const args of [['1'], ['1', '2', '3'], ['-1', '0'], ['1', '0.5'], ['9007199254740992', '0']]) {
    const result = run(...args)
    assert.equal(result.status, 1)
    assert.match(result.stderr, /NEW ACTIVE/)
    assert.equal(result.stdout, '')
  }
})

test('CLI returns a JSON decision for a live host snapshot', () => {
  const result = run('3', '1')
  assert.equal(result.status, 0, result.stderr)
  const { launch, local_cpu_workers, pressure } = JSON.parse(result.stdout)
  assert.ok(['normal', 'warning', 'critical', 'unknown'].includes(pressure))
  assert.ok(['incremental', 0, 1, 2, 3].includes(launch))
  assert.ok(Number.isInteger(local_cpu_workers) && local_cpu_workers >= 0)
})
