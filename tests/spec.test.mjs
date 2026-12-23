import test from 'node:test'
import assert from 'node:assert/strict'
import {
  evaluateDisabledCondition, findSkillToolRows, getExcludedSkills, getPersonaPrefix,
  parseEntryListYaml, resolveRowDisabled, setExcludedSkills, setPersonaPrefix, stableStringify,
  validatePluginRows, validateSpec,
} from '../src/spec.js'

const TEMPLATE = `- id: persona
  name: '@deepseek-ai/dsh-persona'
  config:
    prefix: |-
      You are a coding agent.
      切记：时间无上限。
- id: delegation
  name: cordis:group
  group: true
  config:
    - id: tool-subagent
      name: '@deepseek-ai/dsh-tool-subagent'
      config:
        toolName: subagent
      disabled: !!js process.platform === 'win32'
- id: skill-filesystem
  name: '@deepseek-ai/dsh-skill-filesystem'
  config:
    customSkillDirs:
      - !!js process.getBuiltinModule('node:path').join('/x')
- id: tool-skill
  name: '@deepseek-ai/dsh-tool-skill'
  config:
    excludedSkills:
      - alpha
`

test('parses entry YAML with !!js and nested groups', () => {
  const rows = parseEntryListYaml(TEMPLATE)
  assert.equal(rows.length, 4)
  assert.equal(rows[0].id, 'persona')
  assert.match(rows[0].config.prefix, /时间无上限/)
  assert.equal(rows[1].group, true)
  assert.equal(rows[1].config[0].disabled.__jsExpr, "process.platform === 'win32'")
  assert.equal(rows[2].config.customSkillDirs[0].__jsExpr, "process.getBuiltinModule('node:path').join('/x')")
})

test('rejects malformed plugin rows', () => {
  assert.throws(() => validatePluginRows('nope'), /插件列表/)
  assert.throws(() => validatePluginRows([{ name: '' }]), /缺少 name/)
  assert.throws(() => validatePluginRows([{ name: 'x', disabled: 'yes' }]), /布尔值或 !!js/)
  assert.throws(() => validatePluginRows([{ name: 'x', group: true, config: {} }]), /子项必须/)
})

test('reads, replaces, and adds a persona prefix', () => {
  const rows = parseEntryListYaml(TEMPLATE)
  assert.match(getPersonaPrefix(rows), /^You are/)
  setPersonaPrefix(rows, 'new prompt')
  assert.equal(getPersonaPrefix(rows), 'new prompt')
  const added = setPersonaPrefix([{ id: 'time', name: '@deepseek-ai/dsh-time-context' }], 'created')
  assert.equal(added[0].name, '@deepseek-ai/dsh-persona')
  assert.equal(added[0].config.prefix, 'created')
  setPersonaPrefix(added, '')
  assert.equal(getPersonaPrefix(added), '')
})

test('unions and replaces excluded skills across skill rows', () => {
  const rows = parseEntryListYaml(TEMPLATE)
  rows.push({ id: 'second-skill', name: '@deepseek-ai/dsh-tool-skill', config: { excludedSkills: ['beta', 'alpha'] } })
  assert.deepEqual(getExcludedSkills(rows), ['alpha', 'beta'])
  setExcludedSkills(rows, ['beta', 'gamma', 'beta'])
  assert.deepEqual(getExcludedSkills(rows), ['beta', 'gamma'])
  for (const { row } of findSkillToolRows(rows)) assert.deepEqual(row.config.excludedSkills, ['beta', 'gamma'])
})

test('evaluates the common conditional disabled expressions without guessing', () => {
  const env = { platform: 'win32', hasProfileContext: true }
  assert.deepEqual(evaluateDisabledCondition("process.platform === 'win32'", env), { known: true, disabled: true })
  assert.deepEqual(evaluateDisabledCondition("process.platform !== 'win32'", env), { known: true, disabled: false })
  assert.deepEqual(evaluateDisabledCondition("!ctx.get('profileContext')", env), { known: true, disabled: false })
  assert.deepEqual(evaluateDisabledCondition("someRuntimeFlag()", env), { known: false, condition: 'someRuntimeFlag()' })
  assert.deepEqual(resolveRowDisabled({ disabled: undefined }, env), { known: true, disabled: false })
  assert.deepEqual(resolveRowDisabled({ disabled: true }, env), { known: true, disabled: true })
})

test('validates and normalizes a saved preset', () => {
  const spec = validateSpec({
    id: 'mine', name: '  Mine  ', description: '  desc  ', order: '12', base: 'standard',
    plugins: parseEntryListYaml(TEMPLATE),
  })
  assert.equal(spec.id, 'mine')
  assert.equal(spec.name, 'Mine')
  assert.equal(spec.description, 'desc')
  assert.equal(spec.order, 12)
  assert.equal(spec.plugins[1].config[0].id, 'tool-subagent')
  assert.throws(() => validateSpec({ id: 'Mine', name: 'x', plugins: [] }), /ID/)
  assert.throws(() => validateSpec({ id: 'mine', name: '', plugins: [] }), /名称/)
  assert.throws(() => validateSpec({ id: 'mine', name: 'x', order: 'abc', plugins: [] }), /排序/)
})

test('compares objects independent of key order', () => {
  assert.equal(stableStringify({ b: 1, a: { d: 2, c: 3 } }), stableStringify({ a: { c: 3, d: 2 }, b: 1 }))
  assert.notEqual(stableStringify({ a: 1 }), stableStringify({ a: 2 }))
})
