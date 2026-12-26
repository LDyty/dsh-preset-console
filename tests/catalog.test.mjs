import test from 'node:test'
import assert from 'node:assert/strict'
import {
  cloneValue, disableLeaf, enableCatalogLeaf, enableLeaf, evaluateCondition, findDependencyConflicts,
  findRowEntry, normalizeGroups, rowKey,
} from '../src/rows.js'
import { buildCatalog, countCatalog } from '../src/catalog.js'

function group(id, children, disabled) {
  return {
    id,
    name: 'cordis:group',
    group: true,
    ...(disabled === undefined ? {} : { disabled }),
    config: children,
  }
}

test('group normalization folds group disable into leaves', () => {
  const rows = [
    group('delegation', [
      { id: 'tool-subagent', name: '@deepseek-ai/dsh-tool-subagent' },
      { id: 'tool-workflow', name: '@deepseek-ai/dsh-tool-workflow', disabled: false },
    ], true),
    { id: 'tool-web', name: '@deepseek-ai/dsh-tool-web' },
  ]
  const normalized = normalizeGroups(rows, { platform: 'win32', hasProfileContext: true })
  assert.equal(normalized[0].disabled, undefined)
  assert.equal(normalized[0].config[0].disabled, true)
  assert.equal(normalized[0].config[1].disabled, true)
  assert.equal(normalized[1].disabled, undefined)
})

test('enabling a missing leaf creates only the needed group path', () => {
  const leaf = { id: 'tool-subagent', name: '@deepseek-ai/dsh-tool-subagent', config: { provider: 'spawn' } }
  const ancestor = { id: 'delegation', name: 'cordis:group', group: true, isolate: { workflowEngine: true } }
  const once = enableLeaf([{ id: 'tool-web', name: '@deepseek-ai/dsh-tool-web' }], leaf, [ancestor])
  assert.equal(once.length, 2)
  assert.equal(once[1].group, true)
  assert.equal(once[1].isolate.workflowEngine, true)
  assert.equal(once[1].config.length, 1)
  assert.equal(once[1].config[0].id, 'tool-subagent')
  assert.equal(once[1].config[0].disabled, undefined)

  const other = { id: 'tool-workflow', name: '@deepseek-ai/dsh-tool-workflow' }
  const twice = enableLeaf(once, other, [ancestor])
  assert.equal(twice[1].config.length, 2)
  assert.equal(twice[1].config[1].id, 'tool-workflow')
})

test('enabling an existing leaf clears its ancestor disabled state and does not duplicate it', () => {
  const rows = [group('delegation', [{ id: 'tool-subagent', name: '@deepseek-ai/dsh-tool-subagent', disabled: true }], true)]
  const leaf = { id: 'tool-subagent', name: '@deepseek-ai/dsh-tool-subagent' }
  const next = enableLeaf(rows, leaf, [{ id: 'delegation', name: 'cordis:group', group: true }])
  assert.equal(next.length, 1)
  assert.equal(next[0].disabled, undefined)
  assert.equal(next[0].config.length, 1)
  assert.equal(next[0].config[0].disabled, undefined)
  assert.equal(rows[0].config[0].disabled, true)
})

test('catalog leaf insertion expands an absent group to its full set', () => {
  const leaf = { key: 'persistent-bash|@deepseek-ai/dsh-tool-bash-persistent', row: { id: 'persistent-bash', name: '@deepseek-ai/dsh-tool-bash-persistent' } }
  const sibling = { key: 'pty|@deepseek-ai/dsh-terminal', row: { id: 'pty', name: '@deepseek-ai/dsh-terminal' } }
  const group = {
    key: 'persistent-shell|cordis:group', group: true, row: { id: 'persistent-shell', name: 'cordis:group', group: true },
    children: [sibling, leaf],
  }
  const rows = [{ id: 'tool-pwsh', name: '@deepseek-ai/dsh-tool-pwsh' }]
  const next = enableCatalogLeaf(rows, leaf, [group])
  const shell = next.find(row => row.id === 'persistent-shell')
  assert.equal(shell.config.length, 2)
  assert.deepEqual(shell.config.map(row => row.id), ['pty', 'persistent-bash'])
  assert.equal(shell.config[1].disabled, undefined)
})

test('condition-disabled rows keep their JS condition when enabled through row helpers', () => {
  const condition = { __jsExpr: "process.platform === 'win32'" }
  const leaf = { id: 'tool-bash', name: '@deepseek-ai/dsh-tool-bash' }
  const existing = enableLeaf([{ ...leaf, disabled: condition }], leaf)
  assert.deepEqual(existing[0].disabled, condition)

  const inserted = enableLeaf([], { ...leaf, disabled: condition }, [
    { id: 'shell', name: 'cordis:group', group: true, config: [] },
  ])
  assert.deepEqual(inserted[0].config[0].disabled, condition)

  const grouped = enableLeaf([
    group('shell', [leaf], { __jsExpr: 'hostCondition()' }),
  ], leaf, [])
  assert.deepEqual(grouped[0].disabled, { __jsExpr: 'hostCondition()' })
})

test('dependency checks catch disabled service providers with enabled dependents', () => {
  const env = { platform: 'win32', hasProfileContext: true, services: {} }
  const rows = [
    { id: 'pty', name: '@deepseek-ai/dsh-terminal', disabled: true },
    { id: 'persistent-pwsh', name: '@deepseek-ai/dsh-tool-pwsh-persistent' },
    { id: 'workflow-ptc', name: '@deepseek-ai/dsh-workflow-ptc', disabled: true },
    { id: 'tool-workflow', name: '@deepseek-ai/dsh-tool-workflow' },
    { id: 'compaction-basic', name: '@deepseek-ai/dsh-compaction-basic', disabled: true },
    { id: 'command-compact', name: '@deepseek-ai/dsh-command-compact' },
  ]
  assert.deepEqual(findDependencyConflicts(rows, env).map(conflict => conflict.dependentKey.split('|')[0]), [
    'persistent-pwsh',
    'tool-workflow',
    'command-compact',
  ])
  assert.deepEqual(findDependencyConflicts(rows, {
    ...env,
    services: { terminals: true, workflowEngine: true, compaction: true },
  }), [])
  const missing = findDependencyConflicts(rows.filter(row => row.id !== 'pty'), env)
  assert.deepEqual(missing.map(conflict => conflict.dependentKey.split('|')[0]), [
    'persistent-pwsh',
    'tool-workflow',
    'command-compact',
  ])
  assert.equal(missing[0].providerPresent, false)
})

test('disabling a leaf leaves missing rows alone and findRowEntry exposes ancestors', () => {
  const rows = [group('delegation', [{ id: 'tool-subagent', name: '@deepseek-ai/dsh-tool-subagent' }])]
  const disabled = disableLeaf(rows, rowKey({ id: 'tool-subagent', name: '@deepseek-ai/dsh-tool-subagent' }))
  assert.equal(disabled[0].config[0].disabled, true)
  const missing = disableLeaf(rows, rowKey({ id: 'tool-web', name: '@deepseek-ai/dsh-tool-web' }))
  assert.deepEqual(missing, rows)
  const entry = findRowEntry(rows, rowKey({ id: 'tool-subagent', name: '@deepseek-ai/dsh-tool-subagent' }))
  assert.equal(entry.ancestors.length, 1)
  assert.equal(entry.ancestors[0].id, 'delegation')
})

test('row keys include module names and catalog root rows are groups/leaves', () => {
  assert.notEqual(
    rowKey({ id: 'tool-web', name: '@deepseek-ai/dsh-tool-web' }),
    rowKey({ id: 'tool-web', name: 'custom-web' }),
  )
  assert.equal(rowKey({ name: 'no-id' }), 'name:no-id')
  assert.deepEqual(countCatalog([{ group: true, children: [{ group: false }] }, { group: false }]), { leaves: 2, groups: 1 })
})

test('condition evaluation covers the shipped conditional rows', () => {
  const env = { platform: 'win32', hasProfileContext: true }
  assert.deepEqual(evaluateCondition({ __jsExpr: "process.platform === 'win32'" }, env), { known: true, disabled: true })
  assert.deepEqual(evaluateCondition({ __jsExpr: "process.platform !== 'win32'" }, env), { known: true, disabled: false })
  assert.deepEqual(evaluateCondition({ __jsExpr: "!ctx.get('profileContext')" }, env), { known: true, disabled: false })
  assert.equal(evaluateCondition({ __jsExpr: 'other()' }, env).known, false)
})

test('catalog drops empty legacy groups while keeping groups with new children', () => {
  const subagent = { id: 'tool-subagent', name: '@deepseek-ai/dsh-tool-subagent' }
  const workflow = { id: 'tool-workflow', name: '@deepseek-ai/dsh-tool-workflow' }
  const standard = { id: 'standard', plugins: [subagent] }
  const legacy = {
    id: 'legacy',
    plugins: [
      group('delegation', [subagent, workflow]),
      group('duplicate-only', [subagent]),
    ],
  }
  const catalog = buildCatalog([legacy, standard])
  assert.deepEqual(catalog.tree.map(node => node.key), [
    rowKey(subagent),
    'delegation|cordis:group',
  ])
  const delegation = catalog.tree.find(node => node.key === 'delegation|cordis:group')
  assert.deepEqual(delegation.children.map(node => node.key), [rowKey(workflow)])
  assert.equal(catalog.tree.some(node => node.key === 'duplicate-only|cordis:group'), false)
})

test('catalog merges all preset families without duplicates', () => {
  const standard = {
    id: 'standard',
    plugins: [
      { id: 'tool-web', name: '@deepseek-ai/dsh-tool-web', config: { fetch: true }, source: 'standard-config' },
      group('delegation', [{ id: 'tool-subagent', name: '@deepseek-ai/dsh-tool-subagent' }]),
      { id: 'preset-console-tool-filter', name: 'dsh-preset-console/tool-filter', config: { deny: ['x'] } },
    ],
  }
  const chat = {
    id: 'chat',
    plugins: [
      { id: 'tool-web', name: '@deepseek-ai/dsh-tool-web', config: { fetch: false } },
      { id: 'latest-reminder', name: '@deepseek-ai/dsh-latest-reminder' },
      { id: 'tool-registry-native', name: '@deepseek-ai/dsh-tool-registry-native', config: { allow: ['web_search'] } },
    ],
  }
  const minimal = {
    id: 'minimal',
    plugins: [
      group('persistent-shell', [
        { id: 'pty', name: '@deepseek-ai/dsh-terminal' },
        { id: 'persistent-pwsh', name: '@deepseek-ai/dsh-tool-pwsh-persistent' },
      ]),
    ],
  }
  const ptc = {
    id: 'ptc',
    plugins: [{ id: 'tool-registry-ptc', name: '@deepseek-ai/dsh-tool-registry-ptc' }],
  }
  const catalog = buildCatalog([minimal, ptc, chat, standard])
  assert.deepEqual(catalog.warnings, [])
  assert.equal(catalog.tree[0].key, rowKey({ id: 'tool-web', name: '@deepseek-ai/dsh-tool-web' }))
  assert.equal(catalog.tree[0].row.config.fetch, true)
  assert.equal(catalog.tree.filter(node => node.key === catalog.tree[0].key).length, 1)
  assert.equal(catalog.tree.some(node => node.key === rowKey({ id: 'preset-console-tool-filter', name: 'dsh-preset-console/tool-filter' })), false)
  const groupNode = catalog.tree.find(node => node.key === 'delegation|cordis:group')
  assert.equal(groupNode.group, true)
  assert.equal(groupNode.row.config, undefined)
  const shell = catalog.tree.find(node => node.key === 'persistent-shell|cordis:group')
  assert.deepEqual(shell.children.map(node => node.key.split('|')[0]), ['pty', 'persistent-pwsh'])
  assert.equal(catalog.tree.filter(node => node.key === 'delegation|cordis:group').length, 1)
  assert.equal(catalog.tree.find(node => node.key === 'latest-reminder|@deepseek-ai/dsh-latest-reminder').group, false)
  assert.equal(cloneValue(catalog.tree).length, catalog.tree.length)
})
