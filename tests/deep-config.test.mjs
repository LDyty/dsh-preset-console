import test from 'node:test'
import assert from 'node:assert/strict'
import {
  normalizeToolFilter, rowKey, stripReservedRows, withToolFilterRow,
} from '../src/rows.js'
import { describeConfigFields, summarizeToolParameters } from '../src/descriptors.js'
import { validateSpec } from '../src/spec.js'

test('tool filter normalization drops run_code, duplicates, and whitespace', () => {
  assert.deepEqual(normalizeToolFilter(undefined), { deny: [] })
  assert.deepEqual(normalizeToolFilter({}), { deny: [] })
  assert.deepEqual(
    normalizeToolFilter({ deny: [' job_list ', 'run_code', 'job_list', 'read'] }),
    { deny: ['job_list', 'read'] },
  )
  assert.deepEqual(normalizeToolFilter(null), { deny: [] })
  assert.throws(() => normalizeToolFilter([]), /对象/)
  assert.throws(() => normalizeToolFilter('x'), /对象/)
  assert.throws(() => normalizeToolFilter({ deny: 'job_list' }), /数组/)
  assert.throws(() => normalizeToolFilter({ deny: ['', 'x'] }), /非空字符串/)
})

test('reserved rows are stripped recursively and rebuilt only when denying tools', () => {
  const rows = [
    { id: 'tool-web', name: '@deepseek-ai/dsh-tool-web' },
    {
      id: 'group',
      name: 'cordis:group',
      group: true,
      config: [
        { id: 'tool-jobs', name: '@deepseek-ai/dsh-tool-jobs' },
        { id: 'preset-console-tool-filter', name: 'dsh-preset-console/tool-filter', config: { deny: ['x'] } },
      ],
    },
    { id: 'custom', name: 'dsh-preset-console/tool-filter', config: { deny: ['y'] } },
  ]
  const stripped = stripReservedRows(rows)
  assert.equal(stripped.length, 2)
  assert.equal(stripped[1].config.length, 1)
  assert.equal(stripped[1].config[0].id, 'tool-jobs')
  assert.equal(rows[1].config.length, 2)

  const filtered = withToolFilterRow(rows, { deny: ['job_output', 'run_code'] }, 'mine')
  assert.equal(filtered.length, 3)
  assert.deepEqual(filtered.at(-1), {
    id: 'preset-console-tool-filter',
    name: 'dsh-preset-console/tool-filter',
    config: { presetId: 'mine', deny: ['job_output'] },
  })
  assert.equal(withToolFilterRow(rows, { deny: [] }, 'mine').length, 2)
})

test('validateSpec keeps toolFilter and strips reserved plugin rows', () => {
  const spec = validateSpec({
    id: 'mine',
    name: 'Mine',
    toolFilter: { deny: ['job_output', 'run_code'] },
    plugins: [
      { id: 'tool-web', name: '@deepseek-ai/dsh-tool-web' },
      { id: 'preset-console-tool-filter', name: 'dsh-preset-console/tool-filter', config: { deny: ['old'] } },
    ],
  })
  assert.deepEqual(spec.toolFilter, { deny: ['job_output'] })
  assert.deepEqual(spec.plugins.map(row => rowKey(row)), ['tool-web|@deepseek-ai/dsh-tool-web'])
  assert.throws(() => validateSpec({ id: 'mine', name: 'x', toolFilter: { deny: 'x' }, plugins: [] }), /工具屏蔽配置无效/)
})

test('config descriptors flatten nested objects and expose enums', () => {
  const schema = {
    type: 'object',
    dict: {
      allowWait: { type: 'boolean', meta: { default: true } },
      reminder: {
        type: 'object',
        meta: { default: {} },
        dict: {
          enabled: { type: 'boolean', meta: { default: false } },
          interval: { type: 'number', meta: { min: 1, max: 99, step: 1, default: 5 } },
        },
      },
      mode: { type: 'union', list: [{ type: 'const', value: 'quiet' }, { type: 'const', value: 'wakeup' }], meta: { default: 'wakeup' } },
      files: { type: 'array', meta: {} },
    },
  }
  const described = describeConfigFields(schema)
  assert.equal(described.supported, true)
  assert.deepEqual(described.fields.map(field => field.name), ['allowWait', 'reminder.enabled', 'reminder.interval', 'mode', 'files'])
  const interval = described.fields.find(field => field.name === 'reminder.interval')
  assert.deepEqual(interval.path, ['reminder', 'interval'])
  assert.equal(interval.type, 'number')
  assert.equal(interval.min, 1)
  assert.equal(interval.max, 99)
  assert.equal(interval.step, 1)
  assert.equal(interval.default, 5)
  assert.deepEqual(described.fields.find(field => field.name === 'mode').options, ['quiet', 'wakeup'])
  assert.equal(describeConfigFields({ type: 'object', dict: {} }).supported, true)
  assert.equal(describeConfigFields(() => {}).supported, false)

  function nativeSchema() {}
  nativeSchema.type = 'object'
  nativeSchema.dict = { allowWait: { type: 'boolean', meta: { default: true } } }
  assert.deepEqual(describeConfigFields(nativeSchema).fields, [
    { path: ['allowWait'], name: 'allowWait', type: 'boolean', default: true },
  ])
})

test('tool parameter summaries preserve required flags and literal options', () => {
  const rows = summarizeToolParameters({
    type: 'object',
    properties: {
      job_id: { type: 'string', description: 'Job id' },
      wait: { type: 'boolean', default: false },
      mode: { type: 'string', enum: ['fast', 'full'] },
    },
    required: ['job_id'],
  })
  assert.deepEqual(rows.map(row => row.name), ['job_id', 'wait', 'mode'])
  assert.equal(rows[0].required, true)
  assert.equal(rows[1].default, false)
  assert.deepEqual(rows[2].options, ['fast', 'full'])
  assert.deepEqual(summarizeToolParameters({ type: 'object' }), [])
})
