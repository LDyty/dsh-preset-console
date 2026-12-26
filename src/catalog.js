/**
 * Build the complete preset plugin-row catalog from every registered preset.
 *
 * 中文：从所有已注册预设合并出完整的插件行目录。标准预设优先，其他预设补齐
 * 工具根、持久终端、上下文插件等缺失行；重复行保留先出现的 canonical 配置。
 */

import { cloneValue, isRecord, isReservedRow, rowKey } from './rows.js'

const PREFERRED_SOURCES = ['standard', 'ptc', 'cordis', 'chat', 'minimal']

function priority(id) {
  const index = PREFERRED_SOURCES.indexOf(id)
  return index === -1 ? PREFERRED_SOURCES.length : index
}

function groupRow(row) {
  const copy = cloneValue(row)
  delete copy.config
  delete copy.disabled
  return copy
}

function mergeRows(rows, target, source, seen, warnings) {
  if (!Array.isArray(rows)) return
  for (const row of rows) {
    if (!isRecord(row) || isReservedRow(row)) continue
    const key = rowKey(row)
    if (row.group === true) {
      let node = target.find(candidate => candidate.group === true && candidate.key === key)
      if (node === undefined) {
        if (seen.has(key)) {
          warnings.push(`重复的分组 key「${key}」，来自预设 ${source}，已忽略`)
          continue
        }
        seen.add(key)
        node = { key, group: true, row: groupRow(row), children: [], source }
        target.push(node)
      }
      mergeRows(row.config, node.children, source, seen, warnings)
      continue
    }
    if (seen.has(key)) continue
    seen.add(key)
    target.push({ key, group: false, row: cloneValue(row), children: [], source })
  }
}

/**
 * Drop groups that contributed no new rows because all their children already
 * appear elsewhere in the catalog.
 * @param {unknown[]} nodes Catalog nodes.
 * @returns {unknown[]} Nodes without empty groups.
 */
function pruneEmptyGroups(nodes) {
  const next = []
  for (const node of nodes) {
    if (node.group !== true) {
      next.push(node)
      continue
    }
    const children = pruneEmptyGroups(node.children)
    if (children.length === 0) continue
    next.push(children.length === node.children.length ? node : { ...node, children })
  }
  return next
}

/**
 * Merge all preset documents into one catalog tree.
 * @param {{id:string, plugins:unknown[]}[]} documents Preset definitions.
 * @returns {{tree:unknown[], warnings:string[]}} Catalog and merge diagnostics.
 */
export function buildCatalog(documents) {
  const ordered = [...documents].sort((left, right) =>
    priority(left.id) - priority(right.id) || left.id.localeCompare(right.id))
  const tree = []
  const seen = new Set()
  const warnings = []
  for (const document of ordered) {
    mergeRows(document.plugins, tree, document.id, seen, warnings)
  }
  return { tree: pruneEmptyGroups(tree), warnings }
}

/** Count leaf and group nodes in a catalog tree. */
export function countCatalog(nodes) {
  let leaves = 0
  let groups = 0
  const visit = list => {
    if (!Array.isArray(list)) return
    for (const node of list) {
      if (node.group === true) {
        groups++
        visit(node.children)
      } else {
        leaves++
      }
    }
  }
  visit(nodes)
  return { leaves, groups }
}
