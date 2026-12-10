import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = new URL('../', import.meta.url)
const read = path => readFileSync(new URL(path, root), 'utf8')
const write = (path, value) => writeFileSync(new URL(path, root), value)
const { hosted, dataCentre, rogueFleet, separateRoutes, quantum, mobility } =
  JSON.parse(read('docs/published-evidence.json'))
const hostedExtract = read('docs/hosted-verification-extract.txt')
const files = [...read('docs/EVIDENCE-REGISTER.md').matchAll(/^\| ([\w.-]+\.pdf) \| `([a-f0-9]{64})` \|$/gm)]
assert.equal(files.length, 13, 'Expected all entries in the public PDF register')
for (const [, file, digest] of files) {
  const bytes = readFileSync(new URL(`evidence/${file}`, root))
  assert.equal(createHash('sha256').update(bytes).digest('hex'), digest, file)
}
assert.equal(hosted.result, 'success')
assert.ok(/^[a-f0-9]{40}$/.test(hosted.commit))
assert.ok(hostedExtract.includes(`run ${hosted.run} / ${hosted.commit}`))
assert.ok(hostedExtract.includes('GitHub Actions conclusion: success'))
assert.ok(hostedExtract.includes(`Test Files  ${hosted.unitFiles} passed`))
assert.ok(hostedExtract.includes(`Tests  ${hosted.unitTests} passed`))
assert.ok(hostedExtract.includes('HOSTED_VERIFY_STAGE=firestore-integration'))
assert.ok(hostedExtract.includes('HOSTED_VERIFY_RESULT=PASS'))
if (hosted.integrationTests !== null) {
  assert.ok(hostedExtract.includes(`Integration Tests  ${hosted.integrationTests} passed`),
    'An explicit full-suite hosted result is required')
}
assert.equal(dataCentre.executions, dataCentre.receipts)
assert.equal(dataCentre.rows, dataCentre.assets * dataCentre.days)
assert.ok(dataCentre.verified <= dataCentre.assets)
assert.equal(separateRoutes.attempts, separateRoutes.denied + separateRoutes.executions)
assert.equal(quantum.cases, quantum.withdrawnRequests + quantum.permittedOnce)

const fmt = value => value.toLocaleString('en-AU', { maximumFractionDigits: 3 })
const metrics = items => [
  '      <dl class="metrics">',
  ...items.map(([value, label]) => `        <div><dt>${label}</dt><dd>${typeof value === 'number' ? fmt(value) : value}</dd></div>`),
  '      </dl>',
].join('\n')

const data = dataCentre
const estimates = [
  [`A$${fmt(Math.round(data.idleKwh * data.audPerKwh))}`, 'Modelled electricity-cost exposure'],
  [`${(data.idleKwh * data.kgPerKwh / 1000).toLocaleString('en-AU', {maximumFractionDigits: 1})} t`, 'Modelled CO₂-e exposure'],
]
const unit = [
  [hosted.unitTests, 'Unit tests passed'],
  [hosted.unitFiles, 'Unit test files verified'],
]
const integration = [
  ...(hosted.integrationTests === null ? [] : [[hosted.integrationTests, 'Firestore integration tests passed']]),
  [hosted.integrationFiles, 'Firestore integration test files in the passing suite'],
]
const blocks = {
  execution: metrics([
    [data.executions, 'Authorised effective executions'], [data.receipts, 'Durable execution receipts'],
    [data.duplicates, 'Duplicate effective executions'], [data.unresolved, 'Unresolved executions'],
  ]),
  rogue: metrics([
    [rogueFleet.agents, 'Simulated AI agents'], [rogueFleet.commands, 'Commands processed'],
    [rogueFleet.unauthorised, 'Unauthorised effective executions'], [rogueFleet.duplicates, 'Duplicate effective executions'],
    [rogueFleet.crashes, 'Injected mid-transaction crashes recovered'],
  ]),
  routes: metrics([
    [separateRoutes.routes, 'Distinct request routes'], [separateRoutes.attempts, 'Command attempts'],
    [separateRoutes.denied, 'Prohibited commands denied'], [separateRoutes.executions, 'Authorised effective executions'],
    [separateRoutes.unauthorised, 'Unauthorised effective executions'], [separateRoutes.duplicates, 'Duplicate effective executions'],
  ]),
  quantum: metrics([
    [`${quantum.passed}/${quantum.cases}`, 'Normal simulation cases passed'],
    [`${quantum.withdrawnEffects}/${quantum.withdrawnRequests}`, 'Effects after permission was withdrawn'],
    [quantum.permittedOnce, 'Permitted requests executed once'],
    [quantum.replaysWithoutCalls, 'Completed replays with zero connector calls'],
    [quantum.deliberateBypassDetected, 'Deliberate bypass detected in a separate control case'],
  ]),
  assessment: metrics([
    [data.assets, 'Infrastructure assets assessed'], [data.verified, 'Infrastructure assets verified'],
    [`${(100 * data.verified / data.assets).toFixed(2)}%`, 'Verification rate'],
    [data.rows, 'Evidence rows processed'], [`${data.days} days`, 'Assessment baseline'],
  ]),
  exposure: metrics(estimates),
  mobility: [
    `      <h4>${fmt(mobility.smallServices)}-service scenario</h4>`,
    metrics([[`${fmt(mobility.smallUnusedGb)} GB`, 'Verified unused allocation'], [mobility.smallExecutions, 'Controlled executions with receipts']]),
    `      <h4>${fmt(mobility.largeServices)}-service scenario</h4>`,
    metrics([[`${fmt(mobility.largeUnusedGb)} GB`, 'Verified unused allocation'], [mobility.largeExecutions, 'Controlled executions with receipts']]),
  ].join('\n'),
  hosted: [
    metrics([...unit, ...integration, [hosted.checks.length, 'Hosted verification jobs passed']]),
    `      <p>GitHub Actions verified the main build on ${hosted.date} (Sydney time). ${hosted.integrationTests === null ? 'The retained hosted output confirms the Firestore suite passed. It does not expose a full per-test total.' : 'The Firestore suite ran separately on a hosted emulator.'}</p>`,
  ].join('\n'),
}

function render(path, replacements) {
  const source = read(path)
  let rendered = source
  for (const [id, block] of Object.entries(replacements)) {
    const start = `<!-- evidence:${id}:start -->`
    const end = `<!-- evidence:${id}:end -->`
    assert.equal(rendered.split(start).length, 2, `Missing or duplicated ${id} start marker`)
    assert.equal(rendered.split(end).length, 2, `Missing or duplicated ${id} end marker`)
    const before = rendered.indexOf(start) + start.length
    const after = rendered.indexOf(end)
    assert.ok(after > before)
    rendered = rendered.slice(0, before) + '\n' + block + '\n      ' + rendered.slice(after)
  }
  if (process.argv.includes('--write')) write(path, rendered)
  else assert.equal(rendered, source, `${path} is stale. Run node scripts/publish-evidence.mjs --write`)
}

const runUrl = `https://github.com/jarrydthamer/keelo-os/actions/runs/${hosted.run}`
const evidence = [
  `      <p>Main build verified on <strong>${hosted.date}</strong> (Sydney time).</p>`,
  `      <p>Source commit <code>${hosted.commit}</code></p>`,
  `      <p>GitHub Actions run <code>${hosted.run}</code></p>`,
  metrics([...unit, ...integration]),
  '      <h2>Completed hosted gates</h2>',
  '      <ul>',
  ...hosted.checks.map(check => `        <li>${check} passed</li>`),
  '      </ul>',
  '      <p>Architecture checks covered the build, type checks and package boundaries. The separate-route denial proof and its evidence verification also passed.</p>',
  `      <p><a href="${runUrl}">Open the hosted verification run (repository access required)</a></p>`,
].join('\n')
render('proofs.html', blocks)
render('evidence/build-verification.html', { provenance: evidence })

for (const file of ['proofs.html', 'operational-impact.html', 'evidence/build-verification.html']) {
  for (const [, pathname] of read(file).matchAll(/href="([^"#?]+)(?:#[^"]*)?"/g)) {
    if (/^[a-z]+:/i.test(pathname) || pathname === '/') continue
    const target = resolve('/', pathname.startsWith('/') ? pathname : resolve('/', file, '..', pathname))
    const path = target.slice(1) + (target.includes('.') ? '' : '.html')
    assert.doesNotThrow(() => readFileSync(new URL(path, root)), `Missing evidence or navigation target ${pathname} in ${file}`)
  }
}
