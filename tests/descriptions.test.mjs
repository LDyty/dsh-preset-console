import test from 'node:test'
import assert from 'node:assert/strict'
import {
  ROW_DESCRIPTIONS, rowDescription, TOOL_DESCRIPTIONS, toolDescription, toolLabel,
} from '../src/descriptions.js'

const KNOWN_ROWS = [
  'persona', 'agent-instructions', 'time-context', 'tool-bash', 'tool-pwsh', 'tool-fs', 'tool-fs-search',
  'tool-jobs', 'tool-schedule', 'skill-filesystem', 'tool-skill', 'command-goal', 'tool-goal', 'planning',
  'plan-mode', 'compaction', 'compaction-basic', 'command-compact', 'tool-result-pruner', 'delegation',
  'tool-subagent-control', 'tool-subagent', 'tool-subagent-fork', 'workflow-ptc', 'tool-workflow',
  'tool-ask-user', 'tool-todo', 'tool-web', 'tool-cordis', 'present', 'tool-document', 'tool-plugin-manager',
  'tool-plugin-market', 'tool-registry-native', 'tool-registry-ptc', 'latest-reminder',
  'optional-working-directory-context', 'persistent-shell', 'pty', 'terminal-bash', 'terminal-pwsh',
  'persistent-bash', 'persistent-pwsh',
]

test('every catalog row has a Chinese explanation', () => {
  for (const id of KNOWN_ROWS) {
    assert.ok(ROW_DESCRIPTIONS[id], `missing description for row ${id}`)
    assert.ok(rowDescription({ id, name: 'custom-module' }).length > 0)
  }
})

test('row descriptions fall back from an unknown id to a known module name', () => {
  assert.match(rowDescription({ id: 'my-time-row', name: '@deepseek-ai/dsh-time-context' }), /当前时间/)
  assert.match(rowDescription({ id: 'my-reminder', name: '@deepseek-ai/dsh-latest-reminder' }), /日期/)
  assert.equal(rowDescription({ id: 'unknown', name: '@example/unknown' }), '')
  assert.equal(rowDescription(null), '')
})

test('time-context and latest-reminder are explained as context plugins, not tools', () => {
  assert.match(rowDescription({ id: 'time-context' }), /不注册工具/)
  assert.match(rowDescription({ id: 'latest-reminder' }), /不注册工具/)
  assert.match(rowDescription({ id: 'latest-reminder' }), /不含时刻和时区/)
  assert.match(rowDescription({ id: 'time-context' }), /浏览器时区/)
})

test('common model and host tools have Chinese labels and descriptions', () => {
  for (const name of ['read', 'grep', 'job_output', 'subagent', 'web_search', 'present', 'run_code', 'forget', 'claim_files']) {
    assert.ok(TOOL_DESCRIPTIONS[name], `missing tool description for ${name}`)
    assert.ok(toolDescription(name).length > 0)
    assert.notEqual(toolLabel(name), name)
  }
  assert.match(toolDescription('job_output'), /allowWait/)
  assert.match(toolDescription('forget'), /锚点/)
})

test('unknown and MCP tools degrade to readable fallbacks', () => {
  assert.equal(toolDescription('custom_tool'), '')
  assert.equal(toolLabel('custom_tool'), 'custom_tool')
  assert.match(toolDescription('mcp__server__do_thing'), /MCP/)
  assert.match(toolLabel('mcp__server__do_thing'), /MCP/)
})
