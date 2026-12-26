/**
 * Shared pure row operations for the preset catalog.
 *
 * 中文：预设目录共用的纯行操作。不依赖 Node/YAML，浏览器端与宿主端都可以使用。
 * 工具面板把每个叶子插件行当成一个可控项；分组行只作为结构和 isolate 容器。
 */

/** Reserved preset row id generated for per-preset tool filtering. */
export const TOOL_FILTER_ROW_ID = 'preset-console-tool-filter'
/** Reserved plugin module generated for per-preset tool filtering. */
export const TOOL_FILTER_ROW_NAME = 'dsh-preset-console/tool-filter'
/** PTC program transport name that tools.restrict() forbids naming. */
export const TOOL_FILTER_RESERVED_TOOL = 'run_code'
/** Model tool names owned by the Computer Use provider. */
export const CUA_TOOL_NAMES = ['cua', 'cua_run_code']
/** Runtime skill paired with the Computer Use tools. */
export const CUA_SKILL_NAME = 'computer-use'

/** Known service dependencies among preset rows. A provider row mounts the service its dependents inject. */
const DEPENDENCY_RULES = [
  {
    service: 'terminals',
    provider: 'pty|@deepseek-ai/dsh-terminal',
    dependents: [
      'terminal-bash|@deepseek-ai/dsh-terminal-bash',
      'terminal-pwsh|@deepseek-ai/dsh-terminal-bash',
      'persistent-bash|@deepseek-ai/dsh-tool-bash-persistent',
      'persistent-pwsh|@deepseek-ai/dsh-tool-pwsh-persistent',
    ],
  },
  {
    service: 'workflowEngine',
    provider: 'workflow-ptc|@deepseek-ai/dsh-workflow-ptc',
    dependents: ['tool-workflow|@deepseek-ai/dsh-tool-workflow'],
  },
  {
    service: 'compaction',
    provider: 'compaction-basic|@deepseek-ai/dsh-compaction-basic',
    dependents: ['command-compact|@deepseek-ai/dsh-command-compact'],
  },
]

/** Whether a value is a plain object. */
export function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** Whether a row is the generated tool-filter row, not a user catalog entry. */
export function isReservedRow(row) {
  return isRecord(row)
    && ((typeof row.id === 'string' && row.id === TOOL_FILTER_ROW_ID)
      || (typeof row.name === 'string' && row.name === TOOL_FILTER_ROW_NAME))
}

/**
 * Normalize a preset's per-tool deny list. Empty values mean no filter.
 * `run_code` is dropped because DSH rejects it as a restriction target.
 * @param {unknown} value Candidate `{ deny: string[] }` value.
 * @returns {{deny: string[]}} Normalized, sorted, unique deny list.
 */
export function normalizeToolFilter(value) {
  if (value === undefined || value === null) return { deny: [] }
  if (!isRecord(value)) throw new Error('工具屏蔽配置必须是对象')
  if (value.deny === undefined || value.deny === null) return { deny: [] }
  if (!Array.isArray(value.deny)) throw new Error('工具屏蔽列表必须是数组')
  const deny = []
  for (const item of value.deny) {
    if (typeof item !== 'string' || item.trim().length === 0) {
      throw new Error('工具屏蔽列表只能包含非空字符串')
    }
    const name = item.trim()
    if (name.length > 256) throw new Error('工具名不能超过 256 个字符')
    if (name === TOOL_FILTER_RESERVED_TOOL) continue
    deny.push(name)
  }
  return { deny: [...new Set(deny)].sort() }
}

/**
 * Whether a preset's tool filter disables Computer Use.
 * @param {unknown} value Candidate `{ deny: string[] }` value.
 * @returns {boolean} True when either CUA model tool is denied.
 */
export function isCuaDisabled(value) {
  const { deny } = normalizeToolFilter(value)
  return CUA_TOOL_NAMES.some(name => deny.includes(name))
}

/**
 * Remove reserved tool-filter rows from a plugin list at every depth.
 * @param {unknown} rows Candidate rows.
 * @returns {unknown[]} Detached copy without generated rows.
 */
export function stripReservedRows(rows) {
  if (!Array.isArray(rows)) return []
  const next = []
  for (const row of rows) {
    if (!isRecord(row) || isReservedRow(row)) continue
    const copy = cloneValue(row)
    if (copy.group === true && Array.isArray(copy.config)) copy.config = stripReservedRows(copy.config)
    next.push(copy)
  }
  return next
}

/**
 * Build the plugins list for registration, appending the reserved filter row
 * when the preset denies at least one tool.
 * @param {unknown} rows User plugin rows.
 * @param {unknown} toolFilter Candidate tool filter.
 * @param {string} presetId Preset identity, used by the filter row at runtime.
 * @returns {unknown[]} Detached registration rows.
 */
export function withToolFilterRow(rows, toolFilter, presetId) {
  const next = stripReservedRows(rows)
  const { deny } = normalizeToolFilter(toolFilter)
  if (deny.length === 0) return next
  next.push({
    id: TOOL_FILTER_ROW_ID,
    name: TOOL_FILTER_ROW_NAME,
    config: {
      ...(typeof presetId === 'string' && presetId.length > 0 ? { presetId } : {}),
      deny,
    },
  })
  return next
}

/** Whether a value is a serialized Loader `!!js` expression. */
export function isJsExpr(value) {
  return isRecord(value) && typeof value.__jsExpr === 'string'
}

/** Deep-clone JSON-shaped data. */
export function cloneValue(value) {
  return structuredClone(value)
}

/**
 * Stable identity of one row across presets. The id is compared together with
 * the module name so a custom row that reuses an id for another plugin does not
 * alias a built-in row.
 * @param {Record<string, unknown>} row Plugin row.
 * @returns {string} Stable key.
 */
export function rowKey(row) {
  const id = typeof row.id === 'string' ? row.id.trim() : ''
  const name = typeof row.name === 'string' ? row.name : ''
  return id.length > 0 ? `${id}|${name}` : `name:${name}`
}

/**
 * Visit every row, including nested groups, with its index path.
 * @param {unknown} rows Candidate rows.
 * @param {(row: Record<string, unknown>, path: number[]) => void} visit Callback.
 * @param {number[]} path Current path.
 */
export function walkRows(rows, visit, path = []) {
  if (!Array.isArray(rows)) return
  for (const [index, row] of rows.entries()) {
    if (!isRecord(row)) continue
    const rowPath = [...path, index]
    visit(row, rowPath)
    if (row.group === true) walkRows(row.config, visit, rowPath)
  }
}

/**
 * Find a row by key, returning the row, its parent list, its index, and ancestor groups.
 * @param {unknown} rows Candidate rows.
 * @param {string} key Row key.
 * @param {Record<string, unknown>[]} ancestors Ancestor groups from the current walk.
 * @returns {{row: Record<string, unknown>, parent: unknown[], index: number, ancestors: Record<string, unknown>[]} | undefined}
 */
export function findRowEntry(rows, key, ancestors = []) {
  if (!Array.isArray(rows)) return undefined
  for (const [index, row] of rows.entries()) {
    if (!isRecord(row)) continue
    if (rowKey(row) === key) return { row, parent: rows, index, ancestors }
    if (row.group === true && Array.isArray(row.config)) {
      const found = findRowEntry(row.config, key, [...ancestors, row])
      if (found !== undefined) return found
    }
  }
  return undefined
}

/** Collect every non-group row under a list of rows. */
export function collectLeafRows(rows, found = []) {
  if (!Array.isArray(rows)) return found
  for (const row of rows) {
    if (!isRecord(row)) continue
    if (row.group === true) collectLeafRows(row.config, found)
    else found.push(row)
  }
  return found
}

/**
 * Evaluate the common `disabled` expressions without guessing unknown ones.
 * @param {unknown} value Row `disabled` node.
 * @param {{platform:string, hasProfileContext:boolean}} env Host facts available outside a preset mount.
 * @returns {{known:boolean, disabled?:boolean, condition?:string}}
 */
export function evaluateCondition(value, env) {
  if (value === undefined) return { known: true, disabled: false }
  if (typeof value === 'boolean') return { known: true, disabled: value }
  if (!isJsExpr(value)) return { known: false, condition: String(value) }
  const text = value.__jsExpr.trim()
  const platformEqual = /^process\.platform\s*===\s*(['"])([^'"]+)\1$/.exec(text)
  if (platformEqual !== null) return { known: true, disabled: env.platform === platformEqual[2] }
  const platformNotEqual = /^process\.platform\s*!==\s*(['"])([^'"]+)\1$/.exec(text)
  if (platformNotEqual !== null) return { known: true, disabled: env.platform !== platformNotEqual[2] }
  const noProfile = /^!\s*ctx\.get\(\s*(['"])profileContext\1\s*\)$/.exec(text)
  if (noProfile !== null) return { known: true, disabled: !env.hasProfileContext }
  const hasProfile = /^ctx\.get\(\s*(['"])profileContext\1\s*\)$/.exec(text)
  if (hasProfile !== null) return { known: true, disabled: env.hasProfileContext }
  return { known: false, condition: text }
}

/**
 * Fold group-level `disabled` state into leaf disabled flags and clear the
 * group flag. The panel edits leaf tools; this keeps effective behavior the
 * same when a legacy/custom preset disables a whole group.
 * @param {unknown} rows Rows to normalize.
 * @param {{platform:string, hasProfileContext:boolean}} env Host facts.
 * @returns {unknown[]} Normalized clone.
 */
export function normalizeGroups(rows, env) {
  const next = cloneValue(rows)
  const visit = list => {
    if (!Array.isArray(list)) return
    for (const row of list) {
      if (!isRecord(row) || row.group !== true) continue
      const state = evaluateCondition(row.disabled, env)
      if (state.known) {
        if (state.disabled === true) {
          for (const leaf of collectLeafRows(row.config)) leaf.disabled = true
        }
        delete row.disabled
      }
      visit(row.config)
    }
  }
  visit(next)
  return next
}

/**
 * Find known dependency conflicts in a preset composition. A conflict means
 * a dependent row that needs a service is still enabled while the provider
 * row is absent or disabled, and the host does not already provide the
 * service. A host-provided service suppresses the rule because the dependent
 * can still activate without the preset row.
 * @param {unknown} rows Plugin rows to inspect.
 * @param {{platform:string, hasProfileContext:boolean, services?:Record<string, boolean>}} env Host facts.
 * @returns {{service:string, providerKey:string, dependentKey:string, providerPresent:boolean}[]} Conflicts in rule order.
 */
export function findDependencyConflicts(rows, env) {
  const normalized = normalizeGroups(rows, env)
  const leaves = new Map(collectLeafRows(normalized).map(row => [rowKey(row), row]))
  const conflicts = []
  for (const rule of DEPENDENCY_RULES) {
    if (env.services?.[rule.service] === true) continue
    const provider = leaves.get(rule.provider)
    if (provider !== undefined) {
      const providerState = evaluateCondition(provider.disabled, env)
      if (!providerState.known || providerState.disabled !== true) continue
    }
    for (const dependentKey of rule.dependents) {
      const dependent = leaves.get(dependentKey)
      if (dependent === undefined) continue
      const dependentState = evaluateCondition(dependent.disabled, env)
      if (!dependentState.known || dependentState.disabled === true) continue
      conflicts.push({
        service: rule.service,
        providerKey: rule.provider,
        dependentKey,
        providerPresent: provider !== undefined,
      })
    }
  }
  return conflicts
}

/**
 * Enable one catalog leaf in a preset. If the leaf is already present
 * anywhere, enable it and its ancestor groups. If it is absent, insert it at
 * the end of its canonical group path, creating minimal ancestor groups (only
 * the selected leaf) when needed. A row whose `disabled` is a JS environment
 * condition is left untouched: the visual editor must not clear that condition.
 * @param {unknown} rows Current plugin rows.
 * @param {Record<string, unknown>} leafRow Canonical leaf row.
 * @param {Record<string, unknown>[]} ancestorGroups Group rows from root to parent.
 * @returns {unknown[]} Updated clone.
 */
export function enableLeaf(rows, leafRow, ancestorGroups = []) {
  const next = cloneValue(rows)
  const key = rowKey(leafRow)
  const found = findRowEntry(next, key)
  if (found !== undefined) {
    if (isJsExpr(found.row.disabled)) return next
    delete found.row.disabled
    for (const group of found.ancestors) {
      if (isJsExpr(group.disabled)) continue
      delete group.disabled
    }
    return next
  }
  let container = next
  for (const group of ancestorGroups) {
    const groupKey = rowKey(group)
    let target = container.find(row => isRecord(row) && row.group === true && rowKey(row) === groupKey)
    if (target === undefined) {
      target = cloneValue(group)
      if (!isJsExpr(target.disabled)) delete target.disabled
      target.config = []
      container.push(target)
    } else {
      if (!isJsExpr(target.disabled)) delete target.disabled
      if (!Array.isArray(target.config)) target.config = []
    }
    container = target.config
  }
  const inserted = cloneValue(leafRow)
  if (!isJsExpr(inserted.disabled)) delete inserted.disabled
  container.push(inserted)
  return next
}

/**
 * Reconstruct a one-level/deep catalog node as a full plugin row with its
 * children, preserving canonical disabled conditions on leaves.
 * @param {{group?: boolean, row: Record<string, unknown>, children?: unknown[]}} node Catalog node.
 * @returns {Record<string, unknown>} Row including group config when applicable.
 */
export function fullRowFromCatalog(node) {
  const row = cloneValue(node.row)
  if (node.group === true) {
    row.config = (node.children ?? []).map(child => fullRowFromCatalog(child))
  }
  return row
}

/**
 * Enable a catalog leaf. If an ancestor group is absent, add that whole group
 * (with its canonical children) so service rows inside the group are present.
 * A leaf that is already present is enabled in place.
 * @param {unknown} rows Current plugin rows.
 * @param {{key:string,row:Record<string,unknown>,children?:unknown[]}} leafNode Catalog leaf node.
 * @param {{key:string,row:Record<string,unknown>,children?:unknown[]}[]} ancestorGroups Catalog ancestors.
 * @returns {unknown[]} Updated clone.
 */
export function enableCatalogLeaf(rows, leafNode, ancestorGroups = []) {
  if (findRowEntry(rows, leafNode.key) !== undefined) return enableLeaf(rows, leafNode.row, [])
  if (ancestorGroups.length === 0) return enableLeaf(rows, leafNode.row, [])
  const top = ancestorGroups[0]
  if (findRowEntry(rows, top.key) === undefined) {
    const expanded = cloneValue(rows)
    expanded.push(fullRowFromCatalog(top))
    return enableLeaf(expanded, leafNode.row, [])
  }
  return enableLeaf(rows, leafNode.row, ancestorGroups.map(node => node.row))
}

/**
 * Disable one leaf when it exists. A missing leaf stays missing.
 * @param {unknown} rows Current plugin rows.
 * @param {string} key Leaf key.
 * @returns {unknown[]} Updated clone.
 */
export function disableLeaf(rows, key) {
  const next = cloneValue(rows)
  const found = findRowEntry(next, key)
  if (found !== undefined) found.row.disabled = true
  return next
}
