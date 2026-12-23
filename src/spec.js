/**
 * Pure helpers for the preset console.
 *
 * 中文：预设控制台的纯函数：解析模板 YAML、校验插件列表、读写 persona 与技能屏蔽。
 * 这些函数不访问 Cordis 服务，便于单元测试和宿主复用。
 */

import { parseDocument } from 'yaml'
import { normalizeToolFilter, stripReservedRows } from './rows.js'

/** Preset ids are used in session logs and URLs; keep them a safe ASCII slug. */
export const PRESET_ID_PATTERN = /^[a-z0-9][a-z0-9._-]{0,63}$/

const JS_TAG = 'tag:yaml.org,2002:js'
const YAML_JS_TAG = {
  tag: JS_TAG,
  identify: value => isJsExpr(value),
  resolve: source => ({ __jsExpr: source }),
}

/** Whether a value is a plain object (the only object shape accepted in preset rows). */
export function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** Whether a value is the serialized `!!js` node the Loader understands. */
export function isJsExpr(value) {
  return isRecord(value) && typeof value.__jsExpr === 'string'
}

/** Deep-clone JSON-shaped data. */
export function cloneJson(value) {
  return structuredClone(value)
}

/**
 * Parse one preset's entry-list YAML while preserving `!!js` expressions.
 * The registry's `readDocument` returns YAML in the Loader dialect; we keep
 * expressions as `{ __jsExpr }` so the Loader evaluates them in the new preset's
 * own mount context after a manual save.
 * @param {string} content YAML text.
 * @returns {unknown[]} Parsed plugin rows.
 */
export function parseEntryListYaml(content) {
  if (typeof content !== 'string' || content.trim().length === 0) throw new Error('预设模板为空')
  const document = parseDocument(content, { schema: 'core', customTags: [YAML_JS_TAG] })
  const problem = document.errors[0] ?? document.warnings[0]
  if (problem !== undefined) throw new Error(`无法解析预设模板：${problem.message}`)
  const value = document.toJS()
  if (!Array.isArray(value)) throw new Error('预设模板不是插件列表')
  validatePluginRows(value)
  return value
}

/**
 * Validate one plugin list recursively.
 * A row needs a non-empty `name`; groups must hold a list; `disabled` is a
 * literal boolean or a preserved `!!js` expression.
 * @param {unknown} rows Candidate rows.
 * @param {string} where Diagnostic prefix.
 */
export function validatePluginRows(rows, where = '预设组合') {
  if (!Array.isArray(rows)) throw new Error(`${where}必须是插件列表`)
  for (const [index, row] of rows.entries()) {
    const label = `${where}第 ${index + 1} 行`
    if (!isRecord(row)) throw new Error(`${label}不是插件对象`)
    if (typeof row.name !== 'string' || row.name.trim().length === 0) throw new Error(`${label}缺少 name`)
    if (row.id !== undefined && (typeof row.id !== 'string' || row.id.length === 0)) {
      throw new Error(`${label}的 id 必须是非空字符串`)
    }
    if (row.disabled !== undefined && typeof row.disabled !== 'boolean' && !isJsExpr(row.disabled)) {
      throw new Error(`${label}的 disabled 必须是布尔值或 !!js 表达式`)
    }
    if (row.group === true) validatePluginRows(row.config, `${label} 的子项`)
  }
}

/**
 * Normalize and validate one saved preset. Only known fields are retained;
 * `plugins` is cloned so later UI/state changes cannot mutate a caller's draft.
 * @param {unknown} spec Candidate saved preset.
 * @returns {{id:string,name:string,description:string,order:number,base:string,plugins:unknown[]}} Normalized preset.
 */
export function validateSpec(spec) {
  if (!isRecord(spec)) throw new Error('预设数据必须是对象')
  const id = typeof spec.id === 'string' ? spec.id.trim() : ''
  if (!PRESET_ID_PATTERN.test(id)) {
    throw new Error('预设 ID 只能使用小写字母、数字、点、下划线和连字符，且必须以字母或数字开头')
  }
  const name = typeof spec.name === 'string' ? spec.name.trim() : ''
  if (name.length === 0) throw new Error('预设名称不能为空')
  if (name.length > 120) throw new Error('预设名称不能超过 120 个字符')
  const description = typeof spec.description === 'string' ? spec.description.trim() : ''
  if (description.length > 800) throw new Error('预设说明不能超过 800 个字符')
  const base = typeof spec.base === 'string' ? spec.base.trim() : ''
  if (base.length > 80) throw new Error('模板 ID 过长')
  const rawOrder = spec.order === undefined || spec.order === null || spec.order === '' ? 100 : Number(spec.order)
  if (!Number.isFinite(rawOrder)) throw new Error('排序必须是数字')
  validatePluginRows(spec.plugins)
  let toolFilter
  try {
    toolFilter = normalizeToolFilter(spec.toolFilter)
  } catch (error) {
    throw new Error(`工具屏蔽配置无效：${error instanceof Error ? error.message : String(error)}`)
  }
  return {
    id,
    name,
    description,
    order: rawOrder,
    base,
    toolFilter,
    plugins: stripReservedRows(cloneJson(spec.plugins)),
  }
}

/** Stable JSON rendering used to compare presets independent of object key insertion order. */
export function stableStringify(value) {
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(',')}]`
  if (isRecord(value)) {
    const keys = Object.keys(value).sort()
    return `{${keys.map(key => `${JSON.stringify(key)}:${stableStringify(value[key])}`).join(',')}}`
  }
  const encoded = JSON.stringify(value)
  return encoded === undefined ? 'null' : encoded
}

/** Visit every row, including nested groups, with its index path. */
export function walkRows(rows, visit, path = []) {
  if (!Array.isArray(rows)) return
  for (const [index, row] of rows.entries()) {
    if (!isRecord(row)) continue
    const rowPath = [...path, index]
    visit(row, rowPath)
    if (row.group === true) walkRows(row.config, visit, rowPath)
  }
}

/** Locate the first row satisfying a predicate. */
export function findRow(rows, predicate) {
  let found
  walkRows(rows, (row, path) => {
    if (found === undefined && predicate(row, path)) found = { row, path }
  })
  return found
}

/** Locate every row satisfying a predicate. */
export function findRows(rows, predicate) {
  const found = []
  walkRows(rows, (row, path) => {
    if (predicate(row, path)) found.push({ row, path })
  })
  return found
}

/** The preset's persona row; built-in presets all carry one. */
export function findPersonaRow(rows) {
  return findRow(rows, row => row.name === '@deepseek-ai/dsh-persona')
}

/** Read the persona prefix, or an empty string when the row is absent. */
export function getPersonaPrefix(rows) {
  const found = findPersonaRow(rows)
  if (found === undefined) return ''
  return isRecord(found.row.config) && typeof found.row.config.prefix === 'string' ? found.row.config.prefix : ''
}

/** Write the persona prefix, adding a basic persona row when a template has none. */
export function setPersonaPrefix(rows, prefix) {
  const value = typeof prefix === 'string' ? prefix : ''
  const found = findPersonaRow(rows)
  if (found === undefined) {
    if (value.length > 0) rows.unshift({ id: 'persona', name: '@deepseek-ai/dsh-persona', config: { prefix: value } })
    return rows
  }
  const config = isRecord(found.row.config) ? found.row.config : {}
  found.row.config = { ...config, prefix: value }
  return rows
}

/** Rows that mount the skill tool and own `excludedSkills`. */
export function findSkillToolRows(rows) {
  return findRows(rows, row => row.name === '@deepseek-ai/dsh-tool-skill')
}

/** Read the union of every skill row's excluded-skill names. */
export function getExcludedSkills(rows) {
  const excluded = new Set()
  for (const { row } of findSkillToolRows(rows)) {
    if (!isRecord(row.config) || !Array.isArray(row.config.excludedSkills)) continue
    for (const name of row.config.excludedSkills) if (typeof name === 'string' && name.length > 0) excluded.add(name)
  }
  return [...excluded].sort()
}

/** Replace each skill row's excluded-skill list with one shared selection. */
export function setExcludedSkills(rows, names) {
  const excluded = [...new Set((Array.isArray(names) ? names : []).filter(name => typeof name === 'string' && name.length > 0))].sort()
  for (const { row } of findSkillToolRows(rows)) {
    const config = isRecord(row.config) ? row.config : {}
    row.config = { ...config, excludedSkills: excluded }
  }
  return rows
}

/**
 * Evaluate the common `disabled` expressions that only depend on the host
 * platform or the presence of a profile context. Anything else stays unknown
 * and is reported as conditional instead of guessed.
 * @param {string} expr JavaScript expression text from `!!js`.
 * @param {{platform:string, hasProfileContext:boolean}} env Host facts available outside a preset mount.
 * @returns {{known:boolean, disabled?:boolean, condition?:string}} Evaluation or a conditional marker.
 */
export function evaluateDisabledCondition(expr, env) {
  const text = typeof expr === 'string' ? expr.trim() : ''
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
 * Read one row's own disabled state.
 * @param {Record<string, unknown>} row Plugin row.
 * @param {{platform:string, hasProfileContext:boolean}} env Host facts.
 * @returns {{known:boolean, disabled?:boolean, condition?:string}}
 */
export function resolveRowDisabled(row, env) {
  if (row.disabled === undefined) return { known: true, disabled: false }
  if (typeof row.disabled === 'boolean') return { known: true, disabled: row.disabled }
  if (isJsExpr(row.disabled)) return evaluateDisabledCondition(row.disabled.__jsExpr, env)
  return { known: false, condition: String(row.disabled) }
}
