/**
 * Shared pure row operations for the preset catalog.
 *
 * 中文：预设目录共用的纯行操作。不依赖 Node/YAML，浏览器端与宿主端都可以使用。
 * 工具面板把每个叶子插件行当成一个可控项；分组行只作为结构和 isolate 容器。
 */

/** Whether a value is a plain object. */
export function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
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
 * Enable one catalog leaf in a preset. If the leaf is already present
 * anywhere, enable it and its ancestor groups. If it is absent, insert it at
 * the end of its canonical group path, creating minimal ancestor groups (only
 * the selected leaf) when needed.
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
    delete found.row.disabled
    for (const group of found.ancestors) delete group.disabled
    return next
  }
  let container = next
  for (const group of ancestorGroups) {
    const groupKey = rowKey(group)
    let target = container.find(row => isRecord(row) && row.group === true && rowKey(row) === groupKey)
    if (target === undefined) {
      target = cloneValue(group)
      delete target.disabled
      target.config = []
      container.push(target)
    } else {
      delete target.disabled
      if (!Array.isArray(target.config)) target.config = []
    }
    container = target.config
  }
  const inserted = cloneValue(leafRow)
  delete inserted.disabled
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
