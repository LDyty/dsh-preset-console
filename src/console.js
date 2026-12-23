/**
 * Host-side preset console: persistence, registration, and the template/skill
 * reads behind the settings page.
 *
 * 中文：宿主侧预设控制台：持久化、注册，以及设置页所需的模板/技能读取。
 * 用户数据存放在 `<DSH_HOME>/preset-console/presets.json`；每个用户预设是一个
 * 完整的插件行快照，创建时从模板复制，保存时通过 agentPresets.register 生效。
 */

import { randomUUID } from 'node:crypto'
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import {
  parseEntryListYaml, stableStringify, validateSpec,
} from './spec.js'
import { buildCatalog, countCatalog } from './catalog.js'
import { fullRowFromCatalog, isRecord } from './rows.js'

const STORE_VERSION = 1
const MAX_FILE_BYTES = 8 * 1024 * 1024
const MAX_PRESETS = 200
const FULL_TEMPLATE_ID = '__full__'
const FULL_TEMPLATE_SKIP = new Set([
  'tool-registry-native|@deepseek-ai/dsh-tool-registry-native',
  'tool-registry-ptc|@deepseek-ai/dsh-tool-registry-ptc',
  'persistent-shell|cordis:group',
])

/** Error whose status the HTTP layer can preserve. */
export class PresetConsoleError extends Error {
  /**
   * @param {number} status HTTP status.
   * @param {string} message User-facing message.
   */
  constructor(status, message) {
    super(message)
    this.name = 'PresetConsoleError'
    this.status = status
  }
}

function messageOf(error) {
  return error instanceof Error ? error.message : String(error)
}

function enableLiteralDefaults(row) {
  if (!isRecord(row)) return
  if (row.group === true) {
    if (Array.isArray(row.config)) for (const child of row.config) enableLiteralDefaults(child)
    return
  }
  if (row.disabled === true) delete row.disabled
}

function notFound(error, id) {
  const code = typeof error === 'object' && error !== null ? error.code : undefined
  if (code === 'agent-preset/not-found' || /Unknown agent preset|未知.*预设/u.test(messageOf(error))) {
    return new PresetConsoleError(404, `找不到预设「${id}」`)
  }
  return error
}

/** Create one preset console bound to a Cordis context. */
export class PresetConsole {
  /**
   * @param {any} ctx Host Cordis context.
   */
  constructor(ctx) {
    this.ctx = ctx
    const profile = typeof ctx.get === 'function' ? ctx.get('profileContext') : undefined
    const home = profile?.home
      ?? (typeof process.env.DSH_HOME === 'string' && process.env.DSH_HOME.length > 0
        ? process.env.DSH_HOME
        : join(homedir(), '.dsh'))
    /** Absolute path of the JSON store. */
    this.file = join(home, 'preset-console', 'presets.json')
    /** Last loaded normalized specs. */
    this.specs = []
    /** File-level problems that block writes until repaired. */
    this.fileErrors = []
    /** Per-id activation errors from startup registration. */
    this.registrationErrors = new Map()
    /** id -> { dispose, key } for presets this instance currently registered. */
    this.registered = new Map()
    this.closed = false
    this.queue = Promise.resolve()
    this.initPromise = undefined
  }

  /** Read the store and register its presets once. */
  init() {
    if (this.initPromise === undefined) this.initPromise = this.initOnce()
    return this.initPromise
  }

  async initOnce() {
    await this.loadFile()
    await this.registerInitial()
  }

  async loadFile() {
    let text
    try {
      text = await readFile(this.file, 'utf8')
    } catch (error) {
      if (typeof error === 'object' && error !== null && error.code === 'ENOENT') {
        this.specs = []
        return
      }
      this.fileErrors = [`无法读取预设数据文件：${messageOf(error)}`]
      this.specs = []
      return
    }
    if (Buffer.byteLength(text, 'utf8') > MAX_FILE_BYTES) {
      this.fileErrors = [`预设数据文件超过 ${MAX_FILE_BYTES / 1024 / 1024} MB，未加载`]
      this.specs = []
      return
    }
    let parsed
    try {
      parsed = JSON.parse(text)
    } catch (error) {
      this.fileErrors = [`预设数据文件不是有效 JSON：${messageOf(error)}`]
      this.specs = []
      return
    }
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      this.fileErrors = ['预设数据文件顶层必须是对象']
      this.specs = []
      return
    }
    if (parsed.presets === undefined) parsed.presets = []
    if (!Array.isArray(parsed.presets)) {
      this.fileErrors = ['预设数据文件的 presets 必须是数组']
      this.specs = []
      return
    }
    if (parsed.presets.length > MAX_PRESETS) {
      this.fileErrors = [`预设数量超过上限 ${MAX_PRESETS}`]
      this.specs = []
      return
    }
    const errors = []
    const seen = new Set()
    const specs = []
    for (const [index, entry] of parsed.presets.entries()) {
      let spec
      try {
        spec = validateSpec(entry)
      } catch (error) {
        errors.push(`第 ${index + 1} 个预设无效：${messageOf(error)}`)
        continue
      }
      if (seen.has(spec.id)) {
        errors.push(`第 ${index + 1} 个预设的 ID「${spec.id}」重复，已跳过`)
        continue
      }
      seen.add(spec.id)
      specs.push(spec)
    }
    this.specs = specs
    this.fileErrors = errors
  }

  async registerInitial() {
    for (const spec of this.specs) {
      try {
        await this.registerOne(spec)
      } catch (error) {
        this.registrationErrors.set(spec.id, messageOf(error))
        this.warn(`预设在启动时未能注册「${spec.id}」：${messageOf(error)}`)
      }
    }
  }

  async registerOne(spec) {
    const definition = {
      id: spec.id,
      name: spec.name,
      ...(spec.description.length > 0 ? { description: spec.description } : {}),
      order: spec.order,
      plugins: structuredClone(spec.plugins),
    }
    const dispose = await this.ctx.agentPresets.register(definition)
    this.registered.set(spec.id, { dispose, key: stableStringify(spec) })
  }

  async dispose() {
    this.closed = true
    if (this.initPromise !== undefined) await this.initPromise.catch(() => undefined)
    await this.queue.catch(() => undefined)
    for (const { dispose } of this.registered.values()) {
      try {
        await dispose()
      } catch (error) {
        this.warn(`注销预设时出错：${messageOf(error)}`)
      }
    }
    this.registered.clear()
  }

  warn(message) {
    const logger = this.ctx.logger
    if (typeof logger?.warn === 'function') logger.warn(`preset-console: ${message}`)
  }

  readRoster() {
    return this.ctx.agentPresets.list()
  }

  async state() {
    await this.init()
    await this.queue
    const rosterRows = await this.readRoster()
    const defaultId = this.ctx.agentPresets.defaultId
    const roster = rosterRows.map(row => ({
      id: row.id,
      ...(row.name === undefined ? {} : { name: row.name }),
      ...(row.description === undefined ? {} : { description: row.description }),
      ...(row.order === undefined ? {} : { order: row.order }),
      ...(row.broken === undefined ? {} : { broken: row.broken }),
      isDefault: row.id === defaultId,
    }))
    const byId = new Map(rosterRows.map(row => [row.id, row]))
    const presets = [...this.specs]
      .sort((left, right) => left.order - right.order || left.id.localeCompare(right.id))
      .map(spec => {
        const live = byId.get(spec.id)
        return {
          ...structuredClone(spec),
          ...(live?.broken === undefined ? {} : { broken: live.broken }),
          ...(this.registrationErrors.has(spec.id) ? { registrationError: this.registrationErrors.get(spec.id) } : {}),
          isDefault: spec.id === defaultId,
        }
      })
    return {
      platform: process.platform,
      hasProfileContext: this.ctx.get('profileContext') !== undefined,
      presets,
      roster,
      fileErrors: [...this.fileErrors],
      registrationErrors: [...this.registrationErrors].map(([id, error]) => ({ id, error })),
    }
  }

  async template(id) {
    await this.init()
    await this.queue
    const presetId = typeof id === 'string' ? id.trim() : ''
    if (presetId.length === 0) throw new PresetConsoleError(400, '缺少模板 ID')
    if (presetId === FULL_TEMPLATE_ID) return this.buildFullTemplate()
    let document
    try {
      document = await this.ctx.agentPresets.readDocument(presetId)
    } catch (error) {
      throw notFound(error, presetId)
    }
    let plugins
    try {
      plugins = parseEntryListYaml(document.content)
    } catch (error) {
      throw new PresetConsoleError(422, `模板「${presetId}」无法解析：${messageOf(error)}`)
    }
    return {
      id: presetId,
      ...(document.name === undefined ? {} : { name: document.name }),
      ...(document.description === undefined ? {} : { description: document.description }),
      plugins,
    }
  }

  async buildFullTemplate() {
    const roster = await this.readRoster()
    const documents = []
    await Promise.all(roster.map(async row => {
      try {
        const document = await this.ctx.agentPresets.readDocument(row.id)
        documents.push({ id: row.id, plugins: parseEntryListYaml(document.content) })
      } catch {
        // A broken preset cannot contribute rows; the start presets remain available.
      }
    }))
    const catalog = buildCatalog(documents)
    const hasMessageDecoration = this.ctx.get('modelMessageDecoration') !== undefined
    const skipped = new Set(FULL_TEMPLATE_SKIP)
    if (hasMessageDecoration) skipped.add('compaction|cordis:group')
    const plugins = catalog.tree
      .filter(node => !skipped.has(node.key))
      .map(node => {
        const row = fullRowFromCatalog(node)
        enableLiteralDefaults(row)
        return row
      })
    return {
      id: FULL_TEMPLATE_ID,
      name: '全量基础',
      description: hasMessageDecoration
        ? '全量基础：合并当前所有预设的兼容工具与插件（含标准工具、子代理/工作流、目标、文档、Cordis 自省、最新消息提醒等）；不包含互斥的原生/PTC 工具根和持久终端变体。检测到 dsh-context-forgetting（原 dsh-context-decay），官方自动压缩组不加入，保持上下文遗忘插件为唯一自动压缩者。宿主 link 插件与 forget 等由宿主层始终生效。'
        : '全量基础：合并当前所有预设的兼容工具与插件（含标准工具、子代理/工作流、目标、文档、Cordis 自省、最新消息提醒等）；不包含互斥的原生/PTC 工具根和持久终端变体。宿主 link 插件与 forget 等由宿主层始终生效。',
      plugins,
    }
  }

  async inventory() {
    await this.init()
    await this.queue
    const roster = await this.readRoster()
    const documents = []
    const catalogErrors = []
    await Promise.all(roster.map(async row => {
      try {
        const document = await this.ctx.agentPresets.readDocument(row.id)
        documents.push({ id: row.id, plugins: parseEntryListYaml(document.content) })
      } catch (error) {
        catalogErrors.push(`${row.id}: ${messageOf(error)}`)
      }
    }))
    const catalog = buildCatalog(documents)
    const counts = countCatalog(catalog.tree)

    const tools = this.ctx.get('tools')
    let hostTools = []
    let runtimeTools = []
    let hostToolsError = null
    if (tools === undefined) {
      hostToolsError = 'tools 服务不存在'
    } else {
      try {
        const definitions = tools.getAll()
        const seen = new Set()
        hostTools = definitions
          .filter(tool => {
            if (seen.has(tool.name)) return false
            seen.add(tool.name)
            return true
          })
          .map(tool => ({
            name: tool.name,
            description: typeof tool.description === 'string' ? tool.description : '',
          }))
          .sort((left, right) => left.name.localeCompare(right.name))
      } catch (error) {
        hostToolsError = messageOf(error)
      }
      // CUA registers cua_run_code per Agent after creation, so the unscoped
      // host registry cannot list it. Presence of the CUA preference service
      // distinguishes a loaded provider from an absent one.
      if (this.ctx.get('cuaInputPreference') !== undefined) {
        runtimeTools = [
          {
            name: 'cua_run_code',
            description: '由 computer-use 在 Agent 创建时按会话注册的运行时工具。',
            source: '@deepseek-ai/dsh-cua',
          },
        ]
      }
    }

    const profile = this.ctx.get('profileContext')
    let profilePlugins = []
    let profilePluginsError = null
    if (profile === undefined || typeof profile.dir !== 'string') {
      profilePluginsError = 'profileContext 不可用'
    } else {
      try {
        const manifest = JSON.parse(await readFile(join(profile.dir, 'package.json'), 'utf8'))
        const dependencies = typeof manifest?.dependencies === 'object' && manifest.dependencies !== null
          ? manifest.dependencies
          : {}
        profilePlugins = Object.entries(dependencies)
          .filter(([name, spec]) => typeof name === 'string' && typeof spec === 'string')
          .map(([name, spec]) => ({
            name,
            spec,
            linked: spec.startsWith('link:'),
          }))
          .sort((left, right) => left.name.localeCompare(right.name))
      } catch (error) {
        profilePluginsError = messageOf(error)
      }
    }

    const systemPrompt = this.ctx.get('systemPrompt')
    let hostPrompt = []
    let hostPromptError = null
    if (systemPrompt === undefined) {
      hostPromptError = 'systemPrompt 服务不存在'
    } else {
      try {
        const assembly = await systemPrompt.assemble({})
        hostPrompt = assembly.sections
          .filter(section => typeof section.name === 'string')
          .map(section => ({
            name: section.name,
            order: section.order,
            text: typeof section.text === 'string' ? section.text.slice(0, 20000) : '',
            truncated: typeof section.text === 'string' && section.text.length > 20000,
          }))
          .sort((left, right) => left.order - right.order || left.name.localeCompare(right.name))
      } catch (error) {
        hostPromptError = messageOf(error)
      }
    }

    return {
      catalog: {
        tree: catalog.tree,
        warnings: [...catalog.warnings, ...catalogErrors],
        counts,
      },
      hostTools: { items: hostTools, error: hostToolsError },
      runtimeTools,
      profilePlugins: { items: profilePlugins, error: profilePluginsError },
      hostPrompt: { sections: hostPrompt, error: hostPromptError },
      platform: process.platform,
      hasProfileContext: this.ctx.get('profileContext') !== undefined,
    }
  }

  async skills(id) {
    await this.init()
    await this.queue
    const presetId = typeof id === 'string' ? id.trim() : ''
    if (presetId.length === 0) throw new PresetConsoleError(400, '缺少模板 ID')
    const skills = this.ctx.get('skills')
    if (skills === undefined) return []
    let lease
    try {
      lease = await this.ctx.agentPresets.acquireScope(presetId === FULL_TEMPLATE_ID ? 'standard' : presetId)
    } catch (error) {
      throw notFound(error, presetId)
    }
    try {
      const rows = await skills.list({ scope: lease.key })
      return rows
        .filter(skill => skill?.invocation?.modelInvocable !== false)
        .map(skill => ({
          name: skill.name,
          ...(typeof skill.description === 'string' ? { description: skill.description } : {}),
          ...(typeof skill.source === 'string' ? { source: skill.source } : {}),
          ...(typeof skill.provider === 'string' ? { provider: skill.provider } : {}),
        }))
        .sort((left, right) => left.name.localeCompare(right.name))
    } finally {
      if (lease !== undefined) await lease[Symbol.asyncDispose]()
    }
  }

  enqueue(task) {
    const next = this.queue.then(task, task)
    this.queue = next.catch(() => undefined)
    return next
  }

  async addOrUpdate(rawSpec, create) {
    await this.init()
    return this.enqueue(async () => {
      if (this.closed) throw new PresetConsoleError(503, '预设控制台已关闭')
      if (this.fileErrors.length > 0) throw new PresetConsoleError(409, '预设数据文件存在错误，已禁止写入；请先修复数据文件')
      let spec
      try {
        spec = validateSpec(rawSpec)
      } catch (error) {
        throw new PresetConsoleError(400, messageOf(error))
      }
      const existing = this.specs.find(candidate => candidate.id === spec.id)
      if (create) {
        if (existing !== undefined) throw new PresetConsoleError(409, `预设 ID「${spec.id}」已经存在`)
        const roster = await this.readRoster()
        if (roster.some(row => row.id === spec.id)) throw new PresetConsoleError(409, `预设 ID「${spec.id}」已被现有预设占用`)
      } else if (existing === undefined) {
        throw new PresetConsoleError(404, `自定义预设「${spec.id}」不存在`)
      }
      const next = existing === undefined
        ? [...this.specs, spec]
        : this.specs.map(candidate => candidate.id === spec.id ? spec : candidate)
      await this.commitSpecs(next)
      return spec
    })
  }

  async delete(id) {
    await this.init()
    return this.enqueue(async () => {
      if (this.closed) throw new PresetConsoleError(503, '预设控制台已关闭')
      if (this.fileErrors.length > 0) throw new PresetConsoleError(409, '预设数据文件存在错误，已禁止写入；请先修复数据文件')
      const presetId = typeof id === 'string' ? id.trim() : ''
      if (!this.specs.some(spec => spec.id === presetId)) throw new PresetConsoleError(404, `自定义预设「${presetId}」不存在`)
      if (this.ctx.agentPresets.defaultId === presetId) {
        throw new PresetConsoleError(409, '这是当前新会话默认预设。请先在「Agent 预设」页改用其他默认预设，再删除它')
      }
      await this.commitSpecs(this.specs.filter(spec => spec.id !== presetId))
    })
  }

  async commitSpecs(nextSpecs) {
    const oldSpecs = structuredClone(this.specs)
    if (this.closed) throw new PresetConsoleError(503, '预设控制台已关闭')
    const ids = new Set()
    for (const spec of nextSpecs) {
      if (ids.has(spec.id)) throw new PresetConsoleError(409, `预设 ID「${spec.id}」重复`)
      ids.add(spec.id)
    }
    try {
      for (const id of [...this.registered.keys()]) {
        if (ids.has(id)) continue
        const entry = this.registered.get(id)
        this.registered.delete(id)
        await entry.dispose()
      }
      for (const spec of nextSpecs) {
        const key = stableStringify(spec)
        const current = this.registered.get(spec.id)
        if (current?.key === key) continue
        if (current !== undefined) {
          this.registered.delete(spec.id)
          await current.dispose()
        }
        await this.registerOne(spec)
        this.registrationErrors.delete(spec.id)
      }
      await this.writeFile(nextSpecs)
      this.specs = nextSpecs
      for (const id of [...this.registrationErrors.keys()]) {
        if (!ids.has(id)) this.registrationErrors.delete(id)
      }
    } catch (error) {
      await this.rollback(oldSpecs)
      throw error
    }
  }

  async rollback(oldSpecs) {
    try {
      for (const { dispose } of this.registered.values()) await dispose()
      this.registered.clear()
      this.specs = oldSpecs
      this.registrationErrors = new Map()
      for (const spec of oldSpecs) {
        try {
          await this.registerOne(spec)
        } catch (error) {
          this.registrationErrors.set(spec.id, messageOf(error))
        }
      }
    } catch (error) {
      this.warn(`回滚预设注册表失败：${messageOf(error)}`)
    }
  }

  async writeFile(specs) {
    await mkdir(dirname(this.file), { recursive: true })
    const temp = `${this.file}.${process.pid}.${randomUUID()}.tmp`
    const content = `${JSON.stringify({ version: STORE_VERSION, presets: specs }, null, 2)}\n`
    try {
      await writeFile(temp, content, 'utf8')
      await rename(temp, this.file)
    } catch (error) {
      await rm(temp, { force: true }).catch(() => undefined)
      throw error
    }
  }
}
