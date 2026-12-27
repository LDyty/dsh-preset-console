import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { PresetConsole, PresetConsoleError } from '../src/console.js'
import { getExcludedSkills } from '../src/spec.js'

const STANDARD = `- id: persona
  name: '@deepseek-ai/dsh-persona'
  config:
    prefix: You are a coding agent.
- id: tool-web
  name: '@deepseek-ai/dsh-tool-web'
- id: windows-only
  name: '@deepseek-ai/dsh-tool-pwsh'
  disabled: !!js process.platform === 'win32'
- id: tool-skill
  name: '@deepseek-ai/dsh-tool-skill'
  config:
    excludedSkills: [alpha]
`

async function fixture(t) {
  const home = await mkdtemp(join(tmpdir(), 'dsh-preset-console-'))
  t.after(() => rm(home, { recursive: true, force: true }))
  const roster = new Map([
    ['standard', { id: 'standard', name: 'Standard', description: 'built in', order: 1 }],
  ])
  const registered = []
  const disposeCalls = []
  const liveAgents = []
  const recomposed = []
  let scopeDisposed = 0
  const skills = {
    async list(options) {
      assert.equal(options.scope, 'scope:standard')
      return [
        { name: 'zeta', description: 'z', source: 'custom', provider: 'filesystem', invocation: { modelInvocable: true, userInvocable: true } },
        { name: 'hidden', invocation: { modelInvocable: false, userInvocable: true } },
        { name: 'alpha', description: 'a', source: 'user-dsh', provider: 'filesystem', invocation: { modelInvocable: true, userInvocable: true } },
      ]
    },
  }
  const presetTools = [
    {
      name: 'compress',
      description: 'Compress history',
      parameters: { type: 'object', properties: {}, additionalProperties: false },
    },
    {
      name: 'job_output',
      description: 'Read job output',
      parameters: {
        type: 'object',
        properties: {
          job_id: { type: 'string', description: 'Job id' },
          wait: { type: 'boolean', description: 'Wait for completion' },
        },
        required: ['job_id'],
        additionalProperties: false,
      },
    },
  ]
  const hostTools = {
    getAll(scope) {
      if (scope !== undefined) return presetTools
      return [
        { name: 'compress', description: 'Compress history' },
        { name: 'claim_files', description: 'Claim files' },
      ]
    },
  }
  const loader = {
    async import(name) {
      if (name === '@deepseek-ai/dsh-tool-web') {
        return {
          Config: {
            type: 'object',
            dict: {
              fetch: { type: 'boolean', meta: { default: true } },
              searchTimeoutMs: { type: 'number', meta: { min: 1000, default: 60000 } },
              mode: { type: 'union', list: [{ type: 'const', value: 'fast' }, { type: 'const', value: 'full' }], meta: { default: 'fast' } },
            },
          },
        }
      }
      if (name === '@deepseek-ai/dsh-no-config') return {}
      throw new Error(`module not found: ${name}`)
    },
    unwrapExports(namespace) {
      return namespace?.default ?? namespace
    },
  }
  const systemPrompt = {
    async assemble() {
      return {
        sections: [
          { name: 'harness:identity', order: -1000, text: 'You are an AI agent powered by DeepSeek Harness.' },
          { name: 'context-decay:guidance', order: 450, text: 'Use compress.' },
        ],
      }
    },
  }
  const ctx = {
    logger: { warn() {}, error() {} },
    get(name) {
      if (name === 'profileContext') return { home }
      if (name === 'skills') return skills
      if (name === 'tools') return hostTools
      if (name === 'loader') return loader
      if (name === 'systemPrompt') return systemPrompt
      if (name === 'cuaInputPreference') return {}
      if (name === 'agents') return { list: () => liveAgents }
      return undefined
    },
    agentPresets: {
      defaultId: 'standard',
      composedPreset(ctx) {
        return ctx?.currentPreset ?? 'standard'
      },
      async list() {
        return [...roster.values()].map(entry => ({
          id: entry.id,
          name: entry.name,
          description: entry.description,
          order: entry.order,
        }))
      },
      async readDocument(id) {
        if (id !== 'standard' && !roster.has(id)) {
          const error = new Error(`Unknown agent preset: ${id}`)
          error.code = 'agent-preset/not-found'
          throw error
        }
        return { agentPreset: id, content: STANDARD, name: 'Standard', description: 'built in' }
      },
      async register(definition) {
        if (roster.has(definition.id)) throw new Error(`Duplicate agent preset: ${definition.id}`)
        roster.set(definition.id, definition)
        registered.push(definition)
        let disposed = false
        const dispose = async () => {
          if (disposed) return
          disposed = true
          disposeCalls.push(definition.id)
          roster.delete(definition.id)
        }
        return dispose
      },
      async acquireScope(id) {
        if (!roster.has(id)) {
          const error = new Error(`Unknown agent preset: ${id}`)
          error.code = 'agent-preset/not-found'
          throw error
        }
        return {
          key: `scope:${id}`,
          async [Symbol.asyncDispose]() { scopeDisposed++ },
        }
      },
      async recompose(_ctx, id) {
        recomposed.push(id)
        return { id }
      },
    },
  }
  return {
    home, ctx, roster, registered, disposeCalls, liveAgents, recomposed,
    get scopeDisposed() { return scopeDisposed },
  }
}

function spec(id, extra = {}) {
  return {
    id,
    name: 'My mode',
    description: 'manual',
    order: 100,
    base: 'standard',
    plugins: [
      { id: 'persona', name: '@deepseek-ai/dsh-persona', config: { prefix: 'hello' } },
      { id: 'tool-web', name: '@deepseek-ai/dsh-tool-web' },
    ],
    ...extra,
  }
}

test('template and skill reads preserve expressions and scope filtering', async (t) => {
  const f = await fixture(t)
  const presetConsole = new PresetConsole(f.ctx)
  await presetConsole.init()
  const template = await presetConsole.template('standard')
  assert.equal(template.id, 'standard')
  assert.equal(template.plugins[2].disabled.__jsExpr, "process.platform === 'win32'")
  assert.deepEqual(await presetConsole.skills('standard'), [
    { name: 'alpha', description: 'a', source: 'user-dsh', provider: 'filesystem' },
    { name: 'zeta', description: 'z', source: 'custom', provider: 'filesystem' },
  ])
  assert.equal(f.scopeDisposed, 1)
  await assert.rejects(() => presetConsole.template('missing'), error => error instanceof PresetConsoleError && error.status === 404)
})

test('the virtual full template composes the union and resolves its skills through standard', async (t) => {
  const f = await fixture(t)
  const presetConsole = new PresetConsole(f.ctx)
  const template = await presetConsole.template('__full__')
  assert.equal(template.id, '__full__')
  assert.equal(template.name, '全量基础')
  assert.ok(template.plugins.some(row => row.id === 'tool-web'))
  assert.ok(template.plugins.some(row => row.id === 'persona'))
  assert.ok((await presetConsole.skills('__full__')).some(skill => skill.name === 'zeta'))
})

test('inventory exposes catalog rows, host tools, and host prompt sections', async (t) => {
  const f = await fixture(t)
  const presetConsole = new PresetConsole(f.ctx)
  const inventory = await presetConsole.inventory()
  assert.equal(inventory.catalog.counts.leaves > 0, true)
  assert.deepEqual(inventory.hostTools.items.map(tool => tool.name), ['claim_files', 'compress'])
  assert.equal(inventory.hostPrompt.sections[0].name, 'harness:identity')
  assert.match(inventory.hostPrompt.sections[0].text, /DeepSeek Harness/)
})

test('creates, persists, lists, edits, and deletes custom presets', async (t) => {
  const f = await fixture(t)
  const presetConsole = new PresetConsole(f.ctx)
  await presetConsole.init()
  await presetConsole.addOrUpdate(spec('mine'), true)
  assert.equal(f.registered.length, 1)
  assert.equal(f.registered[0].id, 'mine')
  assert.equal(f.registered[0].plugins[0].config.prefix, 'hello')
  const file = await readFile(join(f.home, 'preset-console', 'presets.json'), 'utf8')
  assert.match(file, /"id": "mine"/)
  let state = await presetConsole.state()
  assert.equal(state.dataFile, join(f.home, 'preset-console', 'presets.json'))
  assert.equal(state.presets.length, 1)
  assert.equal(state.presets[0].id, 'mine')
  assert.equal(state.roster.find(row => row.id === 'mine').name, 'My mode')
  assert.equal(state.roster.find(row => row.id === 'standard').isDefault, true)

  await presetConsole.addOrUpdate(spec('mine', { name: 'Renamed', plugins: [{ id: 'tool-web', name: '@deepseek-ai/dsh-tool-web' }] }), false)
  state = await presetConsole.state()
  assert.equal(state.presets[0].name, 'Renamed')
  assert.equal(state.presets[0].plugins.length, 1)
  assert.equal(f.disposeCalls.length, 1)

  await presetConsole.delete('mine')
  state = await presetConsole.state()
  assert.equal(state.presets.length, 0)
  assert.equal(state.roster.some(row => row.id === 'mine'), false)
  await assert.rejects(() => presetConsole.delete('mine'), error => error.status === 404)
})

test('rejects duplicate ids, built-in collisions, and deleting the default', async (t) => {
  const f = await fixture(t)
  const presetConsole = new PresetConsole(f.ctx)
  await presetConsole.init()
  await presetConsole.addOrUpdate(spec('mine'), true)
  await assert.rejects(() => presetConsole.addOrUpdate(spec('mine'), true), error => error.status === 409)
  await assert.rejects(() => presetConsole.addOrUpdate(spec('standard'), true), error => error.status === 409)
  f.ctx.agentPresets.defaultId = 'mine'
  await assert.rejects(() => presetConsole.delete('mine'), error => error.status === 409)
  f.ctx.agentPresets.defaultId = 'standard'
  await presetConsole.delete('mine')
})

test('rejects dependency conflicts caused by disabling a provider row', async (t) => {
  const f = await fixture(t)
  const presetConsole = new PresetConsole(f.ctx)
  await presetConsole.init()
  await assert.rejects(() => presetConsole.addOrUpdate(spec('mine', {
    plugins: [
      { id: 'pty', name: '@deepseek-ai/dsh-terminal', disabled: true },
      { id: 'persistent-pwsh', name: '@deepseek-ai/dsh-tool-pwsh-persistent' },
    ],
  }), true), error => error instanceof PresetConsoleError && error.status === 422 && /依赖冲突/u.test(error.message))
  assert.equal(f.registered.some(definition => definition.id === 'mine'), false)
})

test('host-provided services suppress dependency conflicts', async (t) => {
  const f = await fixture(t)
  const originalGet = f.ctx.get
  f.ctx.get = name => name === 'compaction' ? {} : originalGet(name)
  const presetConsole = new PresetConsole(f.ctx)
  await presetConsole.init()
  assert.equal((await presetConsole.state()).services.compaction, true)
  await presetConsole.addOrUpdate(spec('mine', {
    plugins: [
      { id: 'compaction-basic', name: '@deepseek-ai/dsh-compaction-basic', disabled: true },
      { id: 'command-compact', name: '@deepseek-ai/dsh-command-compact' },
    ],
  }), true)
  assert.equal(f.registered[0].id, 'mine')
})

test('blocks writes when the store has invalid entries', async (t) => {
  const f = await fixture(t)
  const dir = join(f.home, 'preset-console')
  await mkdir(dir, { recursive: true })
  await writeFile(join(dir, 'presets.json'), JSON.stringify({ presets: [{ id: 'BAD', name: 'x', plugins: [] }] }), 'utf8')
  const presetConsole = new PresetConsole(f.ctx)
  await presetConsole.init()
  const state = await presetConsole.state()
  assert.equal(state.fileErrors.length, 1)
  await assert.rejects(() => presetConsole.addOrUpdate(spec('mine'), true), error => error.status === 409)
})

test('applyLive refreshes only idle matched Agents and reports cold or skipped sessions', async (t) => {
  const f = await fixture(t)
  const presetConsole = new PresetConsole(f.ctx)
  await presetConsole.init()
  await presetConsole.addOrUpdate(spec('mine'), true)
  const idle = { id: 'live-1', status: 'idle', ctx: { currentPreset: 'mine' }, session: { id: 'live-1' } }
  const standard = { id: 'live-2', status: 'idle', ctx: { currentPreset: 'standard' }, session: { id: 'live-2' } }
  f.liveAgents.push(idle, standard)

  const result = await presetConsole.applyLive({ presetIds: ['mine'], sessionIds: ['live-1', 'live-2', 'cold-1'] })
  assert.deepEqual(result.updated, [{ sessionId: 'live-1', presetId: 'mine' }])
  assert.deepEqual(result.notLive, ['cold-1'])
  assert.deepEqual(result.skipped, [{ sessionId: 'live-2', presetId: 'standard' }])
  assert.deepEqual(f.recomposed, ['mine'])

  idle.status = 'running'
  await assert.rejects(
    () => presetConsole.applyLive({ presetIds: ['mine'], sessionIds: ['live-1'] }),
    error => error instanceof PresetConsoleError && error.status === 409,
  )
  assert.deepEqual(f.recomposed, ['mine'])
  await assert.rejects(
    () => presetConsole.applyLive({ presetIds: ['missing'] }),
    error => error instanceof PresetConsoleError && error.status === 404,
  )
})

test('dispose removes every registered preset once', async (t) => {
  const f = await fixture(t)
  const presetConsole = new PresetConsole(f.ctx)
  await presetConsole.init()
  await presetConsole.addOrUpdate(spec('mine'), true)
  await presetConsole.dispose()
  assert.deepEqual(f.disposeCalls, ['mine'])
  assert.equal(f.roster.has('mine'), false)
})

test('a tool filter is stored on the spec and generates one reserved row', async (t) => {
  const f = await fixture(t)
  const presetConsole = new PresetConsole(f.ctx)
  await presetConsole.init()
  const saved = await presetConsole.addOrUpdate(spec('mine', {
    toolFilter: { deny: ['job_output', 'run_code', 'job_output', '  read  '] },
    plugins: [
      { id: 'tool-web', name: '@deepseek-ai/dsh-tool-web' },
      { id: 'preset-console-tool-filter', name: 'dsh-preset-console/tool-filter', config: { deny: ['old'] } },
    ],
  }), true)
  assert.deepEqual(saved.toolFilter, { deny: ['job_output', 'read'] })
  assert.equal(saved.plugins.length, 1)
  const last = f.registered[0].plugins.at(-1)
  assert.deepEqual(last, {
    id: 'preset-console-tool-filter',
    name: 'dsh-preset-console/tool-filter',
    config: { presetId: 'mine', deny: ['job_output', 'read'] },
  })
  const state = await presetConsole.state()
  assert.deepEqual(state.presets[0].toolFilter, { deny: ['job_output', 'read'] })

  await presetConsole.addOrUpdate(spec('mine', { toolFilter: { deny: [] } }), false)
  assert.equal(f.registered[1].plugins.some(row => row.name === 'dsh-preset-console/tool-filter'), false)
})

test('tools() lists preset-visible tools with provenance and parameter rows', async (t) => {
  const f = await fixture(t)
  const presetConsole = new PresetConsole(f.ctx)
  await presetConsole.init()
  const before = f.scopeDisposed
  const result = await presetConsole.tools('standard')
  assert.equal(result.id, 'standard')
  assert.deepEqual(result.items.map(item => item.name), ['compress', 'job_output'])
  assert.equal(result.items.find(item => item.name === 'compress').source, 'host')
  const job = result.items.find(item => item.name === 'job_output')
  assert.equal(job.source, 'preset')
  assert.deepEqual(job.parameterRows.map(row => row.name), ['job_id', 'wait'])
  assert.equal(job.parameterRows[0].required, true)
  assert.equal(job.parameterRows[1].required, undefined)
  assert.equal(f.scopeDisposed, before + 1)
  const full = await presetConsole.tools('__full__')
  assert.equal(full.scopeId, null)
  assert.deepEqual(full.items, [])
  assert.match(full.note, /保存/u)
  assert.equal(f.scopeDisposed, before + 1)
  await assert.rejects(() => presetConsole.tools('missing'), error => error instanceof PresetConsoleError && error.status === 404)
})

test('managed presets expose the CUA runtime tool and denying it hides computer-use', async (t) => {
  const f = await fixture(t)
  const presetConsole = new PresetConsole(f.ctx)
  await presetConsole.init()
  const plugins = [
    { id: 'persona', name: '@deepseek-ai/dsh-persona', config: { prefix: 'x' } },
    { id: 'tool-skill', name: '@deepseek-ai/dsh-tool-skill', config: { excludedSkills: ['alpha'] } },
  ]
  await presetConsole.addOrUpdate(spec('cua-test', { plugins }), true)
  const result = await presetConsole.tools('cua-test')
  const cua = result.items.find(item => item.name === 'cua_run_code')
  assert.ok(cua)
  assert.equal(cua.runtime, true)
  assert.equal(cua.source, 'host')

  const agent = { ctx: { currentPreset: 'cua-test' } }
  assert.equal(presetConsole.deniesAgentTool(agent, 'cua_run_code'), false)
  await presetConsole.addOrUpdate(spec('cua-test', {
    plugins,
    toolFilter: { deny: ['cua_run_code'] },
  }), false)
  assert.equal(presetConsole.deniesAgentTool(agent, 'cua_run_code'), true)
  assert.equal(presetConsole.deniesAgentTool(agent, 'job_output'), false)
  const definition = f.registered[f.registered.length - 1]
  assert.deepEqual(getExcludedSkills(definition.plugins), ['alpha', 'computer-use'])
})

test('pluginSchema() reads Config fields without running validators', async (t) => {
  const f = await fixture(t)
  const presetConsole = new PresetConsole(f.ctx)
  const schema = await presetConsole.pluginSchema('@deepseek-ai/dsh-tool-web')
  assert.equal(schema.status, 'ready')
  assert.deepEqual(schema.fields.map(field => field.name), ['fetch', 'searchTimeoutMs', 'mode'])
  assert.deepEqual(schema.fields[0], { path: ['fetch'], name: 'fetch', type: 'boolean', default: true })
  assert.equal(schema.fields[1].min, 1000)
  assert.deepEqual(schema.fields[2].options, ['fast', 'full'])
  assert.equal(schema.fields[2].type, 'enum')
  assert.equal((await presetConsole.pluginSchema('@deepseek-ai/dsh-no-config')).status, 'absent')
  assert.equal((await presetConsole.pluginSchema('cordis:group')).status, 'builtin')
  assert.equal((await presetConsole.pluginSchema('missing-module')).status, 'error')
  assert.equal((await presetConsole.pluginSchema(schema.name)).status, 'ready')
})
