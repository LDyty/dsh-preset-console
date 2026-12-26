/**
 * Chinese explanations for preset rows and model-visible tools.
 *
 * 中文：为「工具与插件（全量目录）」中的每个插件行/分组，以及「逐个工具」
 * 列表中的模型工具，提供可直接阅读的中文说明。文案只描述当前 DSH 0.3.0
 * 的宿主表现；未收录的插件或 MCP 工具会回退到原始英文说明。
 */

const ROW_ENTRIES = {
  persona: ['@deepseek-ai/dsh-persona', '每个请求的系统提示词前言。可写身份、语气、团队角色和长期规则；支持 {{model}} 占位符。'],
  'agent-instructions': ['@deepseek-ai/dsh-agent-instructions', '读取项目或用户的 AGENTS.md 等指令文件并加入系统提示，用于长期协作约定。没有对应文件时通常不产生内容。'],
  'time-context': ['@deepseek-ai/dsh-time-context', '不注册工具。在合适的步骤注入当前时间、浏览器时区和距上一条消息的耗时，帮助模型理解“今天/昨天/过了多久”；默认至少间隔 10 分钟注入一次。'],
  'tool-bash': ['@deepseek-ai/dsh-tool-bash', '注册 Bash 命令工具，用于运行命令、构建、测试和后台作业；Windows 上默认停用并由 PowerShell 替代。'],
  'tool-pwsh': ['@deepseek-ai/dsh-tool-pwsh', '注册 PowerShell 命令工具，在 Windows 上执行命令、构建、测试和后台作业。'],
  'tool-fs': ['@deepseek-ai/dsh-tool-fs', '注册文件工具：读取文本、读取图片、写入/覆盖文件、按精确文本编辑；不负责按文件名批量搜索。'],
  'tool-fs-search': ['@deepseek-ai/dsh-tool-fs-search', '注册 glob 和 grep：按通配符路径查找文件，以及用正则表达式搜索文件内容。'],
  'tool-jobs': ['@deepseek-ai/dsh-tool-jobs', '注册后台作业工具 job_list、job_output、job_kill，用于查看、等待和终止长时间运行的命令；allowWait 控制 job_output 是否带等待/超时参数。'],
  'tool-schedule': ['@deepseek-ai/dsh-tool-schedule', '注册定时任务工具 schedule_create/list/view/edit，用于创建、查看和修改未来触发的提示任务。'],
  'skill-filesystem': ['@deepseek-ai/dsh-skill-filesystem', '从项目、用户和自定义目录发现技能，并向模型提供技能目录；本身不注册模型工具。'],
  'tool-skill': ['@deepseek-ai/dsh-tool-skill', '注册 skill 工具，让模型按名称加载一个技能的完整说明（SKILL.md）后再执行。'],
  'command-goal': ['@deepseek-ai/dsh-command-goal', '注册 /goal 命令，供用户手动设置或查看目标；不是模型工具。'],
  'tool-goal': ['@deepseek-ai/dsh-tool-goal', '注册目标工具 get_goal、create_goal、update_goal，让模型在多轮任务中创建和维护持久目标。'],
  planning: ['cordis:group', '计划模式分组，包含 plan-mode：模型在计划模式下只用只读方式勘察并提交计划，等待用户批准后再实施。'],
  'plan-mode': ['@deepseek-ai/dsh-plan-mode', '计划模式实现：注入计划模式规则并提供 exit_plan_mode 工具；会话是否处于计划模式由界面切换。'],
  compaction: ['cordis:group', '官方自动压缩分组，包含自动压缩、/compact 和长工具结果裁剪。与 dsh-context-forgetting 同时启用会形成两套自动压缩。'],
  'compaction-basic': ['@deepseek-ai/dsh-compaction-basic', '官方自动压缩：历史达到阈值时调用模型生成摘要并替换旧消息；启用上下文遗忘插件时通常应关闭它，避免重复压缩。'],
  'command-compact': ['@deepseek-ai/dsh-command-compact', '注册 /compact 手动压缩命令，用官方摘要器压缩当前会话；可手动触发，不等同于 forget 工具。'],
  'tool-result-pruner': ['@deepseek-ai/dsh-compaction-tool-result-pruner', '裁剪过长的工具结果（保留头尾），减少上下文占用；不是模型工具。'],
  delegation: ['cordis:group', '子代理与工作流分组，包含子代理派生/消息/状态工具、workflow 引擎和 workflow 工具。'],
  'tool-subagent-control': ['@deepseek-ai/dsh-tool-subagent-control', '注册 send_message、list_agents、wait_agent（以及可配置的 interrupt_agent），用于给子代理发消息、查看/等待/中断它们。'],
  'tool-subagent': ['@deepseek-ai/dsh-tool-subagent', '注册 subagent（spawn）和 list_subagent_models：派生独立子代理执行任务，可选模型；不继承当前会话历史。'],
  'tool-subagent-fork': ['@deepseek-ai/dsh-tool-subagent', '注册 subagent_fork：派生一个继承当前会话上下文的子代理，适合分支探索。'],
  'workflow-ptc': ['@deepseek-ai/dsh-workflow-ptc', '工作流引擎：让模型用 JavaScript 编排多个子代理并收集结果；本身不直接暴露模型工具。'],
  'tool-workflow': ['@deepseek-ai/dsh-tool-workflow', '注册 workflow 工具，用于运行可编排子代理的 JavaScript 工作流脚本。'],
  'tool-ask-user': ['@deepseek-ai/dsh-tool-ask-user', '注册 ask_user_question：模型遇到必须由用户决定的选项或缺少的信息时向你提问。'],
  'tool-todo': ['@deepseek-ai/dsh-tool-todo', '注册 todo_write，让模型维护本次任务的待办清单并显示进度；不修改文件。'],
  'tool-web': ['@deepseek-ai/dsh-tool-web', '注册 web_search 和 web_fetch，让模型搜索网页并抓取链接内容。'],
  'tool-cordis': ['@deepseek-ai/dsh-tool-cordis', '注册 cordis_inspect，读取 DSH 运行时 API 与配置信息，辅助开发插件；普通任务通常用不到。'],
  present: ['@deepseek-ai/dsh-tool-present', '注册 present，把已有文件作为最终交付物以卡片展示给用户；不复制或改写文件内容。'],
  'tool-document': ['@deepseek-ai/dsh-tool-document', '注册 Office 文档工具 document_render/convert/recalculate，用于生成、转换、重算 Word/Excel/PDF 等文档；加载 office 技能后出现。'],
  'tool-plugin-manager': ['@deepseek-ai/dsh-plugin-manager/tools', '注册 plugin_manager，让模型列出、启用或禁用 profile 插件；需要 profileContext，Web 下默认可能禁用。'],
  'tool-plugin-market': ['@deepseek-ai/dsh-plugin-market/tools', '注册 plugin_market，让模型查询或安装插件市场里的插件；标准预设默认关闭。'],
  'tool-registry-native': ['@deepseek-ai/dsh-tool-registry-native', '工具根实现（与 PTC 互斥）：模型直接逐个调用可见工具；可配置 allow 白名单限制可调用工具名。基础层通常已经提供。'],
  'tool-registry-ptc': ['@deepseek-ai/dsh-tool-registry-ptc', '工具根实现（与原生互斥）：只向模型暴露 run_code，其他工具变成 run_code 内的 SDK；基础层通常已提供原生根。'],
  'latest-reminder': ['@deepseek-ai/dsh-latest-reminder', '不注册工具。每条新的用户消息后注入一行“日期,星期,,Web,语言”（如 2026-12-25,星期五,,Web,中文），让模型知道当天日期；不含时刻和时区，与“当前时间上下文”有功能重叠。'],
  'optional-working-directory-context': ['@deepseek-ai/dsh-working-directory-context', '不注册工具。在请求中注入当前工作目录路径（Current working directory: ...）；“可选”表示它属于可选上下文，基础层通常另有必需的同名上下文。'],
  'persistent-shell': ['cordis:group', '持久终端分组：PTY 终端后端加持久 bash/pwsh 工具，命令之间的当前目录、环境变量和后台作业会保留。'],
  pty: ['@deepseek-ai/dsh-terminal', 'PTY 终端服务/后端，供持久终端和交互式终端会话使用；本身不直接注册模型工具。'],
  'terminal-bash': ['@deepseek-ai/dsh-terminal-bash', '在 PTY 中提供交互式 Bash 终端会话（后端/终端视图），不是模型工具。'],
  'terminal-pwsh': ['@deepseek-ai/dsh-terminal-bash', '在 Windows 上提供交互式 PowerShell 终端会话（后端/终端视图），不是模型工具。'],
  'persistent-bash': ['@deepseek-ai/dsh-tool-bash-persistent', '注册持久 bash 工具：跨调用保留当前目录、环境变量和 shell 状态；Windows 默认停用。'],
  'persistent-pwsh': ['@deepseek-ai/dsh-tool-pwsh-persistent', '注册持久 pwsh 工具：跨调用保留当前目录、环境变量和 shell 状态；Windows 默认启用。'],
}

/** Row id → concise Chinese explanation. */
export const ROW_DESCRIPTIONS = Object.fromEntries(
  Object.entries(ROW_ENTRIES).map(([id, [, text]]) => [id, text]),
)

const MODULE_TO_ROW = Object.fromEntries(
  Object.entries(ROW_ENTRIES).map(([id, [name]]) => [name, id]),
)

/** Module specifier → fallback Chinese explanation for rows with no known id. */
export const MODULE_DESCRIPTIONS = Object.fromEntries(
  Object.entries(MODULE_TO_ROW).map(([name, id]) => [name, ROW_DESCRIPTIONS[id]]),
)

/** Explain one preset row by id first, then by plugin module name. */
export function rowDescription(row) {
  if (row === null || row === undefined || typeof row !== 'object') return ''
  if (typeof row.id === 'string' && ROW_DESCRIPTIONS[row.id] !== undefined) return ROW_DESCRIPTIONS[row.id]
  if (typeof row.name === 'string' && MODULE_DESCRIPTIONS[row.name] !== undefined) return MODULE_DESCRIPTIONS[row.name]
  return ''
}

const TOOL_ENTRIES = {
  apply_patch: ['补丁式文件修改', '用一个补丁批量创建、修改、删除或移动文本文件；适合多处编辑。'],
  ask_user_question: ['向用户提问', '在必须由用户决定或信息不足时向用户提问，并等待回答。'],
  bash: ['Bash 终端', '执行 shell 命令；是每次从干净环境开始，还是保留跨调用状态，取决于预设加载的单次或持久 bash 实现。'],
  pwsh: ['PowerShell 终端', '执行 PowerShell 命令；单次或持久实现以预设加载的版本为准。'],
  read: ['读取文本文件', '读取文本文件内容，按行返回，可指定行范围。'],
  read_image: ['读取图片', '读取 PNG/JPEG/WebP/GIF 图片并提供给模型查看。'],
  write: ['写入文件', '新建或整体覆盖一个 UTF-8 文本文件。'],
  edit: ['编辑文本文件', '在已有文本文件中按精确字符串替换内容。'],
  glob: ['按路径查找文件', '按通配符路径模式查找文件，不搜索文件内容。'],
  grep: ['搜索文件内容', '用正则表达式搜索文件内容，返回匹配行和位置。'],
  job_list: ['列出后台作业', '列出当前会话的后台作业及其状态。'],
  job_output: ['查看作业输出', '读取后台作业新增的输出；插件启用 allowWait 时还可等待作业完成。'],
  job_kill: ['终止后台作业', '请求终止一个正在运行的后台作业。'],
  schedule_create: ['创建定时任务', '按重复规则创建定时任务，到点向当前会话发送提示。'],
  schedule_list: ['列出定时任务', '列出已创建的定时任务。'],
  schedule_view: ['查看定时任务', '查看一个定时任务的完整配置与状态。'],
  schedule_edit: ['编辑定时任务', '修改、暂停、恢复或删除一个定时任务。'],
  skill: ['加载技能', '按名称加载一个技能的完整说明（SKILL.md），再按指导执行。'],
  get_goal: ['读取目标', '读取当前会话的持久目标与版本。'],
  create_goal: ['创建目标', '创建一个跨多轮保持的目标。'],
  update_goal: ['更新目标', '更新目标内容或完成状态。'],
  exit_plan_mode: ['提交计划', '把完整实施计划提交给你审批；计划模式下模型只做只读勘察。'],
  send_message: ['给子代理发消息', '向指定的子代理发送消息。'],
  list_agents: ['列出子代理', '列出当前会话的整个子代理树及状态。'],
  wait_agent: ['等待子代理', '等待子代理、会话消息或其他输入后再继续下一步。'],
  interrupt_agent: ['中断子代理', '中断指定子代理的执行（预设配置开启时可用）。'],
  list_subagent_models: ['列出子代理模型', '查看可为子代理显式选择的模型或路由。'],
  subagent: ['派生子代理', '派生一个独立子代理执行自包含任务，不继承当前对话历史。'],
  subagent_fork: ['派生子代理（继承上下文）', '派生一个继承当前对话上下文的子代理，适合分支探索。'],
  workflow: ['运行工作流', '运行一段 JavaScript 工作流脚本，批量编排子代理并收集结果。'],
  todo_write: ['更新待办', '创建或更新任务待办清单，向你显示执行进度。'],
  web_search: ['网页搜索', '搜索网页并返回结果摘要与链接。'],
  web_fetch: ['抓取网页', '抓取指定 URL 的网页内容并转换为文本。'],
  cordis_inspect: ['Cordis 自省', '查询 DSH 运行时 API，供编写插件或配置时参考。'],
  present: ['展示文件', '把已有文件作为最终交付物展示给用户（卡片/打开入口），不改写文件。'],
  document_render: ['渲染文档', '把文档内容渲染为 Word、Excel、PDF 等文件。'],
  document_convert: ['转换文档', '在支持的文档格式之间转换。'],
  document_recalculate: ['重算文档', '重新计算 Excel 等文档中的公式或缓存值。'],
  plugin_manager: ['管理插件', '列出、启用或禁用当前 profile 的插件；需要 profileContext。'],
  plugin_market: ['插件市场', '查询或安装插件市场里的插件。'],
  run_code: ['运行代码', '运行 TypeScript 程序；在 PTC 工具根下，其他工具以 SDK 形式在程序内调用。'],
  list_mcp_resources: ['列出 MCP 资源', '列出 MCP 服务器提供的资源 URI。'],
  list_mcp_resource_templates: ['列出 MCP 资源模板', '列出 MCP 服务器提供的参数化资源模板。'],
  read_mcp_resource: ['读取 MCP 资源', '按 URI 读取一个 MCP 资源。'],
  compress: ['上下文压缩（旧版工具）', '旧版 compress 工具：把指定历史压缩成一份可接手的摘要；新插件通常已改为 forget 工具。'],
  forget: ['上下文遗忘', '遗忘从 from 锚点到另一个锚点的历史，并留下精炼记忆；用于主动管理上下文窗口。'],
  claim_files: ['认领文件', '编辑前认领工作区路径，获得独占修改权。'],
  claim_status: ['查看认领状态', '查看当前工作区的会话登记、文件认领与待合并区总览。'],
  release_files: ['释放文件认领', '释放本会话已认领的路径。'],
  who_claims: ['查询路径认领', '查询指定路径当前被哪些会话认领。'],
  pending_write: ['写入待合并修改', '目标文件被其他会话认领时，先把改好的内容写入待合并区。'],
  pending_show: ['查看待合并修改', '查看待合并区条目的元信息与内容。'],
  pending_apply: ['应用待合并修改', '对待合并区做三路合并并落盘；无冲突自动清除条目。'],
  pending_drop: ['丢弃待合并修改', '丢弃待合并区条目，不写入文件。'],
  board_list: ['读取公共黑板', '查询公共黑板上的有效公告与共享状态。'],
  board_post: ['发布公共黑板', '向公共黑板发布共享事实、状态或公告。'],
  board_clear: ['清理公共黑板', '清理或归档黑板上的指定条目或主题。'],
  session_call: ['调用其他会话', '向指定活跃会话发送任务、汇报或通知。'],
  session_query: ['查询活跃会话', '按关键词查询当前或跨工作区的活跃会话。'],
  team_task_create: ['创建团队任务', '创建一个 agent-team 团队任务。'],
  team_task_get: ['读取团队任务', '读取一个团队任务的详情。'],
  team_task_list: ['列出团队任务', '列出当前团队的团队任务。'],
  team_task_update: ['更新团队任务', '更新团队任务的状态、负责人或内容。'],
  cua_run_code: ['电脑操作（CUA）', '在 Agent 创建时注册的桌面操作工具，用于观察和操作本机应用；屏蔽时同时隐藏 computer-use 技能。'],
}

/** Tool name → Chinese label and explanation. */
export const TOOL_LABELS = {}
export const TOOL_DESCRIPTIONS = {}
for (const [name, [label, description]] of Object.entries(TOOL_ENTRIES)) {
  TOOL_LABELS[name] = label
  TOOL_DESCRIPTIONS[name] = description
}

/** Human-readable Chinese label for a model or host tool, with a raw-name fallback. */
export function toolLabel(name) {
  if (typeof name !== 'string') return ''
  if (TOOL_LABELS[name] !== undefined) return TOOL_LABELS[name]
  if (name.startsWith('mcp__')) return `MCP 工具（${name}）`
  return name
}

/** Chinese explanation for a tool; unknown tools return an empty string. */
export function toolDescription(name) {
  if (typeof name !== 'string') return ''
  if (TOOL_DESCRIPTIONS[name] !== undefined) return TOOL_DESCRIPTIONS[name]
  if (name.startsWith('mcp__')) return '由外部 MCP 服务器注册的工具；具体用途见工具原始说明。'
  return ''
}
