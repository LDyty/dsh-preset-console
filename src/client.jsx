/**
 * Browser half of dsh-preset-studio: the 「手动创建预设」 settings section.
 *
 * 中文：dsh-preset-studio 的浏览器端：「手动创建预设」设置页。页面只负责编辑与
 * 调用宿主 API；真正的保存、注册与权限由宿主侧负责。
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { STYLE } from './client-style.js'

const API_ROOT = 'api/preset-studio'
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

const messageOf = error => error instanceof Error ? error.message : String(error)
const cloneValue = value => typeof structuredClone === 'function' ? structuredClone(value) : JSON.parse(JSON.stringify(value))
const isRecord = value => typeof value === 'object' && value !== null && !Array.isArray(value)
const isJsExpr = value => isRecord(value) && typeof value.__jsExpr === 'string'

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

function rowLabel(row) {
  if (typeof row.id === 'string' && ROW_LABELS[row.id] !== undefined) return ROW_LABELS[row.id]
  if (MODULE_LABELS[row.name] !== undefined) return MODULE_LABELS[row.name]
  if (typeof row.id === 'string' && row.id.length > 0) return row.id
  return row.name
}

function walkRows(rows, visit, path = []) {
  if (!Array.isArray(rows)) return
  for (const [index, row] of rows.entries()) {
    if (!isRecord(row)) continue
    const rowPath = [...path, index]
    visit(row, rowPath)
    if (row.group === true) walkRows(row.config, visit, rowPath)
  }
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

function evaluateCondition(value, env) {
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

function toDraft(spec) {
  return {
    id: spec.id,
    name: spec.name ?? '',
    description: spec.description ?? '',
    order: String(spec.order ?? 100),
    base: spec.base ?? '',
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

function updateRowDisabled(rows, path, disabled) {
  const next = cloneValue(rows)
  let current = next
  for (const [index, part] of path.entries()) {
    const row = current?.[part]
    if (!isRecord(row)) return rows
    if (index === path.length - 1) {
      row.disabled = disabled
      return next
    }
    current = row.config
  }
  return rows
}

function Banner({ tone, children }) {
  return <p className={`ps-banner ps-banner-${tone}`} role={tone === 'error' ? 'alert' : undefined}>{children}</p>
}

function Checkbox({ checked, disabled, onChange, label }) {
  return (
    <input
      className="ps-checkbox"
      type="checkbox"
      checked={checked}
      disabled={disabled}
      aria-label={label}
      onChange={onChange}
    />
  )
}

function ToolTree({ rows, path = [], blockedByParent = false, env, onToggle }) {
  if (!Array.isArray(rows)) return null
  return rows.map((row, index) => {
    if (!isRecord(row)) return null
    const rowPath = [...path, index]
    const own = evaluateCondition(row.disabled, env)
    const group = row.group === true
    const blocked = blockedByParent || (own.known && own.disabled)
    return (
      <div key={`${rowPath.join('.')}:${row.id ?? row.name}`}>
        <div className={`ps-tree-row${blocked ? ' ps-tree-row-blocked' : ''}`}>
          {own.known
            ? (
              <Checkbox
                checked={!blocked}
                disabled={blockedByParent}
                onChange={event => { onToggle(rowPath, !event.target.checked) }}
                label={`${blocked ? '启用' : '停用'} ${rowLabel(row)}`}
              />
            )
            : null}
          <div className="ps-tree-text">
            <div className="ps-tree-title">
              <span className="ps-tree-label">{rowLabel(row)}</span>
              {group ? <span className="ps-badge">组</span> : null}
              {own.known ? null : <span className="ps-badge ps-badge-warn" title={own.condition}>条件启用</span>}
              {blockedByParent ? <span className="ps-badge">上级已关闭</span> : null}
            </div>
            <div className="ps-tree-meta">
              <code>{row.name}</code>{typeof row.id === 'string' && row.id.length > 0 ? ` · ${row.id}` : ''}
            </div>
          </div>
        </div>
        {!group && row.config !== undefined
          ? (
            <details className="ps-details">
              <summary>查看配置</summary>
              <pre>{JSON.stringify(row.config, null, 2)}</pre>
            </details>
          )
          : null}
        {group && Array.isArray(row.config)
          ? (
            <div className="ps-tree-children">
              <ToolTree rows={row.config} path={rowPath} blockedByParent={blocked} env={env} onToggle={onToggle} />
            </div>
          )
          : null}
      </div>
    )
  })
}

/** Settings section for manually composing agent presets. */
function PresetStudioSection() {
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
  const skillsSeq = useRef(0)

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

  const roster = state?.roster ?? []
  const templates = useMemo(() => roster, [roster])
  const writesBlocked = (state?.fileErrors?.length ?? 0) > 0
  const env = {
    platform: state?.platform ?? '',
    hasProfileContext: state?.hasProfileContext !== false,
  }
  const currentRow = useMemo(
    () => (draft === null ? undefined : roster.find(row => row.id === draft.id)),
    [roster, draft],
  )
  const dirty = mode === 'edit' && draft !== null && (isNew || original === null || draftKey(draft) !== draftKey(original))
  const hasSkillTool = draft !== null && findSkillRows(draft.plugins).length > 0

  const resetSkills = useCallback(() => {
    skillsSeq.current += 1
    setSkills({ status: 'idle', items: [], error: null })
    setSkillsSource({ primary: '', fallback: '' })
    setSkillFilter('')
    setManualSkill('')
  }, [])

  const startNew = () => {
    const preferred = templates.find(row => row.id === 'standard' && row.broken === undefined)
      ?? templates.find(row => row.broken === undefined)
      ?? templates[0]
    setNewForm({
      templateId: preferred?.id ?? '',
      id: uniquePresetId(state),
      name: preferred === undefined ? '' : `${presetName(preferred)} 副本`,
    })
    setFormError(null)
    setError(null)
    setNotice(null)
    setMode('new')
  }

  const handleTemplateChange = event => {
    const nextId = event.target.value
    setNewForm(current => {
      const previous = roster.find(row => row.id === current.templateId)
      const next = roster.find(row => row.id === nextId)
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
        plugins: template.plugins,
      }
      setDraft(next)
      setOriginal(null)
      setIsNew(true)
      setMode('edit')
      setError(null)
      setNotice(null)
      setTab('visual')
      setJsonText('')
      setJsonError(null)
      setFormError(null)
      setSkillFilter('')
      setManualSkill('')
      if (findSkillRows(next.plugins).length > 0) void refreshSkills(templateId)
      else resetSkills()
    } catch (caught) {
      setFormError(messageOf(caught))
    } finally {
      setCreating(false)
    }
  }

  const editSpec = spec => {
    const next = toDraft(spec)
    setDraft(next)
    setOriginal(cloneValue(next))
    setIsNew(false)
    setMode('edit')
    setError(null)
    setNotice(null)
    setTab('visual')
    setJsonText('')
    setJsonError(null)
    setSkillFilter('')
    setManualSkill('')
    if (findSkillRows(next.plugins).length > 0) void refreshSkills(next.base || next.id, next.id)
    else resetSkills()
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
    setTab('visual')
    setJsonText('')
    setJsonError(null)
    setSkills({ status: 'idle', items: [], error: null })
    setSkillFilter('')
    setManualSkill('')
  }

  const handlePersonaChange = value => {
    setDraft(current => {
      if (current === null) return current
      const plugins = cloneValue(current.plugins)
      setPersonaPrefix(plugins, value)
      return { ...current, plugins }
    })
  }

  const handleToggleRow = (rowPath, disabled) => {
    setDraft(current => {
      if (current === null) return current
      return { ...current, plugins: updateRowDisabled(current.plugins, rowPath, disabled) }
    })
  }

  const toggleSkill = (name, allowed) => {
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
    setJsonError(null)
    return parsed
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
            plugins,
          },
        },
      })
      const next = toDraft(response.preset)
      setDraft(next)
      setOriginal(cloneValue(next))
      setIsNew(false)
      setMode('edit')
      setTab('visual')
      setJsonText('')
      setJsonError(null)
      setNotice('已保存。新会话会使用新版本；已经开始的会话保持原组合。可在「Agent 预设」页把它设为默认。')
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
      skillsSeq.current += 1
      setMode('list')
      setDraft(null)
      setOriginal(null)
      setIsNew(false)
      setNotice(null)
      setError(null)
      setTab('visual')
      setJsonText('')
      setJsonError(null)
      setSkills({ status: 'idle', items: [], error: null })
      setSkillFilter('')
      setManualSkill('')
    } catch (caught) {
      setError(messageOf(caught))
    } finally {
      setSaving(false)
    }
  }

  const excludedSkills = draft === null ? new Set() : getExcludedSkills(draft.plugins)
  const skillItems = skills.items.map(item => ({ ...item, manual: false }))
  const skillNames = new Set(skillItems.map(item => item.name))
  for (const name of excludedSkills) {
    if (!skillNames.has(name)) skillItems.push({ name, description: '当前模板的技能清单没有返回这个名称。', source: 'manual', manual: true })
  }
  const visibleSkills = skillItems.filter(item => {
    const query = skillFilter.trim().toLowerCase()
    if (query.length === 0) return true
    return item.name.toLowerCase().includes(query) || (item.description ?? '').toLowerCase().includes(query)
  })

  const selectedTemplate = newForm.templateId.length === 0
    ? undefined
    : roster.find(row => row.id === newForm.templateId)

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
          以现有预设为模板，手工修改系统提示词、开关工具与插件、屏蔽技能。保存后，新会话可在「Agent 预设」页选用或设为默认。
        </p>
        <p className="ps-note">预设是一个插件行列表；这里把常用的 persona 前缀、工具行和 <code>excludedSkills</code> 做成了可视化编辑，另外保留完整 JSON 编辑。</p>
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
                          {spec.base ? <span className="ps-tag">模板 {spec.base}</span> : null}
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
                  {templates.map(row => (
                    <option key={row.id} value={row.id} disabled={row.broken !== undefined}>
                      {presetName(row)}（{row.id}）{row.broken === undefined ? '' : ' — 加载失败'}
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
                  {draft.base ? ` · 模板：${draft.base}` : ''}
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
                  <input className="ps-input" value={draft.base || '（无）'} disabled readOnly />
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
                      <p className="ps-section-desc">这里修改预设的 persona 前缀。模型、工具和技能还会各自提供提示；其他部分的系统提示不在此处显示。</p>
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
                  </div>

                  <div className="ps-panel">
                    <div className="ps-section-head">
                      <h3 className="ps-section-title">工具与插件</h3>
                      <p className="ps-section-desc">勾选表示启用。一个插件行可能注册多个模型工具，它们一起开关；关闭一个组会同时停用组内工具，关闭「自动压缩与结果裁剪」也会移除该组提供的 /compact 命令。带「条件启用」的行由平台或运行环境决定，可切到 JSON 源码手动覆盖。</p>
                    </div>
                    <div className="ps-tree">
                      <ToolTree rows={draft.plugins} env={env} onToggle={handleToggleRow} />
                    </div>
                  </div>

                  <div className="ps-panel">
                    <div className="ps-section-head">
                      <h3 className="ps-section-title">技能</h3>
                      <p className="ps-section-desc">勾选表示允许模型使用该技能。取消勾选会把技能名写入所有 <code>tool-skill</code> 行的 <code>excludedSkills</code>。这里不修改技能目录本身。</p>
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
                                  : visibleSkills.map(item => (
                                    <label key={item.name} className="ps-skill">
                                      <input
                                        className="ps-checkbox"
                                        type="checkbox"
                                        checked={!excludedSkills.has(item.name)}
                                        onChange={event => { toggleSkill(item.name, event.target.checked) }}
                                        disabled={saving}
                                      />
                                      <span className="ps-skill-main">
                                        <span className="ps-skill-name">{item.name}</span>
                                        {item.description ? <span className="ps-skill-desc">{item.description}</span> : null}
                                        <span className="ps-skill-meta">
                                          {SKILL_SOURCE_LABELS[item.source] ?? item.source}{item.provider ? ` · ${item.provider}` : ''}
                                          {item.manual ? ' · 手动/模板原有' : ''}
                                        </span>
                                      </span>
                                    </label>
                                  ))}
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
                          <p className="ps-hint">技能清单按当前模板读取；工作目录特有的技能可能不在列表里，可以手动输入。</p>
                        </>
                      )}
                  </div>
                </>
              )
              : (
                <div className="ps-panel">
                  <div className="ps-section-head">
                    <h3 className="ps-section-title">插件组合 JSON</h3>
                    <p className="ps-section-desc">直接编辑完整的 <code>plugins</code> 行列表。支持 <code>{'{"__jsExpr": "..."}'}</code> 形式的条件表达式。应用后会回到可视化编辑器；保存前还可以继续修改。</p>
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
    style.dataset.plugin = 'dsh-preset-studio'
    style.textContent = STYLE
    document.head.appendChild(style)
    return () => { style.remove() }
  }, 'preset-studio: styles')

  ctx.effect(() => ctx.slots.inject('settings.section', () => ctx.slots.register({
    name: 'settings.section',
    id: 'agent-presets-manual',
    order: 21,
    label: '手动创建预设',
  }, PresetStudioSection)), 'preset-studio: settings section')
}
