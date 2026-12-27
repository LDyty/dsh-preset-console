/**
 * Browser half of dsh-preset-console: the 「手动创建预设」 settings section.
 *
 * 中文：dsh-preset-console 的浏览器端：「手动创建预设」设置页。页面只负责编辑与
 * 调用宿主 API；真正的保存、注册与权限由宿主侧负责。
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { STYLE } from './client-style.js'
import {
  cloneValue, CUA_SKILL_NAME, disableLeaf, enableCatalogLeaf, enableLeaf, evaluateCondition, findDependencyConflicts,
  findRowEntry, isCuaDisabled, isJsExpr, isRecord,
  isReservedRow, normalizeGroups, normalizeToolFilter, rowKey, TOOL_FILTER_RESERVED_TOOL, walkRows,
} from './rows.js'
import { rowDescription, toolDescription, toolLabel } from './descriptions.js'

const API_ROOT = 'api/preset-console'
const FULL_TEMPLATE_ID = '__full__'
const FULL_TEMPLATE_DESCRIPTION = '合并当前所有预设的兼容工具与插件（标准工具、子代理/工作流、目标、文档、Cordis 自省、最新消息提醒等）；不包含互斥的原生/PTC 工具根和持久终端变体。若检测到 dsh-context-forgetting（或提供同一 modelMessageDecoration 接缝的插件），官方自动压缩组不加入。宿主 link 插件与 forget 等始终生效。'
const FULL_TEMPLATE_OPTION = {
  id: FULL_TEMPLATE_ID,
  name: '全量基础',
  description: FULL_TEMPLATE_DESCRIPTION,
}
const ID_PATTERN = /^[a-z0-9][a-z0-9._-]{0,63}$/
const SKILL_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const BUILT_IN_NAMES = {
  standard: '标准模式',
  chat: '对话模式',
  ptc: 'PTC 模式',
  minimal: '最小模式',
  cordis: '创造模式',
}
const BUILT_IN_DESCRIPTIONS = {
  standard: '适合大多数任务：可以读写文件、运行终端命令、搜索信息。',
  chat: '接近 DeepSeek 网页版对话：按需搜索网页、读取链接，不读写文件、不运行命令。',
  ptc: '包含标准模式的全部能力；适合成批调用工具后再筛选、整理、去重、计数或总结。',
  minimal: '只使用终端和图片读取，并启用上下文压缩；适合测试和比较基础能力。',
  cordis: '通过对话定制 DSH：让 Agent 写插件添加功能或界面，或组合工具与提示词创造自己的模式。',
}
const ROW_LABELS = {
  persona: '系统提示词（persona 前缀）',
  'agent-instructions': '项目指令文件（AGENTS.md 等）',
  'time-context': '当前时间上下文',
  'tool-bash': '终端 · Bash',
  'tool-pwsh': '终端 · PowerShell',
  'tool-fs': '文件读写与编辑',
  'tool-fs-search': '文件搜索（glob / grep）',
  'tool-jobs': '后台作业管理',
  'tool-schedule': '定时任务',
  'skill-filesystem': '技能目录加载',
  'tool-skill': '技能调用',
  'command-goal': '目标命令（/goal）',
  'tool-goal': '目标工具',
  planning: '计划模式',
  'plan-mode': '计划模式实现',
  compaction: '自动压缩与结果裁剪',
  'compaction-basic': '官方自动压缩',
  'command-compact': '/compact 手动压缩命令',
  'tool-result-pruner': '工具结果裁剪',
  delegation: '子代理与工作流',
  'tool-subagent-control': '子代理消息与状态',
  'tool-subagent': '子代理（spawn）',
  'tool-subagent-fork': '子代理（fork）',
  'workflow-ptc': '工作流引擎',
  'tool-workflow': '工作流工具',
  'tool-ask-user': '向用户提问',
  'tool-todo': '待办清单',
  'tool-web': '网页搜索与抓取',
  'tool-cordis': 'Cordis 自省（cordis_inspect）',
  present: '展示文件',
  'tool-document': '文档工具（Office）',
  'tool-plugin-manager': '插件管理工具',
  'tool-plugin-market': '插件市场工具',
  'tool-registry-native': '工具根 · 原生（allow 白名单）',
  'tool-registry-ptc': '工具根 · PTC 程序模式（run_code）',
  'latest-reminder': '最新消息时间提醒',
  'optional-working-directory-context': '工作目录上下文（可选）',
  'persistent-shell': '持久终端（替代实现）',
  pty: 'PTY 终端会话',
  'terminal-bash': '终端会话 · Bash',
  'terminal-pwsh': '终端会话 · PowerShell',
  'persistent-bash': '持久终端工具 · Bash',
  'persistent-pwsh': '持久终端工具 · PowerShell',
}
const MODULE_LABELS = {
  '@deepseek-ai/dsh-persona': '系统提示词（persona 前缀）',
  '@deepseek-ai/dsh-agent-instructions': '项目指令文件（AGENTS.md 等）',
  '@deepseek-ai/dsh-time-context': '当前时间上下文',
  '@deepseek-ai/dsh-tool-bash': '终端 · Bash',
  '@deepseek-ai/dsh-tool-pwsh': '终端 · PowerShell',
  '@deepseek-ai/dsh-tool-fs': '文件读写与编辑',
  '@deepseek-ai/dsh-tool-fs-search': '文件搜索（glob / grep）',
  '@deepseek-ai/dsh-tool-jobs': '后台作业管理',
  '@deepseek-ai/dsh-tool-schedule': '定时任务',
  '@deepseek-ai/dsh-skill-filesystem': '技能目录加载',
  '@deepseek-ai/dsh-tool-skill': '技能调用',
  '@deepseek-ai/dsh-command-goal': '目标命令（/goal）',
  '@deepseek-ai/dsh-tool-goal': '目标工具',
  '@deepseek-ai/dsh-plan-mode': '计划模式实现',
  '@deepseek-ai/dsh-compaction-basic': '官方自动压缩',
  '@deepseek-ai/dsh-command-compact': '/compact 手动压缩命令',
  '@deepseek-ai/dsh-compaction-tool-result-pruner': '工具结果裁剪',
  '@deepseek-ai/dsh-tool-subagent-control': '子代理消息与状态',
  '@deepseek-ai/dsh-tool-subagent': '子代理',
  '@deepseek-ai/dsh-workflow-ptc': '工作流引擎',
  '@deepseek-ai/dsh-tool-workflow': '工作流工具',
  '@deepseek-ai/dsh-tool-ask-user': '向用户提问',
  '@deepseek-ai/dsh-tool-todo': '待办清单',
  '@deepseek-ai/dsh-tool-web': '网页搜索与抓取',
  '@deepseek-ai/dsh-tool-cordis': 'Cordis 自省（cordis_inspect）',
  '@deepseek-ai/dsh-tool-present': '展示文件',
  '@deepseek-ai/dsh-tool-document': '文档工具（Office）',
  '@deepseek-ai/dsh-plugin-manager/tools': '插件管理工具',
  '@deepseek-ai/dsh-plugin-market/tools': '插件市场工具',
  '@deepseek-ai/dsh-tool-registry-native': '工具根 · 原生（allow 白名单）',
  '@deepseek-ai/dsh-tool-registry-ptc': '工具根 · PTC 程序模式（run_code）',
  '@deepseek-ai/dsh-latest-reminder': '最新消息时间提醒',
  '@deepseek-ai/dsh-working-directory-context': '工作目录上下文（可选）',
  '@deepseek-ai/dsh-terminal': 'PTY 终端会话',
  '@deepseek-ai/dsh-terminal-bash': '终端会话',
  '@deepseek-ai/dsh-tool-bash-persistent': '持久终端工具 · Bash',
  '@deepseek-ai/dsh-tool-pwsh-persistent': '持久终端工具 · PowerShell',
}
const SKILL_SOURCE_LABELS = {
  'project-dsh': '项目 .dsh',
  'project-agents': '项目 .agents',
  'user-dsh': '用户 .dsh',
  'user-agents': '用户 .agents',
  custom: '自定义',
  bundled: '内置',
  runtime: '运行时',
  manual: '手动',
}
const PRESET_SOURCE_LABELS = {
  standard: '标准',
  ptc: 'PTC',
  cordis: '创造',
  chat: '对话',
  minimal: '最小',
}
const HOST_TOOL_SOURCES = {
  compress: 'dsh-context-decay（旧名）',
  forget: 'dsh-context-forgetting',
  claim_files: 'dsh-file-claim',
  claim_status: 'dsh-file-claim',
  pending_apply: 'dsh-file-claim',
  pending_drop: 'dsh-file-claim',
  pending_show: 'dsh-file-claim',
  pending_write: 'dsh-file-claim',
  release_files: 'dsh-file-claim',
  who_claims: 'dsh-file-claim',
  board_clear: 'dsh-call-session',
  board_list: 'dsh-call-session',
  board_post: 'dsh-call-session',
  session_call: 'dsh-call-session',
  session_query: 'dsh-call-session',
  team_task_create: '内置 · agent-team',
  team_task_get: '内置 · agent-team',
  team_task_list: '内置 · agent-team',
  team_task_update: '内置 · agent-team',
  cua_run_code: '宿主 · computer-use',
}
const PROFILE_PLUGIN_LABELS = {
  'dsh-call-session': '会话调用与公共黑板',
  'dsh-context': '历史上下文面板',
  'dsh-context-decay': '上下文压缩（旧名）',
  'dsh-context-forgetting': '上下文遗忘压缩',
  'dsh-file-claim': '文件认领',
  'dsh-persona-switcher': '人设切换',
  'dsh-preset-console': '手动预设控制台',
  'dsh-save-money': '省钱插件',
}
const PROMPT_SOURCE_LABELS = {
  'harness:identity': '固定身份句 · DSH 核心 system-prompt',
  'deployment:persona-prefix': '宿主默认 persona 前缀',
  'dsh-file-claim-protocol': 'dsh-file-claim',
  'context-decay:guidance': 'dsh-context-decay（旧名）',
  'context-forgetting:guidance': 'dsh-context-forgetting',
  'persona-switcher:catalogue': 'dsh-persona-switcher',
  'ui:deliverable-file-references': 'Web UI · 交付文件引用',
  'harness:source': 'DSH 源码位置',
  'app:web-surface': 'Web UI 说明',
}

const STANDARD_SHELL_KEYS = [
  'tool-bash|@deepseek-ai/dsh-tool-bash',
  'tool-pwsh|@deepseek-ai/dsh-tool-pwsh',
]
const PERSISTENT_SHELL_KEYS = [
  'persistent-bash|@deepseek-ai/dsh-tool-bash-persistent',
  'persistent-pwsh|@deepseek-ai/dsh-tool-pwsh-persistent',
]
const TOOL_ROOT_KEYS = [
  'tool-registry-native|@deepseek-ai/dsh-tool-registry-native',
  'tool-registry-ptc|@deepseek-ai/dsh-tool-registry-ptc',
]

const messageOf = error => error instanceof Error ? error.message : String(error)

async function api(path, options = {}) {
  const init = { method: options.method ?? 'GET', headers: {} }
  if (options.body !== undefined) {
    init.headers['content-type'] = 'application/json'
    init.body = JSON.stringify(options.body)
  }
  const response = await fetch(`${API_ROOT}/${path}`, init)
  let payload = null
  try {
    payload = await response.json()
  } catch {
    payload = null
  }
  if (!response.ok || payload?.ok === false) {
    throw new Error(payload?.error || `请求失败（HTTP ${response.status}）`)
  }
  return payload
}

function presetName(row) {
  if (row === undefined) return ''
  return row.name || BUILT_IN_NAMES[row.id] || row.id
}

function templateBaseLabel(base) {
  return base === FULL_TEMPLATE_ID ? '全量基础' : base
}

function rowLabel(row) {
  if (typeof row.id === 'string' && ROW_LABELS[row.id] !== undefined) return ROW_LABELS[row.id]
  if (MODULE_LABELS[row.name] !== undefined) return MODULE_LABELS[row.name]
  if (typeof row.id === 'string' && row.id.length > 0) return row.id
  return row.name
}

function formatDependencyConflicts(conflicts, rows) {
  const labelFor = key => {
    const found = findRowEntry(rows, key)
    return found === undefined ? key.split('|')[0] : rowLabel(found.row)
  }
  return conflicts.map(conflict => {
    const dependent = labelFor(conflict.dependentKey)
    const provider = labelFor(conflict.providerKey)
    return conflict.providerPresent
      ? `「${dependent}」仍启用，但它需要的「${provider}」已停用`
      : `「${dependent}」仍启用，但预设中缺少它需要的「${provider}」`
  }).join('；')
}

function findRows(rows, predicate) {
  const found = []
  walkRows(rows, (row, path) => {
    if (predicate(row)) found.push({ row, path })
  })
  return found
}

function findPersonaRow(rows) {
  return findRows(rows, row => row.name === '@deepseek-ai/dsh-persona')[0]
}

function getPersonaPrefix(rows) {
  const found = findPersonaRow(rows)
  if (found === undefined) return ''
  return isRecord(found.row.config) && typeof found.row.config.prefix === 'string' ? found.row.config.prefix : ''
}

function setPersonaPrefix(rows, prefix) {
  const found = findPersonaRow(rows)
  if (found === undefined) {
    if (prefix.length > 0) rows.unshift({ id: 'persona', name: '@deepseek-ai/dsh-persona', config: { prefix } })
    return
  }
  const config = isRecord(found.row.config) ? found.row.config : {}
  found.row.config = { ...config, prefix }
}

function findSkillRows(rows) {
  return findRows(rows, row => row.name === '@deepseek-ai/dsh-tool-skill')
}

function getExcludedSkills(rows) {
  const excluded = new Set()
  for (const { row } of findSkillRows(rows)) {
    if (!isRecord(row.config) || !Array.isArray(row.config.excludedSkills)) continue
    for (const name of row.config.excludedSkills) if (typeof name === 'string' && name.length > 0) excluded.add(name)
  }
  return excluded
}

function setExcludedSkills(rows, names) {
  const sorted = [...new Set(names)].filter(name => typeof name === 'string' && name.length > 0).sort()
  for (const { row } of findSkillRows(rows)) {
    const config = isRecord(row.config) ? row.config : {}
    row.config = { ...config, excludedSkills: sorted }
  }
}

function validatePlugins(rows) {
  if (!Array.isArray(rows)) throw new Error('预设组合必须是数组')
  for (const [index, row] of rows.entries()) {
    if (!isRecord(row)) throw new Error(`第 ${index + 1} 行不是插件对象`)
    if (typeof row.name !== 'string' || row.name.trim().length === 0) throw new Error(`第 ${index + 1} 行缺少 name`)
    if (row.disabled !== undefined && typeof row.disabled !== 'boolean' && !isJsExpr(row.disabled)) {
      throw new Error(`第 ${index + 1} 行的 disabled 必须是布尔值或 !!js 对象`)
    }
    if (row.group === true) validatePlugins(row.config)
  }
}

function safeToolFilter(value) {
  try {
    return normalizeToolFilter(value)
  } catch {
    return { deny: [] }
  }
}

function toDraft(spec) {
  return {
    id: spec.id,
    name: spec.name ?? '',
    description: spec.description ?? '',
    order: String(spec.order ?? 100),
    base: spec.base ?? '',
    toolFilter: safeToolFilter(spec.toolFilter),
    plugins: cloneValue(spec.plugins ?? []),
  }
}

function draftKey(draft) {
  return JSON.stringify({
    id: draft.id.trim(),
    name: draft.name.trim(),
    description: draft.description.trim(),
    order: Number(draft.order === '' ? 100 : draft.order),
    base: (draft.base ?? '').trim(),
    toolFilter: safeToolFilter(draft.toolFilter),
    plugins: draft.plugins,
  })
}

function uniquePresetId(state) {
  const used = new Set()
  for (const row of state?.roster ?? []) used.add(row.id)
  for (const spec of state?.presets ?? []) used.add(spec.id)
  for (let index = 1; index < 1000; index += 1) {
    const id = `my-preset-${index}`
    if (!used.has(id)) return id
  }
  return `my-preset-${Date.now()}`
}

function Banner({ tone, children }) {
  return <p className={`ps-banner ps-banner-${tone}`} role={tone === 'error' ? 'alert' : undefined}>{children}</p>
}

function ToolCopy({ name, description }) {
  const zh = toolDescription(name)
  if (zh.length === 0) {
    return description ? <div className="ps-host-desc">{description}</div> : null
  }
  return (
    <>
      <div className="ps-host-desc">{zh}</div>
      {description && description !== zh
        ? (
          <details className="ps-details ps-tool-original">
            <summary>原始工具说明</summary>
            <div className="ps-host-desc">{description}</div>
          </details>
        )
        : null}
    </>
  )
}

function catalogLeafIndex(tree) {
  const index = new Map()
  const visit = (nodes, ancestors) => {
    for (const node of nodes ?? []) {
      if (!isRecord(node)) continue
      if (node.group === true) {
        visit(node.children, [...ancestors, node])
      } else {
        index.set(node.key, { node, ancestors })
      }
    }
  }
  visit(tree, [])
  return index
}

function collectCurrentLeaves(rows) {
  const leaves = []
  walkRows(rows, (row, path) => {
    if (row.group !== true && !isReservedRow(row)) leaves.push({ key: rowKey(row), row, path })
  })
  return leaves
}

function disableKeys(rows, keys) {
  let next = rows
  for (const key of keys) next = disableLeaf(next, key)
  return next
}

function applyCatalogToggle(rows, node, ancestors, checked) {
  if (!checked) return { plugins: disableLeaf(rows, node.key), note: null }
  const notes = []
  if (ancestors.some(ancestor => findRowEntry(rows, ancestor.key) === undefined)) {
    notes.push('所在分组原先不存在，已连同组内其他成员一起加入；不需要的子项可以再取消。')
  }
  let next = enableCatalogLeaf(rows, node, ancestors)
  if (PERSISTENT_SHELL_KEYS.includes(node.key)) {
    next = disableKeys(next, STANDARD_SHELL_KEYS)
    notes.push('已停用标准 bash/pwsh：持久终端与标准终端注册同名工具，不能同时启用。')
  } else if (STANDARD_SHELL_KEYS.includes(node.key)) {
    next = disableKeys(next, PERSISTENT_SHELL_KEYS)
    notes.push('已停用持久终端工具 bash/pwsh：它们与标准终端工具重名。')
  } else if (node.key === TOOL_ROOT_KEYS[0]) {
    next = disableLeaf(next, TOOL_ROOT_KEYS[1])
    notes.push('已停用 PTC 工具根。原生工具根的 allow 名单会限制可见工具，启用前请查看它的配置。')
  } else if (node.key === TOOL_ROOT_KEYS[1]) {
    next = disableLeaf(next, TOOL_ROOT_KEYS[0])
    notes.push('已停用原生工具根。PTC 根会把模型工具入口改为 run_code，直接工具仍保留在组合中。')
  }
  return { plugins: next, note: notes.length === 0 ? null : notes.join('；') }
}

function sourceBadge(source) {
  if (typeof source !== 'string' || source === 'standard') return null
  const label = PRESET_SOURCE_LABELS[source]
  return label === undefined ? null : <span className="ps-badge">来自{label}</span>
}

function configValueAt(config, path) {
  let cursor = config
  for (const key of path) {
    if (!isRecord(cursor) || !Object.hasOwn(cursor, key)) return undefined
    cursor = cursor[key]
  }
  return cursor
}

function configWithField(config, path, value, unset) {
  const next = cloneValue(isRecord(config) ? config : {})
  let cursor = next
  for (let index = 0; index < path.length - 1; index += 1) {
    const key = path[index]
    if (!isRecord(cursor[key])) cursor[key] = {}
    cursor = cursor[key]
  }
  const last = path[path.length - 1]
  if (unset) delete cursor[last]
  else cursor[last] = value
  return next
}

function fieldTypeLabel(field) {
  if (field.type === 'enum') return '枚举'
  if (field.type === 'boolean') return '布尔'
  if (field.type === 'number') return '数字'
  if (field.type === 'string') return '字符串'
  if (field.type === 'object') return '对象'
  if (field.type === 'array') return '数组'
  return field.type
}

function optionLabel(value) {
  return typeof value === 'string' ? value : JSON.stringify(value)
}

function ConfigFieldControl({ field, value, disabled, onSet, onUnset }) {
  const reset = value === undefined
    ? null
    : (
      <button type="button" className="ps-button ps-button-outline ps-button-sm" onClick={onUnset} disabled={disabled}>
        恢复默认
      </button>
    )
  if (field.type === 'boolean') {
    const checked = typeof value === 'boolean' ? value : field.default === true
    return (
      <label className="ps-config-control ps-inline">
        <input
          className="ps-checkbox"
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={event => { onSet(event.target.checked) }}
        />
        <span>{value === undefined ? `默认：${field.default === true ? '开' : '关'}` : value ? '开' : '关'}</span>
        {reset}
      </label>
    )
  }
  if (field.type === 'number') {
    return (
      <span className="ps-config-control">
        <input
          className="ps-input ps-config-input-number"
          type="number"
          value={value ?? ''}
          min={field.min}
          max={field.max}
          step={field.step ?? 'any'}
          placeholder={field.default === undefined ? '未设置' : String(field.default)}
          disabled={disabled}
          onChange={event => {
            const raw = event.target.value
            if (raw === '') { onUnset(); return }
            const parsed = Number(raw)
            if (Number.isFinite(parsed)) onSet(parsed)
          }}
        />
        {reset}
      </span>
    )
  }
  if (field.type === 'string') {
    return (
      <span className="ps-config-control">
        <input
          className="ps-input"
          type="text"
          value={typeof value === 'string' ? value : ''}
          placeholder={field.default === undefined ? '未设置' : String(field.default)}
          disabled={disabled}
          onChange={event => { onSet(event.target.value) }}
        />
        {reset}
      </span>
    )
  }
  if (field.type === 'enum' && Array.isArray(field.options)) {
    const options = field.options
    let current = value === undefined ? -1 : options.findIndex(option => JSON.stringify(option) === JSON.stringify(value))
    const extra = current === -1 && value !== undefined
    return (
      <span className="ps-config-control">
        <select
          className="ps-select"
          value={String(current === -1 && extra ? options.length : current)}
          disabled={disabled}
          onChange={event => {
            const index = Number(event.target.value)
            if (index === -1) onUnset()
            else if (index >= 0 && index < options.length) onSet(options[index])
          }}
        >
          <option value="-1">使用默认{field.default === undefined ? '' : `（${optionLabel(field.default)}）`}</option>
          {options.map((option, index) => (
            <option key={`${index}-${optionLabel(option)}`} value={String(index)}>{optionLabel(option)}</option>
          ))}
          {extra ? <option value={String(options.length)}>当前值：{optionLabel(value)}</option> : null}
        </select>
        {reset}
      </span>
    )
  }
  return <span className="ps-hint">下方 JSON 编辑</span>
}

function RowConfigEditor({ row, schemaState, onChange, onClose, saving }) {
  const config = isRecord(row.config) ? row.config : {}
  const [text, setText] = useState(JSON.stringify(config, null, 2))
  const [error, setError] = useState(null)
  const [showJson, setShowJson] = useState(false)
  useEffect(() => {
    setText(JSON.stringify(isRecord(row.config) ? row.config : {}, null, 2))
    setError(null)
  }, [row.config])
  const fields = schemaState?.status === 'ready' ? (schemaState.fields ?? []) : []
  useEffect(() => {
    if (schemaState !== undefined && schemaState.status !== 'loading'
      && (schemaState.status !== 'ready' || (schemaState.fields?.length ?? 0) === 0)) {
      setShowJson(true)
    }
  }, [schemaState])
  const update = next => {
    setText(JSON.stringify(next, null, 2))
    setError(null)
    onChange(next)
  }
  const applyJson = () => {
    let parsed
    try {
      parsed = JSON.parse(text)
    } catch (caught) {
      setError(`JSON 解析失败：${messageOf(caught)}`)
      return
    }
    if (!isRecord(parsed)) {
      setError('插件配置必须是 JSON 对象')
      return
    }
    update(parsed)
  }
  return (
    <div className="ps-config-editor">
      <div className="ps-config-head">
        <span className="ps-config-title">行配置 · <code>{row.name}</code></span>
        <button type="button" className="ps-button ps-button-outline ps-button-sm" onClick={onClose}>收起</button>
      </div>
      <p className="ps-hint">字段来自插件导出的 <code>Config</code> 定义；留空或恢复默认会移除显式配置。嵌套对象展开为点路径，数组和复杂对象可直接改下方 JSON。</p>
      {schemaState === undefined || schemaState.status === 'loading'
        ? <p className="ps-loading">正在读取插件配置定义…</p>
        : null}
      {schemaState?.status === 'error'
        ? <Banner tone="warning">读取配置定义失败：{schemaState.error}</Banner>
        : null}
      {schemaState?.status === 'absent'
        ? <p className="ps-note">该插件没有导出 <code>Config</code>；可直接编辑下方 JSON。</p>
        : null}
      {schemaState?.status === 'builtin'
        ? <p className="ps-note">这是 Cordis 内置行，没有可读取的插件 Config；可直接编辑下方 JSON。</p>
        : null}
      {schemaState?.status === 'unsupported'
        ? <p className="ps-note">该插件的 <code>Config</code> 不是可枚举的 Schemastery 对象；请用下方 JSON 编辑。</p>
        : null}
      {schemaState?.status === 'unavailable'
        ? <p className="ps-note">{schemaState.error ?? '当前宿主无法读取插件配置定义。'}</p>
        : null}
      {schemaState?.status === 'ready' && fields.length > 0
        ? (
          <div className="ps-config-fields">
            {fields.map(field => {
              const value = configValueAt(config, field.path)
              const details = [
                fieldTypeLabel(field),
                field.required === true ? '必填' : null,
                field.default !== undefined ? `默认 ${JSON.stringify(field.default)}` : null,
              ].filter(Boolean).join(' · ')
              return (
                <div key={field.name} className="ps-config-field">
                  <div className="ps-config-field-label">
                    <code>{field.name}</code>
                    <span className="ps-hint">{details}</span>
                    {field.description ? <span className="ps-hint">{field.description}</span> : null}
                  </div>
                  <ConfigFieldControl
                    field={field}
                    value={value}
                    disabled={saving}
                    onSet={next => { update(configWithField(config, field.path, next, false)) }}
                    onUnset={() => { update(configWithField(config, field.path, undefined, true)) }}
                  />
                </div>
              )
            })}
          </div>
        )
        : null}
      {schemaState?.status === 'ready' && fields.length === 0
        ? <p className="ps-note">该插件的 <code>Config</code> 没有顶层字段；可直接编辑下方 JSON。</p>
        : null}
      <div className="ps-config-json-block">
        <button type="button" className="ps-button ps-button-outline ps-button-sm" onClick={() => { setShowJson(open => !open) }}>
          {showJson ? '收起 JSON 源码' : '编辑 JSON 源码'}
        </button>
        {showJson
          ? (
            <>
              <textarea
                className="ps-json ps-config-json"
                value={text}
                onChange={event => { setText(event.target.value); setError(null) }}
                spellCheck={false}
              />
              {error === null ? null : <Banner tone="error">{error}</Banner>}
              <div className="ps-json-actions">
                <button type="button" className="ps-button ps-button-outline ps-button-sm" onClick={applyJson} disabled={saving}>应用 JSON</button>
              </div>
            </>
          )
          : null}
      </div>
    </div>
  )
}

function LeafCheckbox({ checked, indeterminate, disabled, label, onChange }) {
  const assignRef = useCallback(element => {
    if (element !== null) element.indeterminate = indeterminate
  }, [indeterminate])
  return (
    <input
      ref={assignRef}
      className="ps-checkbox"
      type="checkbox"
      checked={checked}
      disabled={disabled}
      aria-label={label}
      onChange={onChange}
    />
  )
}

function CatalogLeaf({
  node, ancestors, current, env, onToggle, saving,
  configEditorKey, onOpenConfig, onCloseConfig, onConfigChange, schemaCache,
}) {
  const present = current !== undefined
  const state = present ? evaluateCondition(current.row.disabled, env) : { known: true, disabled: false }
  const conditional = present && !state.known
  const conditionText = isJsExpr(node.row.disabled)
    ? node.row.disabled.__jsExpr
    : present && isJsExpr(current.row.disabled) ? current.row.disabled.__jsExpr : ''
  const conditionLocked = conditionText.length > 0
  const checked = present && state.known && !state.disabled
  const label = rowLabel(node.row)
  const description = rowDescription(node.row)
  const row = present ? current.row : node.row
  const schemaState = schemaCache?.[node.row.name]
  return (
    <div className="ps-catalog-leaf">
      <div className="ps-tree-row">
        <LeafCheckbox
          checked={checked}
          indeterminate={conditional}
          disabled={saving || conditionLocked}
          label={conditionLocked ? `${label}（由宿主条件控制，不能直接开关）` : `${checked ? '停用' : '启用'} ${label}`}
          onChange={event => { onToggle(node, ancestors, event.target.checked) }}
        />
        <div className="ps-tree-text">
          <div className="ps-tree-title">
            <span className="ps-tree-label">{label}</span>
            {!present ? <span className="ps-badge">未添加</span> : null}
            {present && state.known && state.disabled ? <span className="ps-badge">已停用</span> : null}
            {conditional ? <span className="ps-badge ps-badge-warn" title={state.condition}>条件启用</span> : null}
            {conditionLocked && !conditional
              ? <span className="ps-badge ps-badge-warn" title={conditionText}>条件限制</span>
              : null}
            {typeof node.row.name === 'string' && node.row.name.includes('tool-registry-')
              ? <span className="ps-badge ps-badge-warn">工具根</span>
              : null}
            {sourceBadge(node.source)}
          </div>
          <div className="ps-tree-meta">
            <code>{node.row.name}</code>{typeof node.row.id === 'string' && node.row.id.length > 0 ? ` · ${node.row.id}` : ''}
          </div>
          {description ? <p className="ps-row-desc">{description}</p> : null}
        </div>
      </div>
      {row.config !== undefined
        ? (
          <details className="ps-details">
            <summary>查看配置</summary>
            <pre>{JSON.stringify(row.config, null, 2)}</pre>
          </details>
        )
        : null}
      <div className="ps-row-actions">
        {present
          ? (
            <button
              type="button"
              className="ps-button ps-button-outline ps-button-sm"
              onClick={() => { onOpenConfig(node.key, node.row.name) }}
              disabled={saving}
            >
              编辑行配置
            </button>
          )
          : <span className="ps-hint">启用后可编辑行配置</span>}
      </div>
      {present && configEditorKey === node.key
        ? (
          <RowConfigEditor
            row={current.row}
            schemaState={schemaState}
            onChange={next => { onConfigChange(node.key, next) }}
            onClose={onCloseConfig}
            saving={saving}
          />
        )
        : null}
    </div>
  )
}

function CatalogTree({
  nodes, ancestors = [], current, env, onToggle, saving,
  configEditorKey, onOpenConfig, onCloseConfig, onConfigChange, schemaCache,
}) {
  if (!Array.isArray(nodes)) return null
  return nodes.map(node => {
    if (!isRecord(node)) return null
    if (node.group === true) {
      const description = rowDescription(node.row)
      return (
        <div key={node.key} className="ps-catalog-group">
          <div className="ps-catalog-group-head">
            <span className="ps-catalog-group-title">{rowLabel(node.row)}</span>
            <span className="ps-badge">组</span>
            {sourceBadge(node.source)}
          </div>
          {description ? <p className="ps-row-desc ps-catalog-group-desc">{description}</p> : null}
          <div className="ps-tree-children">
            <CatalogTree
              nodes={node.children}
              ancestors={[...ancestors, node]}
              current={current}
              env={env}
              onToggle={onToggle}
              saving={saving}
              configEditorKey={configEditorKey}
              onOpenConfig={onOpenConfig}
              onCloseConfig={onCloseConfig}
              onConfigChange={onConfigChange}
              schemaCache={schemaCache}
            />
          </div>
        </div>
      )
    }
    return (
      <CatalogLeaf
        key={node.key}
        node={node}
        ancestors={ancestors}
        current={current.get(node.key)}
        env={env}
        onToggle={onToggle}
        saving={saving}
        configEditorKey={configEditorKey}
        onOpenConfig={onOpenConfig}
        onCloseConfig={onCloseConfig}
        onConfigChange={onConfigChange}
        schemaCache={schemaCache}
      />
    )
  })
}

function ExtraLeaf({
  leaf, env, onToggle, saving,
  configEditorKey, onOpenConfig, onCloseConfig, onConfigChange, schemaCache,
}) {
  const state = evaluateCondition(leaf.row.disabled, env)
  const conditional = !state.known
  const conditionText = isJsExpr(leaf.row.disabled) ? leaf.row.disabled.__jsExpr : ''
  const conditionLocked = conditionText.length > 0
  const checked = state.known && !state.disabled
  const label = rowLabel(leaf.row)
  const description = rowDescription(leaf.row)
  const schemaState = schemaCache?.[leaf.row.name]
  return (
    <div className="ps-catalog-leaf">
      <div className="ps-tree-row">
        <LeafCheckbox
          checked={checked}
          indeterminate={conditional}
          disabled={saving || conditionLocked}
          label={conditionLocked ? `${label}（由宿主条件控制，不能直接开关）` : `${checked ? '停用' : '启用'} ${label}`}
          onChange={event => { onToggle(leaf, event.target.checked) }}
        />
        <div className="ps-tree-text">
          <div className="ps-tree-title">
            <span className="ps-tree-label">{label}</span>
            <span className="ps-badge">当前预设独有</span>
            {conditional ? <span className="ps-badge ps-badge-warn" title={state.condition}>条件启用</span> : null}
            {conditionLocked && !conditional
              ? <span className="ps-badge ps-badge-warn" title={conditionText}>条件限制</span>
              : null}
          </div>
          <div className="ps-tree-meta">
            <code>{leaf.row.name}</code>{typeof leaf.row.id === 'string' && leaf.row.id.length > 0 ? ` · ${leaf.row.id}` : ''}
          </div>
          {description ? <p className="ps-row-desc">{description}</p> : null}
        </div>
      </div>
      {leaf.row.config !== undefined
        ? (
          <details className="ps-details">
            <summary>查看配置</summary>
            <pre>{JSON.stringify(leaf.row.config, null, 2)}</pre>
          </details>
        )
        : null}
      <div className="ps-row-actions">
        <button
          type="button"
          className="ps-button ps-button-outline ps-button-sm"
          onClick={() => { onOpenConfig(leaf.key, leaf.row.name) }}
          disabled={saving}
        >
          编辑行配置
        </button>
      </div>
      {configEditorKey === leaf.key
        ? (
          <RowConfigEditor
            row={leaf.row}
            schemaState={schemaState}
            onChange={next => { onConfigChange(leaf.key, next) }}
            onClose={onCloseConfig}
            saving={saving}
          />
        )
        : null}
    </div>
  )
}

/** Settings section for manually composing agent presets. */
function PresetConsoleSection() {
  const [state, setState] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(null)
  const [mode, setMode] = useState('list')
  const [draft, setDraft] = useState(null)
  const [original, setOriginal] = useState(null)
  const [isNew, setIsNew] = useState(false)
  const [newForm, setNewForm] = useState({ templateId: '', id: '', name: '' })
  const [formError, setFormError] = useState(null)
  const [creating, setCreating] = useState(false)
  const [error, setError] = useState(null)
  const [notice, setNotice] = useState(null)
  const [saving, setSaving] = useState(false)
  const [tab, setTab] = useState('visual')
  const [jsonText, setJsonText] = useState('')
  const [jsonError, setJsonError] = useState(null)
  const [skills, setSkills] = useState({ status: 'idle', items: [], error: null })
  const [skillsSource, setSkillsSource] = useState({ primary: '', fallback: '' })
  const [skillFilter, setSkillFilter] = useState('')
  const [manualSkill, setManualSkill] = useState('')
  const [inventory, setInventory] = useState(null)
  const [inventoryLoading, setInventoryLoading] = useState(false)
  const [inventoryError, setInventoryError] = useState(null)
  const [toolNote, setToolNote] = useState(null)
  const [toolDetail, setToolDetail] = useState({ status: 'idle', id: '', items: [], note: '', error: null })
  const [toolQuery, setToolQuery] = useState('')
  const [manualDenied, setManualDenied] = useState('')
  const [schemaCache, setSchemaCache] = useState({})
  const [configEditorKey, setConfigEditorKey] = useState(null)
  const inventoryRef = useRef(null)
  const inventoryInFlight = useRef(false)
  const skillsSeq = useRef(0)
  const toolSeq = useRef(0)
  const schemaRef = useRef(new Map())

  const refreshState = useCallback(async () => {
    const payload = await api('state')
    setState(payload)
    setLoadError(null)
    return payload
  }, [])

  const load = useCallback(async () => {
    setLoading(true)
    setLoadError(null)
    try {
      await refreshState()
    } catch (caught) {
      setLoadError(messageOf(caught))
    } finally {
      setLoading(false)
    }
  }, [refreshState])

  useEffect(() => { void load() }, [load])

  const loadInventory = useCallback(async (force = false) => {
    if (inventoryInFlight.current) return
    if (!force && inventoryRef.current !== null) return
    inventoryInFlight.current = true
    setInventoryLoading(true)
    setInventoryError(null)
    try {
      const payload = await api('inventory')
      inventoryRef.current = payload.inventory
      setInventory(payload.inventory)
    } catch (caught) {
      setInventoryError(messageOf(caught))
    } finally {
      inventoryInFlight.current = false
      setInventoryLoading(false)
    }
  }, [])

  const refreshSkills = useCallback(async (primary, fallback = '') => {
    const ticket = ++skillsSeq.current
    setSkillsSource({ primary, fallback })
    if (!primary) {
      setSkills({ status: 'idle', items: [], error: null })
      return
    }
    setSkills({ status: 'loading', items: [], error: null })
    const fetchSkills = async id => {
      const response = await api(`skills?id=${encodeURIComponent(id)}`)
      return response.skills ?? []
    }
    try {
      const items = await fetchSkills(primary)
      if (ticket === skillsSeq.current) setSkills({ status: 'ready', items, error: null })
      return
    } catch (firstError) {
      if (fallback.length > 0 && fallback !== primary) {
        try {
          const items = await fetchSkills(fallback)
          if (ticket === skillsSeq.current) setSkills({ status: 'ready', items, error: null })
          return
        } catch (secondError) {
          if (ticket === skillsSeq.current) setSkills({ status: 'error', items: [], error: messageOf(secondError) })
          return
        }
      }
      if (ticket === skillsSeq.current) setSkills({ status: 'error', items: [], error: messageOf(firstError) })
    }
  }, [])

  const loadToolDetail = useCallback(async id => {
    const target = typeof id === 'string' ? id.trim() : ''
    if (target.length === 0) return
    const ticket = ++toolSeq.current
    setToolDetail({ status: 'loading', id: target, items: [], note: '', error: null })
    try {
      const payload = await api(`tools?id=${encodeURIComponent(target)}`)
      if (ticket !== toolSeq.current) return
      setToolDetail({
        status: 'ready',
        id: target,
        items: payload.tools?.items ?? [],
        note: payload.tools?.note ?? '',
        error: null,
      })
    } catch (caught) {
      if (ticket !== toolSeq.current) return
      setToolDetail({ status: 'error', id: target, items: [], note: '', error: messageOf(caught) })
    }
  }, [])

  const loadSchema = useCallback(async name => {
    const target = typeof name === 'string' ? name.trim() : ''
    if (target.length === 0) return
    const existing = schemaRef.current.get(target)
    if (existing !== undefined) return
    schemaRef.current.set(target, { status: 'loading', fields: [] })
    setSchemaCache(Object.fromEntries(schemaRef.current.entries()))
    try {
      const payload = await api(`plugin-schema?name=${encodeURIComponent(target)}`)
      schemaRef.current.set(target, payload.schema ?? { status: 'error', fields: [], error: '插件配置定义返回为空' })
    } catch (caught) {
      schemaRef.current.set(target, { status: 'error', fields: [], error: messageOf(caught) })
    }
    setSchemaCache(Object.fromEntries(schemaRef.current.entries()))
  }, [])

  const roster = state?.roster ?? []
  const templates = useMemo(() => roster, [roster])
  const templateChoices = useMemo(() => [FULL_TEMPLATE_OPTION, ...templates], [templates])
  const writesBlocked = (state?.fileErrors?.length ?? 0) > 0
  const env = {
    platform: state?.platform ?? '',
    hasProfileContext: state?.hasProfileContext !== false,
    services: state?.services ?? {},
  }
  const currentRow = useMemo(
    () => (draft === null ? undefined : roster.find(row => row.id === draft.id)),
    [roster, draft],
  )
  const toolTargetId = useMemo(() => {
    if (draft === null) return ''
    if (!isNew && typeof draft.id === 'string' && draft.id.length > 0) return draft.id
    const base = typeof draft.base === 'string' ? draft.base : ''
    return base.length === 0 ? FULL_TEMPLATE_ID : base
  }, [draft, isNew])
  const deniedToolSet = useMemo(
    () => new Set(safeToolFilter(draft?.toolFilter).deny),
    [draft?.toolFilter],
  )
  const cuaDisabled = useMemo(() => isCuaDisabled(draft?.toolFilter), [draft?.toolFilter])
  const dirty = mode === 'edit' && draft !== null && (isNew || original === null || draftKey(draft) !== draftKey(original))
  const hasSkillTool = draft !== null && findSkillRows(draft.plugins).length > 0
  const catalog = inventory?.catalog ?? null
  const catalogIndex = useMemo(() => catalogLeafIndex(catalog?.tree ?? []), [catalog])
  const currentLeaves = useMemo(() => (draft === null ? [] : collectCurrentLeaves(draft.plugins)), [draft])
  const currentLeafMap = useMemo(() => new Map(currentLeaves.map(leaf => [leaf.key, leaf])), [currentLeaves])
  const extraLeaves = useMemo(
    () => (inventory === null ? currentLeaves : currentLeaves.filter(leaf => !catalogIndex.has(leaf.key))),
    [currentLeaves, catalogIndex, inventory],
  )

  const resetSkills = useCallback(() => {
    skillsSeq.current += 1
    setSkills({ status: 'idle', items: [], error: null })
    setSkillsSource({ primary: '', fallback: '' })
    setSkillFilter('')
    setManualSkill('')
  }, [])

  useEffect(() => {
    if (mode !== 'edit' || draft === null) return
    if (!hasSkillTool || skills.status !== 'idle') return
    void refreshSkills(draft.base || draft.id, draft.id)
  }, [mode, draft, hasSkillTool, skills.status, refreshSkills])

  useEffect(() => {
    if (mode !== 'edit' || draft === null || toolTargetId.length === 0) return
    if (toolDetail.id === toolTargetId && (toolDetail.status === 'ready' || toolDetail.status === 'loading' || toolDetail.status === 'error')) return
    void loadToolDetail(toolTargetId)
  }, [mode, draft, toolTargetId, toolDetail.id, toolDetail.status, loadToolDetail])

  const startNew = () => {
    const preferred = FULL_TEMPLATE_OPTION
    setNewForm({
      templateId: preferred.id,
      id: uniquePresetId(state),
      name: `${presetName(preferred)} 副本`,
    })
    setFormError(null)
    setError(null)
    setNotice(null)
    setToolNote(null)
    setMode('new')
  }

  const handleTemplateChange = event => {
    const nextId = event.target.value
    setNewForm(current => {
      const previous = templateChoices.find(row => row.id === current.templateId)
      const next = templateChoices.find(row => row.id === nextId)
      const previousAuto = previous === undefined ? '' : `${presetName(previous)} 副本`
      const nextAuto = next === undefined ? '' : `${presetName(next)} 副本`
      const name = current.name.trim().length === 0 || current.name === previousAuto ? nextAuto : current.name
      return { ...current, templateId: nextId, name }
    })
  }

  const createFromTemplate = async event => {
    if (event !== undefined) event.preventDefault()
    if (creating) return
    const templateId = newForm.templateId.trim()
    const id = newForm.id.trim()
    const name = newForm.name.trim()
    if (templateId.length === 0) {
      setFormError('请选择一个模板')
      return
    }
    if (!ID_PATTERN.test(id)) {
      setFormError('ID 只能使用小写字母、数字、点、下划线和连字符，且必须以字母或数字开头')
      return
    }
    if (roster.some(row => row.id === id) || (state?.presets ?? []).some(spec => spec.id === id)) {
      setFormError(`ID「${id}」已被占用`)
      return
    }
    if (name.length === 0) {
      setFormError('请填写预设名称')
      return
    }
    setCreating(true)
    setFormError(null)
    try {
      const response = await api(`template?id=${encodeURIComponent(templateId)}`)
      const template = response.template
      const next = {
        id,
        name,
        description: template.description ?? '',
        order: '100',
        base: templateId,
        toolFilter: safeToolFilter(template.toolFilter),
        plugins: normalizeGroups(template.plugins, env),
      }
      setDraft(next)
      setOriginal(null)
      setIsNew(true)
      setMode('edit')
      setError(null)
      setNotice(null)
      setToolNote(null)
      setTab('visual')
      setJsonText('')
      setJsonError(null)
      setFormError(null)
      setSkillFilter('')
      setManualSkill('')
      setToolQuery('')
      setManualDenied('')
      setConfigEditorKey(null)
      setToolDetail({ status: 'idle', id: '', items: [], note: '', error: null })
      if (findSkillRows(next.plugins).length > 0) void refreshSkills(templateId)
      else resetSkills()
      void loadInventory()
    } catch (caught) {
      setFormError(messageOf(caught))
    } finally {
      setCreating(false)
    }
  }

  const editSpec = spec => {
    const next = toDraft(spec)
    next.plugins = normalizeGroups(next.plugins, env)
    setDraft(next)
    setOriginal(cloneValue(next))
    setIsNew(false)
    setMode('edit')
    setError(null)
    setNotice(null)
    setToolNote(null)
    setTab('visual')
    setJsonText('')
    setJsonError(null)
    setSkillFilter('')
    setManualSkill('')
    setToolQuery('')
    setManualDenied('')
    setConfigEditorKey(null)
    setToolDetail({ status: 'idle', id: '', items: [], note: '', error: null })
    if (findSkillRows(next.plugins).length > 0) void refreshSkills(next.base || next.id, next.id)
    else resetSkills()
    void loadInventory()
  }

  const goList = () => {
    if (mode === 'edit' && draft !== null && (isNew || dirty)) {
      const leave = window.confirm('当前修改尚未保存，确定放弃？')
      if (!leave) return
    }
    skillsSeq.current += 1
    setMode('list')
    setDraft(null)
    setOriginal(null)
    setIsNew(false)
    setError(null)
    setNotice(null)
    setToolNote(null)
    setTab('visual')
    setJsonText('')
    setJsonError(null)
    setSkills({ status: 'idle', items: [], error: null })
    setSkillFilter('')
    setManualSkill('')
    toolSeq.current += 1
    setToolDetail({ status: 'idle', id: '', items: [], note: '', error: null })
    setToolQuery('')
    setManualDenied('')
    setConfigEditorKey(null)
  }

  const handlePersonaChange = value => {
    setDraft(current => {
      if (current === null) return current
      const plugins = cloneValue(current.plugins)
      setPersonaPrefix(plugins, value)
      return { ...current, plugins }
    })
  }

  const handleCatalogToggle = (node, ancestors, checked) => {
    if (draft === null) return
    const result = applyCatalogToggle(draft.plugins, node, ancestors, checked)
    setDraft({ ...draft, plugins: result.plugins })
    setToolNote(result.note)
  }

  const handleExtraToggle = (leaf, checked) => {
    if (draft === null) return
    const plugins = checked
      ? enableLeaf(draft.plugins, leaf.row, [])
      : disableLeaf(draft.plugins, leaf.key)
    setDraft({ ...draft, plugins })
    setToolNote(null)
  }

  const handleRowConfigChange = (key, nextConfig) => {
    setDraft(current => {
      if (current === null) return current
      const plugins = cloneValue(current.plugins)
      const found = findRowEntry(plugins, key)
      if (found === undefined) return current
      if (!isRecord(nextConfig) || Object.keys(nextConfig).length === 0) delete found.row.config
      else found.row.config = nextConfig
      return { ...current, plugins }
    })
  }

  const openConfigEditor = (key, name) => {
    setConfigEditorKey(current => current === key ? null : key)
    void loadSchema(name)
  }

  const setDeniedTools = names => {
    const deny = [...new Set(names)]
      .filter(name => typeof name === 'string' && name.trim().length > 0 && name !== TOOL_FILTER_RESERVED_TOOL)
      .map(name => name.trim())
      .sort()
    setDraft(current => current === null ? current : { ...current, toolFilter: { deny } })
  }

  const toggleDeniedTool = (name, allowed) => {
    if (name === TOOL_FILTER_RESERVED_TOOL) return
    const deny = new Set(deniedToolSet)
    if (allowed) deny.delete(name)
    else deny.add(name)
    setDeniedTools([...deny])
  }

  const addManualDeniedTool = () => {
    const name = manualDenied.trim()
    if (name.length === 0) return
    if (name.length > 256) {
      setError('工具名不能超过 256 个字符')
      return
    }
    if (name === TOOL_FILTER_RESERVED_TOOL) {
      setError('run_code 是 PTC 程序入口，不能写进工具屏蔽列表')
      return
    }
    setError(null)
    setDeniedTools([...deniedToolSet, name])
    setManualDenied('')
  }

  const toggleSkill = (name, allowed) => {
    if (allowed && cuaDisabled && name === CUA_SKILL_NAME) return
    setDraft(current => {
      if (current === null) return current
      const excluded = getExcludedSkills(current.plugins)
      if (allowed) excluded.delete(name)
      else excluded.add(name)
      const plugins = cloneValue(current.plugins)
      setExcludedSkills(plugins, excluded)
      return { ...current, plugins }
    })
  }

  const addManualSkill = () => {
    const name = manualSkill.trim()
    if (name.length === 0) return
    if (!SKILL_PATTERN.test(name)) {
      setError('技能名只能使用小写字母、数字和连字符')
      return
    }
    setError(null)
    setDraft(current => {
      if (current === null) return current
      const excluded = getExcludedSkills(current.plugins)
      excluded.add(name)
      const plugins = cloneValue(current.plugins)
      setExcludedSkills(plugins, excluded)
      return { ...current, plugins }
    })
    setManualSkill('')
  }

  const parseJsonPlugins = () => {
    let parsed
    try {
      parsed = JSON.parse(jsonText)
    } catch (caught) {
      setJsonError(`JSON 解析失败：${messageOf(caught)}`)
      return null
    }
    try {
      validatePlugins(parsed)
    } catch (caught) {
      setJsonError(messageOf(caught))
      return null
    }
    const normalized = normalizeGroups(parsed, env)
    setJsonError(null)
    return normalized
  }

  const applyJson = () => {
    const parsed = parseJsonPlugins()
    if (parsed === null) return null
    setDraft(current => current === null ? current : { ...current, plugins: parsed })
    return parsed
  }

  const openJsonTab = () => {
    if (draft === null || tab === 'json') return
    setJsonText(JSON.stringify(draft.plugins, null, 2))
    setJsonError(null)
    setTab('json')
  }

  const openVisualTab = () => {
    if (tab !== 'json') return
    const parsed = parseJsonPlugins()
    if (parsed === null) return
    setDraft(current => current === null ? current : { ...current, plugins: parsed })
    setJsonText('')
    setTab('visual')
  }

  const saveDraft = async () => {
    if (draft === null || saving) return
    if (writesBlocked) {
      setError('预设数据文件存在错误，请先修复数据文件后再保存')
      return
    }
    let plugins = draft.plugins
    if (tab === 'json') {
      const parsed = parseJsonPlugins()
      if (parsed === null) return
      plugins = parsed
      setDraft(current => current === null ? current : { ...current, plugins: parsed })
    }
    plugins = normalizeGroups(plugins, env)
    const toolFilter = safeToolFilter(draft.toolFilter)
    setDraft(current => current === null ? current : { ...current, plugins, toolFilter })
    const id = draft.id.trim()
    const name = draft.name.trim()
    const description = draft.description.trim()
    if (!ID_PATTERN.test(id)) {
      setError('ID 只能使用小写字母、数字、点、下划线和连字符，且必须以字母或数字开头')
      return
    }
    if (name.length === 0) {
      setError('预设名称不能为空')
      return
    }
    const order = draft.order === '' ? 100 : Number(draft.order)
    if (!Number.isFinite(order)) {
      setError('排序必须是数字')
      return
    }
    try {
      validatePlugins(plugins)
    } catch (caught) {
      setError(messageOf(caught))
      return
    }
    const dependencyConflicts = findDependencyConflicts(plugins, env)
    if (dependencyConflicts.length > 0) {
      setError(`依赖冲突：${formatDependencyConflicts(dependencyConflicts, plugins)}。请启用/加入依赖行，或停用依赖它的行后再保存。`)
      return
    }
    setSaving(true)
    setError(null)
    setNotice(null)
    try {
      const response = await api('save', {
        method: 'POST',
        body: {
          create: isNew,
          preset: {
            id,
            name,
            description,
            order,
            base: draft.base,
            toolFilter,
            plugins,
          },
        },
      })
      const next = toDraft(response.preset)
      next.plugins = normalizeGroups(next.plugins, env)
      setDraft(next)
      setOriginal(cloneValue(next))
      setIsNew(false)
      setMode('edit')
      setTab('visual')
      setJsonText('')
      setJsonError(null)
      setToolNote(null)
      setNotice('已保存。新会话会使用新版本；已经开始的会话保持原组合。可在「Agent 预设」页把它设为默认。')
      void loadInventory(true)
      void loadToolDetail(id)
      try {
        await refreshState()
      } catch (caught) {
        setError(`已保存，但刷新列表失败：${messageOf(caught)}`)
      }
    } catch (caught) {
      setError(messageOf(caught))
    } finally {
      setSaving(false)
    }
  }

  const deleteDraft = async () => {
    if (draft === null || saving) return
    if (isNew) {
      goList()
      return
    }
    if (!window.confirm(`确定删除自定义预设「${draft.name || draft.id}」？此操作不可撤销。`)) return
    setSaving(true)
    setError(null)
    try {
      await api('delete', { method: 'POST', body: { id: draft.id } })
      await refreshState()
      void loadInventory(true)
      skillsSeq.current += 1
      setMode('list')
      setDraft(null)
      setOriginal(null)
      setIsNew(false)
      setNotice(null)
      setError(null)
      setToolNote(null)
      setTab('visual')
      setJsonText('')
      setJsonError(null)
      setSkills({ status: 'idle', items: [], error: null })
      setSkillFilter('')
      setManualSkill('')
      toolSeq.current += 1
      setToolDetail({ status: 'idle', id: '', items: [], note: '', error: null })
      setToolQuery('')
      setManualDenied('')
      setConfigEditorKey(null)
    } catch (caught) {
      setError(messageOf(caught))
    } finally {
      setSaving(false)
    }
  }

  const excludedSkills = draft === null ? new Set() : getExcludedSkills(draft.plugins)
  const effectiveExcludedSkills = cuaDisabled
    ? new Set([...excludedSkills, CUA_SKILL_NAME])
    : excludedSkills
  const skillItems = skills.items.map(item => ({ ...item, manual: false }))
  const skillNames = new Set(skillItems.map(item => item.name))
  for (const name of effectiveExcludedSkills) {
    if (!skillNames.has(name)) skillItems.push({ name, description: '当前模板的技能清单没有返回这个名称。', source: 'manual', manual: true })
  }
  const visibleSkills = skillItems.filter(item => {
    const query = skillFilter.trim().toLowerCase()
    if (query.length === 0) return true
    return item.name.toLowerCase().includes(query) || (item.description ?? '').toLowerCase().includes(query)
  })

  const selectedTemplate = newForm.templateId.length === 0
    ? undefined
    : templateChoices.find(row => row.id === newForm.templateId)
  const hostPromptSections = inventory?.hostPrompt?.sections ?? []
  const harnessIdentity = hostPromptSections.find(section => section.name === 'harness:identity')?.text ?? ''
  const otherHostSections = hostPromptSections.filter(
    section => section.name !== 'harness:identity' && typeof section.text === 'string' && section.text.trim().length > 0,
  )
  const catalogLeavesCount = inventory?.catalog?.counts?.leaves ?? 0
  const catalogPresentCount = currentLeaves.filter(leaf => catalogIndex.has(leaf.key)).length
  const catalogWarnings = inventory?.catalog?.warnings ?? []
  const deniedTools = [...deniedToolSet].sort()
  const visibleToolItems = (toolDetail.items ?? []).filter(tool => {
    const query = toolQuery.trim().toLowerCase()
    if (query.length === 0) return true
    return tool.name.toLowerCase().includes(query)
      || (tool.description ?? '').toLowerCase().includes(query)
      || toolLabel(tool.name).toLowerCase().includes(query)
      || toolDescription(tool.name).toLowerCase().includes(query)
  })

  if (loading && state === null) {
    return <div className="ps-root"><p className="ps-loading">正在读取预设…</p></div>
  }

  if (loadError !== null && state === null) {
    return (
      <div className="ps-root">
        <Banner tone="error">读取预设失败：{loadError}</Banner>
        <div><button type="button" className="ps-button ps-button-outline" onClick={() => { void load() }}>重试</button></div>
      </div>
    )
  }

  return (
    <section className="ps-root">
      <header className="ps-header">
        <h2 className="ps-title">手动创建预设</h2>
        <p className="ps-intro">
          以现有预设为模板，手工修改系统提示词、开关插件行、调整每个插件的参数、按工具名逐个屏蔽模型工具、屏蔽技能。全量目录会列出所有预设的插件行以及宿主层的 link 插件和常驻工具（例如 forget），每个条目和模型工具都带中文说明。保存后，新会话可在「Agent 预设」页选用或设为默认。
        </p>
        <p className="ps-note">预设是一个插件行列表；宿主插件由 profile 统一加载，不能按预设卸载，但宿主工具可以在预设里按名称隐藏。这里保留完整 JSON 编辑，并额外提供插件行配置与逐工具屏蔽。</p>
      </header>

      {state?.fileErrors?.length > 0
        ? <Banner tone="error">{state.fileErrors.join('；')}</Banner>
        : null}
      {loadError !== null
        ? <Banner tone="error">读取预设失败：{loadError}</Banner>
        : null}

      {mode === 'list'
        ? (
          <>
            <div className="ps-toolbar">
              <span className="ps-count">我的预设：{state?.presets?.length ?? 0}</span>
              <div className="ps-actions">
                <button type="button" className="ps-button ps-button-outline ps-button-sm" onClick={() => { void load() }}>刷新</button>
                <button type="button" className="ps-button ps-button-primary" disabled={writesBlocked} onClick={startNew}>＋ 新建预设</button>
              </div>
            </div>
            {writesBlocked ? <p className="ps-hint">预设数据文件存在错误，当前不能新建或保存；请先修复数据文件。</p> : null}
            {(state?.presets?.length ?? 0) === 0
              ? (
                <div className="ps-empty">
                  <h3 className="ps-empty-title">还没有自定义预设</h3>
                  <p className="ps-empty-text">选一个现有预设作为模板，改提示词和工具，做一份只属于你的模式。</p>
                  <button type="button" className="ps-button ps-button-primary" disabled={writesBlocked} onClick={startNew}>从模板创建</button>
                </div>
              )
              : (
                <div className="ps-cards">
                  {(state?.presets ?? []).map(spec => (
                    <article key={spec.id} className="ps-card">
                      <button type="button" className="ps-card-main" onClick={() => { editSpec(spec) }} aria-label={`编辑预设 ${spec.name}`}>
                        <span className="ps-card-head">
                          <span className="ps-card-title">{spec.name}</span>
                          {spec.isDefault === true ? <span className="ps-tag ps-tag-primary">新会话默认</span> : null}
                        </span>
                        <code className="ps-card-id">{spec.id}</code>
                        <p className="ps-card-desc">{spec.description || '（没有说明）'}</p>
                        <span className="ps-card-meta">
                          {spec.base ? <span className="ps-tag">模板 {templateBaseLabel(spec.base)}</span> : null}
                          {spec.broken !== undefined || spec.registrationError !== undefined
                            ? <span className="ps-tag ps-tag-danger">加载失败</span>
                            : null}
                          <span className="ps-tag">点击编辑</span>
                        </span>
                      </button>
                    </article>
                  ))}
                </div>
              )}
            <p className="ps-note">基础预设的启用/停用与默认选择仍在「Agent 预设」页；这里只管理由本插件创建的自定义预设。</p>
            <details className="ps-migration">
              <summary>迁移说明：把预设带到另一个 HOME</summary>
              <div className="ps-migration-body">
                <p className="ps-hint">当前数据文件：<code>{state?.dataFile ?? '<DSH_HOME>/preset-console/presets.json'}</code></p>
                <ol className="ps-migration-steps">
                  <li>在目标 HOME 的 profile 中安装本插件，以及预设用到的其他插件。</li>
                  <li>关闭目标 HOME 的 DSH，把上面的文件复制到 <code>{'<目标 HOME>/preset-console/presets.json'}</code>；目标目录不存在时新建。</li>
                  <li>目标 HOME 已有预设时，先备份原文件，再合并两个文件的 <code>presets</code> 数组；重复 ID 会让数据文件报错，同一个 ID 只保留一条。</li>
                  <li>启动目标 DSH，在「Agent 预设」页选择或设为默认。新会话生效，已开始的会话保持不变。</li>
                </ol>
                <p className="ps-hint">预设文件不含 API Key 和插件源码。</p>
              </div>
            </details>
          </>
        )
        : null}

      {mode === 'new'
        ? (
          <>
            <div className="ps-actions">
              <button type="button" className="ps-button ps-button-sm" onClick={goList}>← 返回我的预设</button>
            </div>
            <form className="ps-panel ps-form" onSubmit={createFromTemplate}>
              <div className="ps-section-head">
                <h3 className="ps-section-title">从模板创建</h3>
                <p className="ps-section-desc">选择一个内置或自定义预设作为起点。创建后会把完整组合复制到一个新的自定义预设中，之后互不影响。</p>
              </div>
              {formError === null ? null : <Banner tone="error">{formError}</Banner>}
              <label className="ps-field">
                <span className="ps-label">模板</span>
                <select className="ps-select" value={newForm.templateId} onChange={handleTemplateChange} disabled={creating}>
                  {templateChoices.map(row => (
                    <option key={row.id} value={row.id} disabled={row.broken !== undefined}>
                      {presetName(row)}（{row.id === FULL_TEMPLATE_ID ? '完整兼容组合' : row.id}）{row.broken === undefined ? '' : ' — 加载失败'}
                    </option>
                  ))}
                </select>
                {selectedTemplate === undefined
                  ? null
                  : (
                    <span className="ps-hint">
                      {selectedTemplate.description || BUILT_IN_DESCRIPTIONS[selectedTemplate.id] || '没有说明'} · ID: {selectedTemplate.id}
                    </span>
                  )}
              </label>
              <div className="ps-field-row">
                <label className="ps-field">
                  <span className="ps-label">预设名称</span>
                  <input
                    className="ps-input"
                    value={newForm.name}
                    maxLength={120}
                    onChange={event => { setNewForm(current => ({ ...current, name: event.target.value })) }}
                    placeholder="例如：我的日常模式"
                    disabled={creating}
                  />
                </label>
                <label className="ps-field">
                  <span className="ps-label">预设 ID</span>
                  <input
                    className="ps-input"
                    value={newForm.id}
                    maxLength={64}
                    onChange={event => { setNewForm(current => ({ ...current, id: event.target.value })) }}
                    placeholder="my-preset-1"
                    disabled={creating}
                    spellCheck={false}
                  />
                </label>
              </div>
              <p className="ps-hint">ID 只用于会话记录和内部引用，创建后不可修改；请使用小写字母、数字、点、下划线和连字符。</p>
              <div className="ps-actions">
                <button type="submit" className="ps-button ps-button-primary" disabled={creating || writesBlocked || selectedTemplate === undefined}>
                  {creating ? '正在读取模板…' : '创建并编辑'}
                </button>
                <button type="button" className="ps-button ps-button-outline" onClick={goList} disabled={creating}>取消</button>
              </div>
            </form>
          </>
        )
        : null}

      {mode === 'edit' && draft !== null
        ? (
          <>
            <div className="ps-actions">
              <button type="button" className="ps-button ps-button-sm" onClick={goList} disabled={saving}>← 返回我的预设</button>
            </div>
            <div className="ps-editor-head">
              <div className="ps-editor-heading">
                <h3 className="ps-editor-title">{isNew ? '创建预设' : `编辑预设 · ${draft.name || draft.id}`}</h3>
                <p className="ps-editor-sub">
                  ID：<code>{draft.id}</code>
                  {draft.base ? ` · 模板：${templateBaseLabel(draft.base)}` : ''}
                </p>
                <div className="ps-card-meta">
                  {currentRow?.isDefault === true ? <span className="ps-tag ps-tag-primary">新会话默认</span> : null}
                  {currentRow?.broken !== undefined
                    ? <span className="ps-tag ps-tag-danger" title={currentRow.broken}>当前加载失败</span>
                    : null}
                </div>
              </div>
              <div className="ps-actions">
                <button type="button" className="ps-button ps-button-primary" onClick={() => { void saveDraft() }} disabled={saving || writesBlocked}>
                  {saving ? '保存中…' : '保存'}
                </button>
                <button type="button" className="ps-button ps-button-danger" onClick={() => { void deleteDraft() }} disabled={saving}>
                  {isNew ? '放弃' : '删除'}
                </button>
              </div>
            </div>

            {error === null ? null : <Banner tone="error">{error}</Banner>}
            {notice === null ? null : <Banner tone="success">{notice}</Banner>}
            {writesBlocked ? <Banner tone="error">预设数据文件存在错误，当前不能保存；请先修复数据文件。</Banner> : null}
            {currentRow?.registrationError !== undefined ? <Banner tone="warning">注册失败：{currentRow.registrationError}</Banner> : null}

            <div className="ps-panel">
              <div className="ps-section-head">
                <h3 className="ps-section-title">基本信息</h3>
                <p className="ps-section-desc">名称和说明会出现在「Agent 预设」的卡片里。排序数字越小越靠前。</p>
              </div>
              <div className="ps-field-row">
                <label className="ps-field">
                  <span className="ps-label">预设名称</span>
                  <input
                    className="ps-input"
                    value={draft.name}
                    maxLength={120}
                    onChange={event => { setDraft(current => current === null ? current : { ...current, name: event.target.value }) }}
                    disabled={saving}
                  />
                </label>
                <label className="ps-field">
                  <span className="ps-label">排序</span>
                  <input
                    className="ps-input"
                    type="number"
                    value={draft.order}
                    onChange={event => { setDraft(current => current === null ? current : { ...current, order: event.target.value }) }}
                    disabled={saving}
                  />
                </label>
              </div>
              <div className="ps-field-row">
                <label className="ps-field">
                  <span className="ps-label">预设 ID</span>
                  <input className="ps-input" value={draft.id} disabled readOnly spellCheck={false} />
                  <span className="ps-hint">{isNew ? '创建后不可修改。' : 'ID 创建后不可修改；要换 ID 请新建一个预设。'}</span>
                </label>
                <label className="ps-field">
                  <span className="ps-label">模板</span>
                  <input className="ps-input" value={draft.base ? templateBaseLabel(draft.base) : '（无）'} disabled readOnly />
                </label>
              </div>
              <label className="ps-field">
                <span className="ps-label">说明</span>
                <textarea
                  className="ps-textarea"
                  value={draft.description}
                  maxLength={800}
                  rows={3}
                  onChange={event => { setDraft(current => current === null ? current : { ...current, description: event.target.value }) }}
                  placeholder="这个模式适合做什么？"
                  disabled={saving}
                />
              </label>
            </div>

            <div className="ps-tabs" role="tablist" aria-label="编辑方式">
              <button type="button" role="tab" aria-selected={tab === 'visual'} className={`ps-tab${tab === 'visual' ? ' ps-tab-active' : ''}`} onClick={openVisualTab}>可视化</button>
              <button type="button" role="tab" aria-selected={tab === 'json'} className={`ps-tab${tab === 'json' ? ' ps-tab-active' : ''}`} onClick={openJsonTab}>JSON 源码</button>
            </div>

            {tab === 'visual'
              ? (
                <>
                  <div className="ps-panel">
                    <div className="ps-section-head">
                      <h3 className="ps-section-title">系统提示词</h3>
                      <p className="ps-section-desc">这里只修改预设的 persona 前缀。完整的系统提示还包含宿主固定身份句，以及工具、技能和其他插件贡献的提示；宿主级部分在下方只读显示。</p>
                    </div>
                    <textarea
                      className="ps-textarea"
                      value={getPersonaPrefix(draft.plugins)}
                      rows={9}
                      onChange={event => { handlePersonaChange(event.target.value) }}
                      placeholder="You are a coding agent powered by the {{model}} model."
                      disabled={saving}
                    />
                    {findPersonaRow(draft.plugins) === undefined
                      ? <p className="ps-hint">当前模板没有 persona 行；填写内容并保存时会自动在开头新增一行。</p>
                      : null}
                    <p className="ps-hint">支持 <code>{'{{model}}'}</code> 占位符，由 DSH 在模型请求时替换。</p>
                    {harnessIdentity.length > 0
                      ? (
                        <div className="ps-identity">
                          <span className="ps-identity-label">宿主固定身份句（只读） · <code>harness:identity</code></span>
                          <code className="ps-identity-text">{harnessIdentity}</code>
                          <p className="ps-hint">这句由宿主 system-prompt 提供，不是 persona 行，也不受预设开关控制；所有预设默认都有。</p>
                        </div>
                      )
                      : null}
                  </div>

                  <div className="ps-panel">
                    <div className="ps-section-head">
                      <h3 className="ps-section-title">工具与插件（全量目录）</h3>
                      <p className="ps-section-desc">下面列出从所有预设合并出的全部插件行。当前预设没有的条目也会显示为未勾选；勾选后会加入当前预设，必要时连同其分组一起加入。每个条目下方都有中文说明；这里的开关作用于整行插件行，一个插件行可能注册多个模型工具，若只想隐藏其中某几个工具，用下方「逐个工具」的屏蔽列表。每行还可以通过「编辑行配置」调整插件导出的 Config 字段（例如 <code>dsh-tool-jobs</code> 的 <code>allowWait</code>）。</p>
                    </div>
                    {toolNote === null ? null : <Banner tone="warning">{toolNote}</Banner>}
                    {inventory !== null && inventoryError !== null
                      ? <Banner tone="warning">刷新全量目录失败：{inventoryError}</Banner>
                      : null}
                    {catalogWarnings.length > 0
                      ? <Banner tone="warning">目录合并提示：{catalogWarnings.join('；')}</Banner>
                      : null}
                    {inventory === null
                      ? (
                        <>
                          {inventoryLoading ? <p className="ps-loading">正在读取全部预设的插件目录…</p> : null}
                          {inventoryError !== null ? <Banner tone="error">读取全量目录失败：{inventoryError}</Banner> : null}
                          {!inventoryLoading
                            ? (
                              <div>
                                <button type="button" className="ps-button ps-button-outline ps-button-sm" onClick={() => { void loadInventory(true) }}>
                                  重新读取目录
                                </button>
                              </div>
                            )
                            : null}
                        </>
                      )
                      : (
                        <>
                          <div className="ps-catalog-meta">
                            <span>全量目录：{catalogLeavesCount} 个可开关项</span>
                            <span>当前预设已包含：{catalogPresentCount} 个</span>
                            {inventoryLoading ? <span>正在刷新…</span> : null}
                          </div>
                          <p className="ps-hint">分组行只作结构，实际开关在每个工具/插件行上。标准终端与持久终端工具注册同名工具，原生/PTC 工具根互斥：勾选其中一项会自动停用另一项；缺失分组首次加入时会带上组内服务和成员。带 <code>!!js</code> 平台/宿主条件的行由环境自动决定，不能通过复选框强制开关；需要改条件时用 JSON 源码编辑。</p>
                          <div className="ps-tree ps-catalog-tree">
                            <CatalogTree
                              nodes={inventory.catalog.tree}
                              current={currentLeafMap}
                              env={env}
                              onToggle={handleCatalogToggle}
                              saving={saving}
                              configEditorKey={configEditorKey}
                              onOpenConfig={openConfigEditor}
                              onCloseConfig={() => { setConfigEditorKey(null) }}
                              onConfigChange={handleRowConfigChange}
                              schemaCache={schemaCache}
                            />
                          </div>
                          {extraLeaves.length > 0
                            ? (
                              <div className="ps-extra-leaves">
                                <h4 className="ps-subhead">当前预设独有的额外行</h4>
                                <div className="ps-tree">
                                  {extraLeaves.map(leaf => (
                                    <ExtraLeaf
                                      key={leaf.key}
                                      leaf={leaf}
                                      env={env}
                                      onToggle={handleExtraToggle}
                                      saving={saving}
                                      configEditorKey={configEditorKey}
                                      onOpenConfig={openConfigEditor}
                                      onCloseConfig={() => { setConfigEditorKey(null) }}
                                      onConfigChange={handleRowConfigChange}
                                      schemaCache={schemaCache}
                                    />
                                  ))}
                                </div>
                              </div>
                            )
                            : null}
                        </>
                      )}
                  </div>

                  <div className="ps-panel">
                    <div className="ps-section-head">
                      <h3 className="ps-section-title">逐个工具（深度配置）</h3>
                      <p className="ps-section-desc">
                        读取 {toolTargetId === FULL_TEMPLATE_ID ? '全量基础（虚拟模板，保存后读取实际工具表）' : toolTargetId === 'standard' ? '标准模板' : `预设「${toolTargetId}」`} 中模型可见的工具及其参数；每个工具显示中文名称、中文用途和原始工具说明。取消勾选会把工具名加入预设的屏蔽列表；普通插件行仍然加载，只是模型看不到该工具。保存后对新会话生效。
                      </p>
                    </div>
                    <p className="ps-hint">当前列表 {toolDetail.items.length} 个工具，已屏蔽 {deniedTools.length} 个。工具明细反映当前已保存的预设；新建预设使用所选模板。全量基础是虚拟模板，保存前没有独立作用域，保存后再点「刷新工具明细」读取真实工具表。修改插件行或行配置后，请先保存，再刷新。普通插件独立注册的系统提示段落不会随工具屏蔽一起删除；宿主 CUA 会按预设跳过电脑操作工具及其 CUA 提示段，并自动隐藏 computer-use 技能。</p>
                    {toolDetail.note ? <Banner tone="warning">{toolDetail.note}</Banner> : null}
                    {toolDetail.status === 'loading' ? <p className="ps-loading">正在读取预设可见工具…</p> : null}
                    {toolDetail.status === 'error'
                      ? <Banner tone="warning">读取工具明细失败：{toolDetail.error}。仍可在下方手动输入要屏蔽的工具名。</Banner>
                      : null}
                    <div className="ps-skill-tools">
                      <input
                        className="ps-input"
                        value={toolQuery}
                        onChange={event => { setToolQuery(event.target.value) }}
                        placeholder="搜索工具名或说明…"
                      />
                      <button
                        type="button"
                        className="ps-button ps-button-outline ps-button-sm"
                        onClick={() => { void loadToolDetail(toolTargetId) }}
                        disabled={toolDetail.status === 'loading'}
                      >
                        刷新工具明细
                      </button>
                    </div>
                    {(inventory?.runtimeTools?.length ?? 0) > 0
                      ? (
                        <p className="ps-hint">
                          运行时工具 {inventory.runtimeTools.map(tool => tool.name).join('、')} 由 Agent 创建时注册；cua_run_code 可在上方按预设屏蔽，屏蔽后该预设不会创建 CUA 工具。
                        </p>
                      )
                      : null}
                    {toolDetail.status === 'ready' && visibleToolItems.length > 0
                      ? (
                        <div className="ps-tool-list">
                          {visibleToolItems.map(tool => {
                            const denied = deniedToolSet.has(tool.name)
                            const protectedTool = tool.name === TOOL_FILTER_RESERVED_TOOL
                            return (
                              <div key={tool.name} className="ps-tool-row">
                                <input
                                  className="ps-checkbox"
                                  type="checkbox"
                                  checked={!denied}
                                  disabled={saving || protectedTool}
                                  aria-label={`${denied ? '允许' : '屏蔽'} ${tool.name}`}
                                  onChange={event => { toggleDeniedTool(tool.name, event.target.checked) }}
                                />
                                <div className="ps-tree-text">
                                  <div className="ps-tree-title">
                                    <span className="ps-tree-label">{toolLabel(tool.name)}</span>
                                    <span className="ps-badge">{tool.runtime ? '运行时' : tool.source === 'host' ? '宿主/全局' : '预设作用域'}</span>
                                    {denied ? <span className="ps-badge ps-badge-warn">已屏蔽</span> : null}
                                    {protectedTool ? <span className="ps-badge ps-badge-warn">PTC 入口，不可屏蔽</span> : null}
                                  </div>
                                  <div className="ps-host-meta"><code>{tool.name}</code></div>
                                  <ToolCopy name={tool.name} description={tool.description} />
                                  {tool.parameterRows?.length > 0
                                    ? (
                                      <div className="ps-tool-params">
                                        {tool.parameterRows.map(param => (
                                          <span key={param.name} className="ps-param-chip" title={param.description ?? ''}>
                                            <code>{param.name}</code>{param.required ? '*' : ''} · {param.type}
                                            {param.options ? ` · ${param.options.map(optionLabel).join(' / ')}` : ''}
                                          </span>
                                        ))}
                                      </div>
                                    )
                                    : tool.runtime
                                      ? <div className="ps-hint">运行时工具，参数与工具定义由宿主提供者按 Agent 注册。</div>
                                      : <div className="ps-hint">无参数</div>}
                                  {tool.parameters
                                    ? (
                                      <details className="ps-details ps-tool-schema">
                                        <summary>工具参数 JSON Schema</summary>
                                        <pre>{JSON.stringify(tool.parameters, null, 2)}</pre>
                                      </details>
                                    )
                                    : null}
                                  {tool.parametersTruncated ? <p className="ps-hint">参数 schema 过大，未在页面展开。</p> : null}
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      )
                      : null}
                    {toolDetail.status === 'ready' && toolDetail.items.length > 0 && visibleToolItems.length === 0
                      ? <p className="ps-note">没有匹配的工具。</p>
                      : null}
                    {toolDetail.status === 'ready' && toolDetail.items.length === 0 && toolDetail.note.length === 0
                      ? <p className="ps-note">当前作用域没有返回可见工具。</p>
                      : null}
                    <div className="ps-skill-add">
                      <input
                        className="ps-input"
                        value={manualDenied}
                        onChange={event => { setManualDenied(event.target.value) }}
                        onKeyDown={event => { if (event.key === 'Enter') { event.preventDefault(); addManualDeniedTool() } }}
                        placeholder="手动屏蔽当前列表之外的工具名，例如 mcp__srv__read_tools"
                        disabled={saving}
                        spellCheck={false}
                      />
                      <button
                        type="button"
                        className="ps-button ps-button-outline ps-button-sm"
                        onClick={addManualDeniedTool}
                        disabled={saving || manualDenied.trim().length === 0}
                      >
                        屏蔽
                      </button>
                    </div>
                    {deniedTools.length > 0
                      ? (
                        <div className="ps-denied-tools">
                          <span className="ps-hint">已屏蔽工具：</span>
                          {deniedTools.map(name => (
                            <span key={name} className="ps-denied-chip">
                              <code>{name}</code>
                              <button
                                type="button"
                                className="ps-chip-remove"
                                aria-label={`取消屏蔽 ${name}`}
                                onClick={() => { setDeniedTools(deniedTools.filter(item => item !== name)) }}
                                disabled={saving}
                              >
                                ×
                              </button>
                            </span>
                          ))}
                        </div>
                      )
                      : null}
                    <p className="ps-hint">保存时，如果屏蔽列表非空，会自动追加一条 <code>preset-console-tool-filter</code> 行；它只对之后新建、使用该预设的 Agent 生效。已经开始的会话不会回写。屏蔽普通工具不会删除插件独立注册的提示段落；屏蔽 cua_run_code 时宿主 CUA 不会为该预设注册电脑操作工具，computer-use 技能也会一起隐藏。</p>
                  </div>

                  <div className="ps-panel">
                    <div className="ps-section-head">
                      <h3 className="ps-section-title">宿主常驻（所有预设共享）</h3>
                      <p className="ps-section-desc">这些插件和工具来自 profile 的 link/npm 安装或宿主运行时，全局生效，不属于某个预设，不能在这个页面按预设卸载。宿主工具可以在上方「逐个工具」里按预设屏蔽；cua_run_code 也可按预设屏蔽，宿主 CUA 会跳过该预设的注册。forget（旧版为 compress）、文件认领和公共黑板等就在这里。</p>
                    </div>
                    {inventory === null
                      ? <p className="ps-loading">正在读取宿主插件与工具…</p>
                      : (
                        <>
                          {inventory.profilePlugins?.error
                            ? <Banner tone="warning">读取 profile 插件失败：{inventory.profilePlugins.error}</Banner>
                            : null}
                          {(inventory.profilePlugins?.items?.length ?? 0) > 0
                            ? (
                              <div className="ps-host-section">
                                <h4 className="ps-subhead">宿主插件（profile 安装）</h4>
                                <div className="ps-host-list">
                                  {(inventory.profilePlugins.items ?? []).map(plugin => (
                                    <div key={plugin.name} className="ps-host-row">
                                      <input className="ps-checkbox" type="checkbox" checked disabled onChange={() => {}} aria-label={`${plugin.name} 已安装`} />
                                      <div className="ps-host-text">
                                        <span className="ps-host-name">{PROFILE_PLUGIN_LABELS[plugin.name] ?? plugin.name}</span>
                                        <span className="ps-host-meta"><code>{plugin.name}</code> · {plugin.spec}{plugin.linked ? ' · link' : ''}</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )
                            : null}
                          {inventory.hostTools?.error
                            ? <Banner tone="warning">读取宿主工具失败：{inventory.hostTools.error}</Banner>
                            : null}
                          {((inventory.hostTools?.items?.length ?? 0) + (inventory.runtimeTools?.length ?? 0)) > 0
                            ? (
                              <div className="ps-host-section">
                                <h4 className="ps-subhead">宿主 / 运行时工具（全局注册，可按预设屏蔽）</h4>
                                <p className="ps-hint">这些工具由宿主插件或运行时注册。勾选表示当前预设允许模型使用；取消勾选会把工具名加入当前预设的 <code>toolFilter.deny</code>，插件本身仍由 profile 全局加载，不影响其他预设。保存后对新建 Agent 生效。cua_run_code 由 CUA 在 Agent 创建时注册，屏蔽后该预设的 Agent 不再获得电脑操作工具，computer-use 技能会随之一并隐藏。其中 team_task_* 等可能只在特定模式下出现。forget（旧版为 compress）来自 dsh-context-forgetting（原 dsh-context-decay），文件认领工具来自 dsh-file-claim。</p>
                                <div className="ps-host-tools">
                                  {(inventory.hostTools?.items ?? []).map(tool => {
                                    const denied = deniedToolSet.has(tool.name)
                                    const protectedTool = tool.name === TOOL_FILTER_RESERVED_TOOL
                                    return (
                                      <div key={tool.name} className="ps-host-tool-row">
                                        <input
                                          className="ps-checkbox"
                                          type="checkbox"
                                          checked={!denied}
                                          disabled={saving || protectedTool}
                                          aria-label={`${denied ? '允许' : '屏蔽'} ${tool.name}（当前预设）`}
                                          onChange={event => { toggleDeniedTool(tool.name, event.target.checked) }}
                                        />
                                        <div className="ps-tree-text">
                                          <div className="ps-tree-title">
                                            <span className="ps-tree-label">{toolLabel(tool.name)}</span>
                                            {HOST_TOOL_SOURCES[tool.name] !== undefined
                                              ? <span className="ps-badge">{HOST_TOOL_SOURCES[tool.name]}</span>
                                              : <span className="ps-badge">宿主工具</span>}
                                            {denied ? <span className="ps-badge ps-badge-warn">当前预设已屏蔽</span> : null}
                                            {protectedTool ? <span className="ps-badge ps-badge-warn">PTC 入口，不可屏蔽</span> : null}
                                          </div>
                                          <div className="ps-host-meta"><code>{tool.name}</code></div>
                                          <ToolCopy name={tool.name} description={tool.description} />
                                        </div>
                                      </div>
                                    )
                                  })}
                                  {(inventory.runtimeTools ?? []).map(tool => {
                                    const denied = deniedToolSet.has(tool.name)
                                    return (
                                      <div key={tool.name} className="ps-host-tool-row">
                                        <input
                                          className="ps-checkbox"
                                          type="checkbox"
                                          checked={!denied}
                                          disabled={saving}
                                          aria-label={`${denied ? '允许' : '屏蔽'} ${tool.name}（当前预设）`}
                                          onChange={event => { toggleDeniedTool(tool.name, event.target.checked) }}
                                        />
                                        <div className="ps-tree-text">
                                          <div className="ps-tree-title">
                                            <span className="ps-tree-label">{toolLabel(tool.name)}</span>
                                            <span className="ps-badge">运行时</span>
                                            {tool.source ? <span className="ps-badge">{tool.source}</span> : null}
                                            {denied ? <span className="ps-badge ps-badge-warn">当前预设已屏蔽</span> : null}
                                          </div>
                                          <div className="ps-host-meta"><code>{tool.name}</code></div>
                                          <ToolCopy name={tool.name} description={tool.description} />
                                        </div>
                                      </div>
                                    )
                                  })}
                                </div>
                              </div>
                            )
                            : null}
                        </>
                      )}
                  </div>

                  <div className="ps-panel">
                    <div className="ps-section-head">
                      <h3 className="ps-section-title">技能</h3>
                      <p className="ps-section-desc">勾选表示允许模型使用该技能。取消勾选会把技能名写入所有 <code>tool-skill</code> 行的 <code>excludedSkills</code>。这里不修改技能目录本身；关闭 CUA 时 <code>computer-use</code> 技能会自动隐藏。</p>
                    </div>
                    {!hasSkillTool
                      ? <p className="ps-note">当前组合没有 <code>tool-skill</code> 行。可以先在「工具与插件」中查看技能相关行，或使用 JSON 源码添加。</p>
                      : (
                        <>
                          <div className="ps-skill-tools">
                            <input
                              className="ps-input"
                              value={skillFilter}
                              onChange={event => { setSkillFilter(event.target.value) }}
                              placeholder="搜索技能名称或说明…"
                            />
                            <button
                              type="button"
                              className="ps-button ps-button-outline ps-button-sm"
                              onClick={() => { void refreshSkills(skillsSource.primary, skillsSource.fallback) }}
                              disabled={skills.status === 'loading'}
                            >
                              刷新技能清单
                            </button>
                          </div>
                          {skills.status === 'loading' ? <p className="ps-loading">正在读取当前模板的技能清单…</p> : null}
                          {skills.status === 'error' ? <Banner tone="warning">读取技能清单失败：{skills.error}。仍可在下方手动输入技能名，或用 JSON 源码编辑 excludedSkills。</Banner> : null}
                          {skills.status === 'idle' ? <p className="ps-note">技能清单尚未加载，点击「刷新技能清单」读取。</p> : null}
                          {skills.status === 'ready' && skillItems.length === 0
                            ? <p className="ps-note">当前模板没有返回可用技能。</p>
                            : null}
                          {skillItems.length > 0
                            ? (
                              <div className="ps-skill-list">
                                {visibleSkills.length === 0
                                  ? <p className="ps-note ps-skill-empty">没有匹配的技能。</p>
                                  : visibleSkills.map(item => {
                                    const cuaLocked = cuaDisabled && item.name === CUA_SKILL_NAME
                                    return (
                                      <label key={item.name} className="ps-skill">
                                        <input
                                          className="ps-checkbox"
                                          type="checkbox"
                                          checked={!effectiveExcludedSkills.has(item.name)}
                                          onChange={event => { toggleSkill(item.name, event.target.checked) }}
                                          disabled={saving || cuaLocked}
                                        />
                                        <span className="ps-skill-main">
                                          <span className="ps-skill-name">{item.name}</span>
                                          {item.description ? <span className="ps-skill-desc">{item.description}</span> : null}
                                          <span className="ps-skill-meta">
                                            {SKILL_SOURCE_LABELS[item.source] ?? item.source}{item.provider ? ` · ${item.provider}` : ''}
                                            {item.manual ? ' · 手动/模板原有' : ''}
                                            {cuaLocked ? <span className="ps-badge ps-badge-warn">随 CUA 关闭</span> : null}
                                          </span>
                                        </span>
                                      </label>
                                    )
                                  })}
                              </div>
                            )
                            : null}
                          <div className="ps-skill-add">
                            <input
                              className="ps-input"
                              value={manualSkill}
                              onChange={event => { setManualSkill(event.target.value) }}
                              onKeyDown={event => { if (event.key === 'Enter') { event.preventDefault(); addManualSkill() } }}
                              placeholder="手动屏蔽一个技能名，例如 my-skill"
                              disabled={saving}
                              spellCheck={false}
                            />
                            <button type="button" className="ps-button ps-button-outline ps-button-sm" onClick={addManualSkill} disabled={saving || manualSkill.trim().length === 0}>屏蔽</button>
                          </div>
                          <p className="ps-hint">技能清单按当前模板读取；工作目录特有的技能可能不在列表里，可以手动输入。关闭 CUA 时，computer-use 会随电脑操作工具一起隐藏。</p>
                        </>
                      )}
                  </div>

                  <div className="ps-panel">
                    <div className="ps-section-head">
                      <h3 className="ps-section-title">宿主级系统提示（只读）</h3>
                      <p className="ps-section-desc">这些提示段由宿主 system-prompt 和其他宿主插件提供，不随预设变化。上方 persona 文本框只覆盖其中的预设 persona 前缀。</p>
                    </div>
                    {inventory?.hostPrompt?.error
                      ? <Banner tone="warning">读取宿主级提示失败：{inventory.hostPrompt.error}</Banner>
                      : null}
                    {harnessIdentity.length > 0
                      ? (
                        <div className="ps-identity">
                          <span className="ps-identity-label">固定身份句 · <code>harness:identity</code></span>
                          <code className="ps-identity-text">{harnessIdentity}</code>
                        </div>
                      )
                      : null}
                    {otherHostSections.length > 0
                      ? (
                        <details className="ps-host-prompt-details">
                          <summary>查看其余 {otherHostSections.length} 段宿主级提示</summary>
                          <div className="ps-host-prompt-list">
                            {otherHostSections.map(section => (
                              <div key={section.name} className="ps-host-prompt-section">
                                <div className="ps-host-prompt-name">
                                  {PROMPT_SOURCE_LABELS[section.name] ?? section.name}
                                  <code>{section.name}</code>
                                </div>
                                <pre className="ps-host-prompt-text">{section.text}{section.truncated ? '\n…（已截断）' : ''}</pre>
                              </div>
                            ))}
                          </div>
                        </details>
                      )
                      : null}
                    {inventory === null
                      ? <p className="ps-note">宿主级提示清单会随全量目录一起加载。</p>
                      : null}
                  </div>
                </>
              )
              : (
                <div className="ps-panel">
                  <div className="ps-section-head">
                    <h3 className="ps-section-title">插件组合 JSON</h3>
                    <p className="ps-section-desc">直接编辑完整的 <code>plugins</code> 行列表。支持 <code>{'{"__jsExpr": "..."}'}</code> 形式的条件表达式。应用后会回到可视化编辑器；保存前还可以继续修改。逐工具屏蔽列表不在这个 JSON 中，保存时会作为独立的 <code>preset-console-tool-filter</code> 行自动生成。</p>
                  </div>
                  {jsonError === null ? null : <Banner tone="error">{jsonError}</Banner>}
                  <textarea
                    className="ps-json"
                    value={jsonText}
                    onChange={event => { setJsonText(event.target.value) }}
                    spellCheck={false}
                  />
                  <div className="ps-json-actions">
                    <button
                      type="button"
                      className="ps-button ps-button-outline"
                      onClick={() => {
                        const parsed = applyJson()
                        if (parsed !== null) {
                          setJsonText(JSON.stringify(parsed, null, 2))
                          setJsonError(null)
                        }
                      }}
                    >
                      应用 JSON
                    </button>
                    <button type="button" className="ps-button" onClick={openVisualTab}>应用并回到可视化</button>
                  </div>
                </div>
              )}

            <div className="ps-actions">
              <button type="button" className="ps-button ps-button-primary" onClick={() => { void saveDraft() }} disabled={saving || writesBlocked}>
                {saving ? '保存中…' : '保存'}
              </button>
              <button type="button" className="ps-button ps-button-danger" onClick={() => { void deleteDraft() }} disabled={saving}>
                {isNew ? '放弃' : '删除'}
              </button>
            </div>
            <p className="ps-note">只有新会话会采用保存后的版本；已经开始或已有回合的会话保持原组合。当前已有会话的预设选择不会自动改变。</p>
          </>
        )
        : null}
    </section>
  )
}

export const inject = ['slots']

/** Register the settings section and its scoped styles. */
export function apply(ctx) {
  ctx.effect(() => {
    const style = document.createElement('style')
    style.dataset.plugin = 'dsh-preset-console'
    style.textContent = STYLE
    document.head.appendChild(style)
    return () => { style.remove() }
  }, 'preset-console: styles')

  ctx.effect(() => ctx.slots.inject('settings.section', () => ctx.slots.register({
    name: 'settings.section',
    id: 'agent-presets-manual',
    order: 21,
    label: '手动创建预设',
  }, PresetConsoleSection)), 'preset-console: settings section')
}
