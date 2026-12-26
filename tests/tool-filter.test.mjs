import test from 'node:test'
import assert from 'node:assert/strict'
import * as ToolFilter from '../src/tool-filter.js'

function harness() {
  const listeners = new Map()
  const cleanups = []
  let currentPreset = 'mine'
  const agents = new Map()
  const agentPresets = {
    composedPreset(ctx) {
      return ctx.currentPreset ?? currentPreset
    },
  }
  const ctx = {
    logger: { warn() {} },
    get(name) {
      if (name === 'agents') return { get: id => agents.get(id) }
      if (name === 'agentPresets') return agentPresets
      return undefined
    },
    on(name, listener) {
      const list = listeners.get(name) ?? []
      list.push(listener)
      listeners.set(name, list)
      return () => {}
    },
    effect(factory) {
      cleanups.push(factory())
    },
  }
  const emit = (name, ...args) => {
    for (const listener of listeners.get(name) ?? []) listener(...args)
  }
  const makeAgent = (id, currentPreset) => {
    const calls = []
    const guardCalls = []
    const agent = {
      id,
      ctx: {
        currentPreset,
        tools: {
          restrict(filter) {
            calls.push(filter)
            return () => { calls.push('dispose') }
          },
          guard(guard) {
            guardCalls.push(guard)
            return () => { calls.push('guard-dispose') }
          },
        },
      },
    }
    agents.set(id, agent)
    return { agent, calls, guardCalls }
  }
  return { ctx, emit, makeAgent, cleanups, setCurrent(value) { currentPreset = value } }
}

test('tool filter masks new agents once and drops masks on preset changes', () => {
  const h = harness()
  ToolFilter.apply(h.ctx, { presetId: 'mine', deny: ['job_output', 'run_code', 'job_output'] })
  const { agent, calls } = h.makeAgent('a1', 'mine')

  h.emit('agent/created', { agent })
  assert.deepEqual(calls, [{ deny: ['job_output'] }])
  h.emit('agent/created', { agent })
  assert.equal(calls.length, 1)

  h.setCurrent('other')
  agent.ctx.currentPreset = 'other'
  h.emit('agent-preset/selected', 'a1', 'other')
  assert.equal(calls.length, 2)
  assert.equal(calls[1], 'dispose')

  h.emit('agent/created', { agent: h.makeAgent('a2', 'other').agent })
  assert.equal(calls.length, 2)
  assert.equal(h.cleanups.length, 1)
})

test('tool filter reapplies to an agent that selects this preset', () => {
  const h = harness()
  ToolFilter.apply(h.ctx, { presetId: 'mine', deny: ['read'] })
  const { agent, calls } = h.makeAgent('a1', 'other')
  h.emit('agent/created', { agent })
  assert.equal(calls.length, 0)

  h.setCurrent('mine')
  agent.ctx.currentPreset = 'mine'
  h.emit('agent-preset/selected', 'a1', 'mine')
  assert.deepEqual(calls, [{ deny: ['read'] }])
  h.emit('agent/disposed', { agent })
  h.emit('agent/disposed', { agent })
  assert.equal(calls.length, 2)
  assert.equal(calls[1], 'dispose')
})

test('tool filter cleanup disposes every mask', () => {
  const h = harness()
  ToolFilter.apply(h.ctx, { presetId: 'mine', deny: ['read'] })
  const one = h.makeAgent('a1', 'mine')
  const two = h.makeAgent('a2', 'mine')
  h.emit('agent/created', { agent: one.agent })
  h.emit('agent/created', { agent: two.agent })
  h.cleanups[0]()
  assert.deepEqual(one.calls, [{ deny: ['read'] }, 'dispose'])
  assert.deepEqual(two.calls, [{ deny: ['read'] }, 'dispose'])
})

test('tool filter exposes the plugin name and accepts empty filters', () => {
  assert.equal(ToolFilter.name, 'preset-console-tool-filter')
  assert.deepEqual(ToolFilter.inject, ['tools'])
  const h = harness()
  ToolFilter.apply(h.ctx, { presetId: 'mine', deny: [] })
  assert.equal(h.cleanups.length, 0)
})

test('CUA denial adds an execution guard and drops it with the preset', () => {
  const h = harness()
  ToolFilter.apply(h.ctx, { presetId: 'mine', deny: ['cua_run_code', 'read'] })
  const { agent, calls, guardCalls } = h.makeAgent('a1', 'mine')
  h.emit('agent/created', { agent })
  assert.deepEqual(calls, [{ deny: ['cua_run_code', 'read'] }])
  assert.equal(guardCalls.length, 1)
  assert.match(guardCalls[0]({ name: 'cua_run_code' }), /CUA/u)
  assert.equal(guardCalls[0]({ name: 'read' }), undefined)
  h.cleanups[0]()
  assert.deepEqual(calls, [{ deny: ['cua_run_code', 'read'] }, 'dispose', 'guard-dispose'])
})
