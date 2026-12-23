window.__ModuleLoader__.load({ id: "dsh-preset-studio", factory: (require) => {
var module = { exports: {} }; var exports = module.exports;
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
let react = require("react");
let react_jsx_runtime = require("react/jsx-runtime");
//#region src/client-style.js
/** Browser styles for the preset studio settings section. */
const STYLE = `
.ps-root {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-width: 720px;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  line-height: 20px;
}
.ps-root *, .ps-root *::before, .ps-root *::after { box-sizing: border-box; }
.ps-root button, .ps-root input, .ps-root select, .ps-root textarea { font: inherit; }
.ps-header { display: flex; flex-direction: column; gap: 4px; }
.ps-title { margin: 0; font-size: 16px; font-weight: 500; line-height: 24px; }
.ps-intro { margin: 0; font-size: 14px; line-height: 22px; color: var(--dsw-alias-label-tertiary); }
.ps-note { margin: 0; font-size: 12px; line-height: 19px; color: var(--dsw-alias-label-tertiary); }
.ps-note code { font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace); font-size: 11px; }

.ps-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.ps-toolbar-left { display: flex; align-items: center; gap: 8px; min-width: 0; }
.ps-count { font-size: 12px; color: var(--dsw-alias-label-tertiary); }
.ps-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }

.ps-button {
  display: inline-flex; align-items: center; justify-content: center; gap: 4px;
  height: 32px; padding: 0 12px; border: 0; border-radius: var(--dsw-radius-md);
  background: transparent; color: var(--dsw-alias-label-primary);
  font-size: 13px; line-height: 20px; white-space: nowrap; cursor: pointer;
}
.ps-button:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
.ps-button:disabled { opacity: .45; cursor: not-allowed; }
.ps-button-primary { background: var(--dsw-alias-button-primary-fill); color: var(--dsw-alias-label-primary-foreground); }
.ps-button-primary:hover:not(:disabled) { background: var(--dsw-alias-button-primary-hover); }
.ps-button-danger { background: var(--dsw-alias-state-error-primary); color: var(--dsw-alias-label-primary-foreground); }
.ps-button-danger:hover:not(:disabled) { background: var(--dsw-alias-state-error-primary); opacity: .88; }
.ps-button-outline { border: 0.5px solid var(--dsw-alias-border-l3); }
.ps-button-sm { height: 28px; padding: 0 10px; font-size: 12px; line-height: 18px; }
.ps-button:focus-visible, .ps-tab:focus-visible, .ps-card-main:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 1px;
}

.ps-banner {
  margin: 0; padding: 10px 12px; border-radius: var(--dsw-radius-md);
  font-size: 12px; line-height: 19px; overflow-wrap: anywhere;
}
.ps-banner-error { background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent); color: var(--dsw-alias-state-error-primary); }
.ps-banner-success { background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 14%, transparent); color: var(--dsw-alias-state-success-primary); }
.ps-banner-warning { background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent); color: var(--dsw-alias-label-secondary); border: 0.5px solid var(--dsw-alias-border-l3); }

.ps-empty {
  display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 28px 18px;
  border: 1px dashed var(--dsw-alias-border-l3); border-radius: var(--dsw-radius-xl);
  text-align: center;
}
.ps-empty-title { margin: 0; font-size: 14px; font-weight: 500; }
.ps-empty-text { margin: 0; max-width: 440px; font-size: 12px; line-height: 19px; color: var(--dsw-alias-label-tertiary); }

.ps-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 12px; }
.ps-card {
  display: flex; flex-direction: column; overflow: hidden;
  border: 0.5px solid var(--dsw-alias-settings-card-stroke);
  border-radius: var(--dsw-radius-xl);
  background: var(--dsw-alias-settings-card-fill);
}
.ps-card-main {
  appearance: none; display: flex; flex: 1; flex-direction: column; gap: 8px;
  padding: 14px; border: 0; background: transparent; color: inherit; text-align: left; cursor: pointer;
}
.ps-card-main:hover { background: var(--dsw-alias-interactive-bg-hover); }
.ps-card-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
.ps-card-title { font-size: 14px; font-weight: 500; line-height: 22px; overflow-wrap: anywhere; }
.ps-card-id {
  margin: 0; font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11px; line-height: 17px; color: var(--dsw-alias-label-tertiary); overflow-wrap: anywhere;
}
.ps-card-desc { margin: 0; font-size: 12px; line-height: 19px; color: var(--dsw-alias-label-secondary); overflow-wrap: anywhere; }
.ps-card-meta { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.ps-tag {
  display: inline-flex; align-items: center; padding: 1px 7px; border-radius: 999px;
  font-size: 10.5px; line-height: 17px; white-space: nowrap;
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-tertiary);
}
.ps-tag-danger { background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 15%, transparent); color: var(--dsw-alias-state-error-primary); }
.ps-tag-primary { background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 15%, transparent); color: var(--dsw-alias-state-business-primary); }

.ps-form { display: flex; flex-direction: column; gap: 14px; }
.ps-panel {
  display: flex; flex-direction: column; gap: 14px; padding: 16px;
  border: 0.5px solid var(--dsw-alias-settings-card-stroke);
  border-radius: var(--dsw-radius-xl);
  background: var(--dsw-alias-settings-card-fill);
}
.ps-panel-plain { padding: 0; border: 0; background: transparent; }
.ps-section-head { display: flex; flex-direction: column; gap: 4px; }
.ps-section-title { margin: 0; font-size: 13px; font-weight: 500; line-height: 20px; }
.ps-section-desc { margin: 0; font-size: 12px; line-height: 19px; color: var(--dsw-alias-label-tertiary); }
.ps-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.ps-field-row { display: grid; grid-template-columns: minmax(0, 1fr) 120px; gap: 12px; align-items: start; }
.ps-label { font-size: 12px; font-weight: 500; color: var(--dsw-alias-label-secondary); }
.ps-hint { margin: 0; font-size: 11px; line-height: 17px; color: var(--dsw-alias-label-tertiary); }
.ps-input, .ps-select, .ps-textarea {
  width: 100%; box-sizing: border-box; padding: 7px 10px;
  border: 0.5px solid var(--dsw-alias-border-l4); border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-3); color: var(--dsw-alias-label-primary);
  font-size: 13px; line-height: 20px;
}
.ps-input:disabled { opacity: .6; }
.ps-input::placeholder, .ps-textarea::placeholder { color: var(--dsw-alias-label-tertiary); }
.ps-input:focus-visible, .ps-select:focus-visible, .ps-textarea:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 1px;
}
.ps-input[aria-invalid='true'] { border-color: var(--dsw-alias-state-error-primary); }
.ps-textarea { resize: vertical; min-height: 96px; }
.ps-select { min-height: 34px; }
.ps-editor-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.ps-editor-heading { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.ps-editor-title { margin: 0; font-size: 15px; font-weight: 500; line-height: 22px; overflow-wrap: anywhere; }
.ps-editor-sub { margin: 0; font-size: 11px; line-height: 17px; color: var(--dsw-alias-label-tertiary); }
.ps-editor-meta { display: flex; flex-direction: column; gap: 2px; }

.ps-tabs {
  display: inline-flex; align-self: flex-start; gap: 2px; padding: 2px;
  border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-2);
}
.ps-tab {
  border: 0; border-radius: var(--dsw-radius-sm); background: transparent;
  padding: 4px 10px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; cursor: pointer;
}
.ps-tab-active { background: var(--dsw-alias-bg-layer-3); color: var(--dsw-alias-label-primary); }

.ps-tree {
  display: flex; flex-direction: column; gap: 2px; padding: 8px;
  border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-layer-1);
  max-height: 480px; overflow: auto;
}
.ps-tree-row {
  display: flex; align-items: flex-start; gap: 8px; padding: 5px 4px;
  border-radius: var(--dsw-radius-sm);
}
.ps-tree-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
.ps-tree-row-blocked { opacity: .55; }
.ps-tree-text { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.ps-tree-title { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.ps-tree-label { font-size: 13px; line-height: 20px; overflow-wrap: anywhere; }
.ps-tree-meta {
  font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 10.5px; line-height: 16px; color: var(--dsw-alias-label-tertiary); overflow-wrap: anywhere;
}
.ps-tree-children {
  display: flex; flex-direction: column; gap: 2px;
  margin-left: 20px; padding-left: 10px; border-left: 0.5px solid var(--dsw-alias-border-l3);
}
.ps-checkbox { width: 14px; height: 14px; margin: 3px 0 0; flex: 0 0 auto; accent-color: var(--dsw-alias-state-business-primary); }
.ps-badge {
  display: inline-flex; align-items: center; padding: 1px 6px; border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-tertiary);
  font-size: 10.5px; line-height: 16px; white-space: nowrap;
}
.ps-badge-warn { background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent); color: var(--dsw-alias-label-secondary); }
.ps-details { margin-left: 22px; padding-bottom: 4px; }
.ps-details summary { cursor: pointer; font-size: 10.5px; line-height: 16px; color: var(--dsw-alias-label-tertiary); }
.ps-details pre {
  margin: 4px 0 0; padding: 8px; border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary);
  font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11px; line-height: 1.55; max-height: 220px; overflow: auto; white-space: pre-wrap; overflow-wrap: anywhere;
}

.ps-skill-tools { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.ps-skill-tools .ps-input { flex: 1; min-width: 150px; }
.ps-skill-list {
  display: flex; flex-direction: column; max-height: 300px; overflow: auto;
  border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-layer-1);
}
.ps-skill { display: flex; align-items: flex-start; gap: 8px; padding: 8px 10px; }
.ps-skill + .ps-skill { border-top: 0.5px solid var(--dsw-alias-border-l2); }
.ps-skill-main { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.ps-skill-name { font-size: 12px; line-height: 19px; overflow-wrap: anywhere; }
.ps-skill-desc { margin: 0; font-size: 11px; line-height: 17px; color: var(--dsw-alias-label-secondary); overflow-wrap: anywhere; }
.ps-skill-meta { font-size: 10px; line-height: 15px; color: var(--dsw-alias-label-tertiary); }
.ps-skill-empty { padding: 10px; }
.ps-skill-add { display: flex; align-items: center; gap: 6px; }
.ps-skill-add .ps-input { flex: 1; min-width: 120px; }

.ps-json {
  width: 100%; min-height: 380px; box-sizing: border-box; padding: 10px;
  border: 0.5px solid var(--dsw-alias-border-l4); border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11.5px; line-height: 1.55; resize: vertical; white-space: pre; overflow: auto;
}
.ps-json:focus-visible { outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: 1px; }
.ps-json-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.ps-loading { padding: 20px 0; color: var(--dsw-alias-label-tertiary); font-size: 12px; }
.ps-divider { height: 0.5px; background: var(--dsw-alias-border-l2); }
.ps-inline { display: inline-flex; align-items: center; gap: 4px; }
`;
//#endregion
//#region src/client.jsx
/**
* Browser half of dsh-preset-studio: the 「手动创建预设」 settings section.
*
* 中文：dsh-preset-studio 的浏览器端：「手动创建预设」设置页。页面只负责编辑与
* 调用宿主 API；真正的保存、注册与权限由宿主侧负责。
*/
const API_ROOT = "api/preset-studio";
const ID_PATTERN = /^[a-z0-9][a-z0-9._-]{0,63}$/;
const SKILL_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const BUILT_IN_NAMES = {
	standard: "标准模式",
	chat: "对话模式",
	ptc: "PTC 模式",
	minimal: "最小模式",
	cordis: "创造模式"
};
const BUILT_IN_DESCRIPTIONS = {
	standard: "适合大多数任务：可以读写文件、运行终端命令、搜索信息。",
	chat: "接近 DeepSeek 网页版对话：按需搜索网页、读取链接，不读写文件、不运行命令。",
	ptc: "包含标准模式的全部能力；适合成批调用工具后再筛选、整理、去重、计数或总结。",
	minimal: "只使用终端和图片读取，并启用上下文压缩；适合测试和比较基础能力。",
	cordis: "通过对话定制 DSH：让 Agent 写插件添加功能或界面，或组合工具与提示词创造自己的模式。"
};
const ROW_LABELS = {
	persona: "系统提示词（persona 前缀）",
	"agent-instructions": "项目指令文件（AGENTS.md 等）",
	"time-context": "当前时间上下文",
	"tool-bash": "终端 · Bash",
	"tool-pwsh": "终端 · PowerShell",
	"tool-fs": "文件读写与编辑",
	"tool-fs-search": "文件搜索（glob / grep）",
	"tool-jobs": "后台作业管理",
	"tool-schedule": "定时任务",
	"skill-filesystem": "技能目录加载",
	"tool-skill": "技能调用",
	"command-goal": "目标命令（/goal）",
	"tool-goal": "目标工具",
	planning: "计划模式",
	"plan-mode": "计划模式实现",
	compaction: "自动压缩与结果裁剪",
	"compaction-basic": "官方自动压缩",
	"command-compact": "/compact 手动压缩命令",
	"tool-result-pruner": "工具结果裁剪",
	delegation: "子代理与工作流",
	"tool-subagent-control": "子代理消息与状态",
	"tool-subagent": "子代理（spawn）",
	"tool-subagent-fork": "子代理（fork）",
	"workflow-ptc": "工作流引擎",
	"tool-workflow": "工作流工具",
	"tool-ask-user": "向用户提问",
	"tool-todo": "待办清单",
	"tool-web": "网页搜索与抓取",
	"tool-cordis": "Cordis 自省（cordis_inspect）",
	present: "展示文件",
	"tool-document": "文档工具（Office）",
	"tool-plugin-manager": "插件管理工具",
	"tool-plugin-market": "插件市场工具"
};
const MODULE_LABELS = {
	"@deepseek-ai/dsh-persona": "系统提示词（persona 前缀）",
	"@deepseek-ai/dsh-agent-instructions": "项目指令文件（AGENTS.md 等）",
	"@deepseek-ai/dsh-time-context": "当前时间上下文",
	"@deepseek-ai/dsh-tool-bash": "终端 · Bash",
	"@deepseek-ai/dsh-tool-pwsh": "终端 · PowerShell",
	"@deepseek-ai/dsh-tool-fs": "文件读写与编辑",
	"@deepseek-ai/dsh-tool-fs-search": "文件搜索（glob / grep）",
	"@deepseek-ai/dsh-tool-jobs": "后台作业管理",
	"@deepseek-ai/dsh-tool-schedule": "定时任务",
	"@deepseek-ai/dsh-skill-filesystem": "技能目录加载",
	"@deepseek-ai/dsh-tool-skill": "技能调用",
	"@deepseek-ai/dsh-command-goal": "目标命令（/goal）",
	"@deepseek-ai/dsh-tool-goal": "目标工具",
	"@deepseek-ai/dsh-plan-mode": "计划模式实现",
	"@deepseek-ai/dsh-compaction-basic": "官方自动压缩",
	"@deepseek-ai/dsh-command-compact": "/compact 手动压缩命令",
	"@deepseek-ai/dsh-compaction-tool-result-pruner": "工具结果裁剪",
	"@deepseek-ai/dsh-tool-subagent-control": "子代理消息与状态",
	"@deepseek-ai/dsh-tool-subagent": "子代理",
	"@deepseek-ai/dsh-workflow-ptc": "工作流引擎",
	"@deepseek-ai/dsh-tool-workflow": "工作流工具",
	"@deepseek-ai/dsh-tool-ask-user": "向用户提问",
	"@deepseek-ai/dsh-tool-todo": "待办清单",
	"@deepseek-ai/dsh-tool-web": "网页搜索与抓取",
	"@deepseek-ai/dsh-tool-cordis": "Cordis 自省（cordis_inspect）",
	"@deepseek-ai/dsh-tool-present": "展示文件",
	"@deepseek-ai/dsh-tool-document": "文档工具（Office）",
	"@deepseek-ai/dsh-plugin-manager/tools": "插件管理工具",
	"@deepseek-ai/dsh-plugin-market/tools": "插件市场工具"
};
const SKILL_SOURCE_LABELS = {
	"project-dsh": "项目 .dsh",
	"project-agents": "项目 .agents",
	"user-dsh": "用户 .dsh",
	"user-agents": "用户 .agents",
	custom: "自定义",
	bundled: "内置",
	runtime: "运行时",
	manual: "手动"
};
const messageOf = (error) => error instanceof Error ? error.message : String(error);
const cloneValue = (value) => typeof structuredClone === "function" ? structuredClone(value) : JSON.parse(JSON.stringify(value));
const isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
const isJsExpr = (value) => isRecord(value) && typeof value.__jsExpr === "string";
async function api(path, options = {}) {
	const init = {
		method: options.method ?? "GET",
		headers: {}
	};
	if (options.body !== void 0) {
		init.headers["content-type"] = "application/json";
		init.body = JSON.stringify(options.body);
	}
	const response = await fetch(`${API_ROOT}/${path}`, init);
	let payload = null;
	try {
		payload = await response.json();
	} catch {
		payload = null;
	}
	if (!response.ok || payload?.ok === false) throw new Error(payload?.error || `请求失败（HTTP ${response.status}）`);
	return payload;
}
function presetName(row) {
	if (row === void 0) return "";
	return row.name || BUILT_IN_NAMES[row.id] || row.id;
}
function rowLabel(row) {
	if (typeof row.id === "string" && ROW_LABELS[row.id] !== void 0) return ROW_LABELS[row.id];
	if (MODULE_LABELS[row.name] !== void 0) return MODULE_LABELS[row.name];
	if (typeof row.id === "string" && row.id.length > 0) return row.id;
	return row.name;
}
function walkRows(rows, visit, path = []) {
	if (!Array.isArray(rows)) return;
	for (const [index, row] of rows.entries()) {
		if (!isRecord(row)) continue;
		const rowPath = [...path, index];
		visit(row, rowPath);
		if (row.group === true) walkRows(row.config, visit, rowPath);
	}
}
function findRows(rows, predicate) {
	const found = [];
	walkRows(rows, (row, path) => {
		if (predicate(row)) found.push({
			row,
			path
		});
	});
	return found;
}
function findPersonaRow(rows) {
	return findRows(rows, (row) => row.name === "@deepseek-ai/dsh-persona")[0];
}
function getPersonaPrefix(rows) {
	const found = findPersonaRow(rows);
	if (found === void 0) return "";
	return isRecord(found.row.config) && typeof found.row.config.prefix === "string" ? found.row.config.prefix : "";
}
function setPersonaPrefix(rows, prefix) {
	const found = findPersonaRow(rows);
	if (found === void 0) {
		if (prefix.length > 0) rows.unshift({
			id: "persona",
			name: "@deepseek-ai/dsh-persona",
			config: { prefix }
		});
		return;
	}
	const config = isRecord(found.row.config) ? found.row.config : {};
	found.row.config = {
		...config,
		prefix
	};
}
function findSkillRows(rows) {
	return findRows(rows, (row) => row.name === "@deepseek-ai/dsh-tool-skill");
}
function getExcludedSkills(rows) {
	const excluded = /* @__PURE__ */ new Set();
	for (const { row } of findSkillRows(rows)) {
		if (!isRecord(row.config) || !Array.isArray(row.config.excludedSkills)) continue;
		for (const name of row.config.excludedSkills) if (typeof name === "string" && name.length > 0) excluded.add(name);
	}
	return excluded;
}
function setExcludedSkills(rows, names) {
	const sorted = [...new Set(names)].filter((name) => typeof name === "string" && name.length > 0).sort();
	for (const { row } of findSkillRows(rows)) row.config = {
		...isRecord(row.config) ? row.config : {},
		excludedSkills: sorted
	};
}
function evaluateCondition(value, env) {
	if (value === void 0) return {
		known: true,
		disabled: false
	};
	if (typeof value === "boolean") return {
		known: true,
		disabled: value
	};
	if (!isJsExpr(value)) return {
		known: false,
		condition: String(value)
	};
	const text = value.__jsExpr.trim();
	const platformEqual = /^process\.platform\s*===\s*(['"])([^'"]+)\1$/.exec(text);
	if (platformEqual !== null) return {
		known: true,
		disabled: env.platform === platformEqual[2]
	};
	const platformNotEqual = /^process\.platform\s*!==\s*(['"])([^'"]+)\1$/.exec(text);
	if (platformNotEqual !== null) return {
		known: true,
		disabled: env.platform !== platformNotEqual[2]
	};
	if (/^!\s*ctx\.get\(\s*(['"])profileContext\1\s*\)$/.exec(text) !== null) return {
		known: true,
		disabled: !env.hasProfileContext
	};
	if (/^ctx\.get\(\s*(['"])profileContext\1\s*\)$/.exec(text) !== null) return {
		known: true,
		disabled: env.hasProfileContext
	};
	return {
		known: false,
		condition: text
	};
}
function validatePlugins(rows) {
	if (!Array.isArray(rows)) throw new Error("预设组合必须是数组");
	for (const [index, row] of rows.entries()) {
		if (!isRecord(row)) throw new Error(`第 ${index + 1} 行不是插件对象`);
		if (typeof row.name !== "string" || row.name.trim().length === 0) throw new Error(`第 ${index + 1} 行缺少 name`);
		if (row.disabled !== void 0 && typeof row.disabled !== "boolean" && !isJsExpr(row.disabled)) throw new Error(`第 ${index + 1} 行的 disabled 必须是布尔值或 !!js 对象`);
		if (row.group === true) validatePlugins(row.config);
	}
}
function toDraft(spec) {
	return {
		id: spec.id,
		name: spec.name ?? "",
		description: spec.description ?? "",
		order: String(spec.order ?? 100),
		base: spec.base ?? "",
		plugins: cloneValue(spec.plugins ?? [])
	};
}
function draftKey(draft) {
	return JSON.stringify({
		id: draft.id.trim(),
		name: draft.name.trim(),
		description: draft.description.trim(),
		order: Number(draft.order === "" ? 100 : draft.order),
		base: (draft.base ?? "").trim(),
		plugins: draft.plugins
	});
}
function uniquePresetId(state) {
	const used = /* @__PURE__ */ new Set();
	for (const row of state?.roster ?? []) used.add(row.id);
	for (const spec of state?.presets ?? []) used.add(spec.id);
	for (let index = 1; index < 1e3; index += 1) {
		const id = `my-preset-${index}`;
		if (!used.has(id)) return id;
	}
	return `my-preset-${Date.now()}`;
}
function updateRowDisabled(rows, path, disabled) {
	const next = cloneValue(rows);
	let current = next;
	for (const [index, part] of path.entries()) {
		const row = current?.[part];
		if (!isRecord(row)) return rows;
		if (index === path.length - 1) {
			row.disabled = disabled;
			return next;
		}
		current = row.config;
	}
	return rows;
}
function Banner({ tone, children }) {
	return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
		className: `ps-banner ps-banner-${tone}`,
		role: tone === "error" ? "alert" : void 0,
		children
	});
}
function Checkbox({ checked, disabled, onChange, label }) {
	return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
		className: "ps-checkbox",
		type: "checkbox",
		checked,
		disabled,
		"aria-label": label,
		onChange
	});
}
function ToolTree({ rows, path = [], blockedByParent = false, env, onToggle }) {
	if (!Array.isArray(rows)) return null;
	return rows.map((row, index) => {
		if (!isRecord(row)) return null;
		const rowPath = [...path, index];
		const own = evaluateCondition(row.disabled, env);
		const group = row.group === true;
		const blocked = blockedByParent || own.known && own.disabled;
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: `ps-tree-row${blocked ? " ps-tree-row-blocked" : ""}`,
				children: [own.known ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Checkbox, {
					checked: !blocked,
					disabled: blockedByParent,
					onChange: (event) => {
						onToggle(rowPath, !event.target.checked);
					},
					label: `${blocked ? "启用" : "停用"} ${rowLabel(row)}`
				}) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ps-tree-text",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-tree-title",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ps-tree-label",
								children: rowLabel(row)
							}),
							group ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ps-badge",
								children: "组"
							}) : null,
							own.known ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ps-badge ps-badge-warn",
								title: own.condition,
								children: "条件启用"
							}),
							blockedByParent ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ps-badge",
								children: "上级已关闭"
							}) : null
						]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-tree-meta",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: row.name }), typeof row.id === "string" && row.id.length > 0 ? ` · ${row.id}` : ""]
					})]
				})]
			}),
			!group && row.config !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", {
				className: "ps-details",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("summary", { children: "查看配置" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", { children: JSON.stringify(row.config, null, 2) })]
			}) : null,
			group && Array.isArray(row.config) ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "ps-tree-children",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToolTree, {
					rows: row.config,
					path: rowPath,
					blockedByParent: blocked,
					env,
					onToggle
				})
			}) : null
		] }, `${rowPath.join(".")}:${row.id ?? row.name}`);
	});
}
/** Settings section for manually composing agent presets. */
function PresetStudioSection() {
	const [state, setState] = (0, react.useState)(null);
	const [loading, setLoading] = (0, react.useState)(true);
	const [loadError, setLoadError] = (0, react.useState)(null);
	const [mode, setMode] = (0, react.useState)("list");
	const [draft, setDraft] = (0, react.useState)(null);
	const [original, setOriginal] = (0, react.useState)(null);
	const [isNew, setIsNew] = (0, react.useState)(false);
	const [newForm, setNewForm] = (0, react.useState)({
		templateId: "",
		id: "",
		name: ""
	});
	const [formError, setFormError] = (0, react.useState)(null);
	const [creating, setCreating] = (0, react.useState)(false);
	const [error, setError] = (0, react.useState)(null);
	const [notice, setNotice] = (0, react.useState)(null);
	const [saving, setSaving] = (0, react.useState)(false);
	const [tab, setTab] = (0, react.useState)("visual");
	const [jsonText, setJsonText] = (0, react.useState)("");
	const [jsonError, setJsonError] = (0, react.useState)(null);
	const [skills, setSkills] = (0, react.useState)({
		status: "idle",
		items: [],
		error: null
	});
	const [skillsSource, setSkillsSource] = (0, react.useState)({
		primary: "",
		fallback: ""
	});
	const [skillFilter, setSkillFilter] = (0, react.useState)("");
	const [manualSkill, setManualSkill] = (0, react.useState)("");
	const skillsSeq = (0, react.useRef)(0);
	const refreshState = (0, react.useCallback)(async () => {
		const payload = await api("state");
		setState(payload);
		setLoadError(null);
		return payload;
	}, []);
	const load = (0, react.useCallback)(async () => {
		setLoading(true);
		setLoadError(null);
		try {
			await refreshState();
		} catch (caught) {
			setLoadError(messageOf(caught));
		} finally {
			setLoading(false);
		}
	}, [refreshState]);
	(0, react.useEffect)(() => {
		load();
	}, [load]);
	const refreshSkills = (0, react.useCallback)(async (primary, fallback = "") => {
		const ticket = ++skillsSeq.current;
		setSkillsSource({
			primary,
			fallback
		});
		if (!primary) {
			setSkills({
				status: "idle",
				items: [],
				error: null
			});
			return;
		}
		setSkills({
			status: "loading",
			items: [],
			error: null
		});
		const fetchSkills = async (id) => {
			return (await api(`skills?id=${encodeURIComponent(id)}`)).skills ?? [];
		};
		try {
			const items = await fetchSkills(primary);
			if (ticket === skillsSeq.current) setSkills({
				status: "ready",
				items,
				error: null
			});
			return;
		} catch (firstError) {
			if (fallback.length > 0 && fallback !== primary) try {
				const items = await fetchSkills(fallback);
				if (ticket === skillsSeq.current) setSkills({
					status: "ready",
					items,
					error: null
				});
				return;
			} catch (secondError) {
				if (ticket === skillsSeq.current) setSkills({
					status: "error",
					items: [],
					error: messageOf(secondError)
				});
				return;
			}
			if (ticket === skillsSeq.current) setSkills({
				status: "error",
				items: [],
				error: messageOf(firstError)
			});
		}
	}, []);
	const roster = state?.roster ?? [];
	const templates = (0, react.useMemo)(() => roster, [roster]);
	const writesBlocked = (state?.fileErrors?.length ?? 0) > 0;
	const env = {
		platform: state?.platform ?? "",
		hasProfileContext: state?.hasProfileContext !== false
	};
	const currentRow = (0, react.useMemo)(() => draft === null ? void 0 : roster.find((row) => row.id === draft.id), [roster, draft]);
	const dirty = mode === "edit" && draft !== null && (isNew || original === null || draftKey(draft) !== draftKey(original));
	const hasSkillTool = draft !== null && findSkillRows(draft.plugins).length > 0;
	const resetSkills = (0, react.useCallback)(() => {
		skillsSeq.current += 1;
		setSkills({
			status: "idle",
			items: [],
			error: null
		});
		setSkillsSource({
			primary: "",
			fallback: ""
		});
		setSkillFilter("");
		setManualSkill("");
	}, []);
	const startNew = () => {
		const preferred = templates.find((row) => row.id === "standard" && row.broken === void 0) ?? templates.find((row) => row.broken === void 0) ?? templates[0];
		setNewForm({
			templateId: preferred?.id ?? "",
			id: uniquePresetId(state),
			name: preferred === void 0 ? "" : `${presetName(preferred)} 副本`
		});
		setFormError(null);
		setError(null);
		setNotice(null);
		setMode("new");
	};
	const handleTemplateChange = (event) => {
		const nextId = event.target.value;
		setNewForm((current) => {
			const previous = roster.find((row) => row.id === current.templateId);
			const next = roster.find((row) => row.id === nextId);
			const previousAuto = previous === void 0 ? "" : `${presetName(previous)} 副本`;
			const nextAuto = next === void 0 ? "" : `${presetName(next)} 副本`;
			const name = current.name.trim().length === 0 || current.name === previousAuto ? nextAuto : current.name;
			return {
				...current,
				templateId: nextId,
				name
			};
		});
	};
	const createFromTemplate = async (event) => {
		if (event !== void 0) event.preventDefault();
		if (creating) return;
		const templateId = newForm.templateId.trim();
		const id = newForm.id.trim();
		const name = newForm.name.trim();
		if (templateId.length === 0) {
			setFormError("请选择一个模板");
			return;
		}
		if (!ID_PATTERN.test(id)) {
			setFormError("ID 只能使用小写字母、数字、点、下划线和连字符，且必须以字母或数字开头");
			return;
		}
		if (roster.some((row) => row.id === id) || (state?.presets ?? []).some((spec) => spec.id === id)) {
			setFormError(`ID「${id}」已被占用`);
			return;
		}
		if (name.length === 0) {
			setFormError("请填写预设名称");
			return;
		}
		setCreating(true);
		setFormError(null);
		try {
			const template = (await api(`template?id=${encodeURIComponent(templateId)}`)).template;
			const next = {
				id,
				name,
				description: template.description ?? "",
				order: "100",
				base: templateId,
				plugins: template.plugins
			};
			setDraft(next);
			setOriginal(null);
			setIsNew(true);
			setMode("edit");
			setError(null);
			setNotice(null);
			setTab("visual");
			setJsonText("");
			setJsonError(null);
			setFormError(null);
			setSkillFilter("");
			setManualSkill("");
			if (findSkillRows(next.plugins).length > 0) refreshSkills(templateId);
			else resetSkills();
		} catch (caught) {
			setFormError(messageOf(caught));
		} finally {
			setCreating(false);
		}
	};
	const editSpec = (spec) => {
		const next = toDraft(spec);
		setDraft(next);
		setOriginal(cloneValue(next));
		setIsNew(false);
		setMode("edit");
		setError(null);
		setNotice(null);
		setTab("visual");
		setJsonText("");
		setJsonError(null);
		setSkillFilter("");
		setManualSkill("");
		if (findSkillRows(next.plugins).length > 0) refreshSkills(next.base || next.id, next.id);
		else resetSkills();
	};
	const goList = () => {
		if (mode === "edit" && draft !== null && (isNew || dirty)) {
			if (!window.confirm("当前修改尚未保存，确定放弃？")) return;
		}
		skillsSeq.current += 1;
		setMode("list");
		setDraft(null);
		setOriginal(null);
		setIsNew(false);
		setError(null);
		setNotice(null);
		setTab("visual");
		setJsonText("");
		setJsonError(null);
		setSkills({
			status: "idle",
			items: [],
			error: null
		});
		setSkillFilter("");
		setManualSkill("");
	};
	const handlePersonaChange = (value) => {
		setDraft((current) => {
			if (current === null) return current;
			const plugins = cloneValue(current.plugins);
			setPersonaPrefix(plugins, value);
			return {
				...current,
				plugins
			};
		});
	};
	const handleToggleRow = (rowPath, disabled) => {
		setDraft((current) => {
			if (current === null) return current;
			return {
				...current,
				plugins: updateRowDisabled(current.plugins, rowPath, disabled)
			};
		});
	};
	const toggleSkill = (name, allowed) => {
		setDraft((current) => {
			if (current === null) return current;
			const excluded = getExcludedSkills(current.plugins);
			if (allowed) excluded.delete(name);
			else excluded.add(name);
			const plugins = cloneValue(current.plugins);
			setExcludedSkills(plugins, excluded);
			return {
				...current,
				plugins
			};
		});
	};
	const addManualSkill = () => {
		const name = manualSkill.trim();
		if (name.length === 0) return;
		if (!SKILL_PATTERN.test(name)) {
			setError("技能名只能使用小写字母、数字和连字符");
			return;
		}
		setError(null);
		setDraft((current) => {
			if (current === null) return current;
			const excluded = getExcludedSkills(current.plugins);
			excluded.add(name);
			const plugins = cloneValue(current.plugins);
			setExcludedSkills(plugins, excluded);
			return {
				...current,
				plugins
			};
		});
		setManualSkill("");
	};
	const parseJsonPlugins = () => {
		let parsed;
		try {
			parsed = JSON.parse(jsonText);
		} catch (caught) {
			setJsonError(`JSON 解析失败：${messageOf(caught)}`);
			return null;
		}
		try {
			validatePlugins(parsed);
		} catch (caught) {
			setJsonError(messageOf(caught));
			return null;
		}
		setJsonError(null);
		return parsed;
	};
	const applyJson = () => {
		const parsed = parseJsonPlugins();
		if (parsed === null) return null;
		setDraft((current) => current === null ? current : {
			...current,
			plugins: parsed
		});
		return parsed;
	};
	const openJsonTab = () => {
		if (draft === null || tab === "json") return;
		setJsonText(JSON.stringify(draft.plugins, null, 2));
		setJsonError(null);
		setTab("json");
	};
	const openVisualTab = () => {
		if (tab !== "json") return;
		const parsed = parseJsonPlugins();
		if (parsed === null) return;
		setDraft((current) => current === null ? current : {
			...current,
			plugins: parsed
		});
		setJsonText("");
		setTab("visual");
	};
	const saveDraft = async () => {
		if (draft === null || saving) return;
		if (writesBlocked) {
			setError("预设数据文件存在错误，请先修复数据文件后再保存");
			return;
		}
		let plugins = draft.plugins;
		if (tab === "json") {
			const parsed = parseJsonPlugins();
			if (parsed === null) return;
			plugins = parsed;
			setDraft((current) => current === null ? current : {
				...current,
				plugins: parsed
			});
		}
		const id = draft.id.trim();
		const name = draft.name.trim();
		const description = draft.description.trim();
		if (!ID_PATTERN.test(id)) {
			setError("ID 只能使用小写字母、数字、点、下划线和连字符，且必须以字母或数字开头");
			return;
		}
		if (name.length === 0) {
			setError("预设名称不能为空");
			return;
		}
		const order = draft.order === "" ? 100 : Number(draft.order);
		if (!Number.isFinite(order)) {
			setError("排序必须是数字");
			return;
		}
		try {
			validatePlugins(plugins);
		} catch (caught) {
			setError(messageOf(caught));
			return;
		}
		setSaving(true);
		setError(null);
		setNotice(null);
		try {
			const next = toDraft((await api("save", {
				method: "POST",
				body: {
					create: isNew,
					preset: {
						id,
						name,
						description,
						order,
						base: draft.base,
						plugins
					}
				}
			})).preset);
			setDraft(next);
			setOriginal(cloneValue(next));
			setIsNew(false);
			setMode("edit");
			setTab("visual");
			setJsonText("");
			setJsonError(null);
			setNotice("已保存。新会话会使用新版本；已经开始的会话保持原组合。可在「Agent 预设」页把它设为默认。");
			try {
				await refreshState();
			} catch (caught) {
				setError(`已保存，但刷新列表失败：${messageOf(caught)}`);
			}
		} catch (caught) {
			setError(messageOf(caught));
		} finally {
			setSaving(false);
		}
	};
	const deleteDraft = async () => {
		if (draft === null || saving) return;
		if (isNew) {
			goList();
			return;
		}
		if (!window.confirm(`确定删除自定义预设「${draft.name || draft.id}」？此操作不可撤销。`)) return;
		setSaving(true);
		setError(null);
		try {
			await api("delete", {
				method: "POST",
				body: { id: draft.id }
			});
			await refreshState();
			skillsSeq.current += 1;
			setMode("list");
			setDraft(null);
			setOriginal(null);
			setIsNew(false);
			setNotice(null);
			setError(null);
			setTab("visual");
			setJsonText("");
			setJsonError(null);
			setSkills({
				status: "idle",
				items: [],
				error: null
			});
			setSkillFilter("");
			setManualSkill("");
		} catch (caught) {
			setError(messageOf(caught));
		} finally {
			setSaving(false);
		}
	};
	const excludedSkills = draft === null ? /* @__PURE__ */ new Set() : getExcludedSkills(draft.plugins);
	const skillItems = skills.items.map((item) => ({
		...item,
		manual: false
	}));
	const skillNames = new Set(skillItems.map((item) => item.name));
	for (const name of excludedSkills) if (!skillNames.has(name)) skillItems.push({
		name,
		description: "当前模板的技能清单没有返回这个名称。",
		source: "manual",
		manual: true
	});
	const visibleSkills = skillItems.filter((item) => {
		const query = skillFilter.trim().toLowerCase();
		if (query.length === 0) return true;
		return item.name.toLowerCase().includes(query) || (item.description ?? "").toLowerCase().includes(query);
	});
	const selectedTemplate = newForm.templateId.length === 0 ? void 0 : roster.find((row) => row.id === newForm.templateId);
	if (loading && state === null) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
		className: "ps-root",
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
			className: "ps-loading",
			children: "正在读取预设…"
		})
	});
	if (loadError !== null && state === null) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
		className: "ps-root",
		children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Banner, {
			tone: "error",
			children: ["读取预设失败：", loadError]
		}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
			type: "button",
			className: "ps-button ps-button-outline",
			onClick: () => {
				load();
			},
			children: "重试"
		}) })]
	});
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
		className: "ps-root",
		children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
				className: "ps-header",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
						className: "ps-title",
						children: "手动创建预设"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "ps-intro",
						children: "以现有预设为模板，手工修改系统提示词、开关工具与插件、屏蔽技能。保存后，新会话可在「Agent 预设」页选用或设为默认。"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
						className: "ps-note",
						children: [
							"预设是一个插件行列表；这里把常用的 persona 前缀、工具行和 ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "excludedSkills" }),
							" 做成了可视化编辑，另外保留完整 JSON 编辑。"
						]
					})
				]
			}),
			state?.fileErrors?.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
				tone: "error",
				children: state.fileErrors.join("；")
			}) : null,
			loadError !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Banner, {
				tone: "error",
				children: ["读取预设失败：", loadError]
			}) : null,
			mode === "list" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ps-toolbar",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "ps-count",
						children: ["我的预设：", state?.presets?.length ?? 0]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-actions",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ps-button ps-button-outline ps-button-sm",
							onClick: () => {
								load();
							},
							children: "刷新"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ps-button ps-button-primary",
							disabled: writesBlocked,
							onClick: startNew,
							children: "＋ 新建预设"
						})]
					})]
				}),
				writesBlocked ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: "ps-hint",
					children: "预设数据文件存在错误，当前不能新建或保存；请先修复数据文件。"
				}) : null,
				(state?.presets?.length ?? 0) === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ps-empty",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
							className: "ps-empty-title",
							children: "还没有自定义预设"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "ps-empty-text",
							children: "选一个现有预设作为模板，改提示词和工具，做一份只属于你的模式。"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ps-button ps-button-primary",
							disabled: writesBlocked,
							onClick: startNew,
							children: "从模板创建"
						})
					]
				}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "ps-cards",
					children: (state?.presets ?? []).map((spec) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("article", {
						className: "ps-card",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "ps-card-main",
							onClick: () => {
								editSpec(spec);
							},
							"aria-label": `编辑预设 ${spec.name}`,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: "ps-card-head",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ps-card-title",
										children: spec.name
									}), spec.isDefault === true ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ps-tag ps-tag-primary",
										children: "新会话默认"
									}) : null]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
									className: "ps-card-id",
									children: spec.id
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "ps-card-desc",
									children: spec.description || "（没有说明）"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: "ps-card-meta",
									children: [
										spec.base ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "ps-tag",
											children: ["模板 ", spec.base]
										}) : null,
										spec.broken !== void 0 || spec.registrationError !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "ps-tag ps-tag-danger",
											children: "加载失败"
										}) : null,
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "ps-tag",
											children: "点击编辑"
										})
									]
								})
							]
						})
					}, spec.id))
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: "ps-note",
					children: "基础预设的启用/停用与默认选择仍在「Agent 预设」页；这里只管理由本插件创建的自定义预设。"
				})
			] }) : null,
			mode === "new" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "ps-actions",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: "ps-button ps-button-sm",
					onClick: goList,
					children: "← 返回我的预设"
				})
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
				className: "ps-panel ps-form",
				onSubmit: createFromTemplate,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-section-head",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
							className: "ps-section-title",
							children: "从模板创建"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "ps-section-desc",
							children: "选择一个内置或自定义预设作为起点。创建后会把完整组合复制到一个新的自定义预设中，之后互不影响。"
						})]
					}),
					formError === null ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						tone: "error",
						children: formError
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
						className: "ps-field",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ps-label",
								children: "模板"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
								className: "ps-select",
								value: newForm.templateId,
								onChange: handleTemplateChange,
								disabled: creating,
								children: templates.map((row) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("option", {
									value: row.id,
									disabled: row.broken !== void 0,
									children: [
										presetName(row),
										"（",
										row.id,
										"）",
										row.broken === void 0 ? "" : " — 加载失败"
									]
								}, row.id))
							}),
							selectedTemplate === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: "ps-hint",
								children: [
									selectedTemplate.description || BUILT_IN_DESCRIPTIONS[selectedTemplate.id] || "没有说明",
									" · ID: ",
									selectedTemplate.id
								]
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-field-row",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
							className: "ps-field",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ps-label",
								children: "预设名称"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								className: "ps-input",
								value: newForm.name,
								maxLength: 120,
								onChange: (event) => {
									setNewForm((current) => ({
										...current,
										name: event.target.value
									}));
								},
								placeholder: "例如：我的日常模式",
								disabled: creating
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
							className: "ps-field",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ps-label",
								children: "预设 ID"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								className: "ps-input",
								value: newForm.id,
								maxLength: 64,
								onChange: (event) => {
									setNewForm((current) => ({
										...current,
										id: event.target.value
									}));
								},
								placeholder: "my-preset-1",
								disabled: creating,
								spellCheck: false
							})]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "ps-hint",
						children: "ID 只用于会话记录和内部引用，创建后不可修改；请使用小写字母、数字、点、下划线和连字符。"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-actions",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "ps-button ps-button-primary",
							disabled: creating || writesBlocked || selectedTemplate === void 0,
							children: creating ? "正在读取模板…" : "创建并编辑"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ps-button ps-button-outline",
							onClick: goList,
							disabled: creating,
							children: "取消"
						})]
					})
				]
			})] }) : null,
			mode === "edit" && draft !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "ps-actions",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "ps-button ps-button-sm",
						onClick: goList,
						disabled: saving,
						children: "← 返回我的预设"
					})
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ps-editor-head",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-editor-heading",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								className: "ps-editor-title",
								children: isNew ? "创建预设" : `编辑预设 · ${draft.name || draft.id}`
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
								className: "ps-editor-sub",
								children: [
									"ID：",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: draft.id }),
									draft.base ? ` · 模板：${draft.base}` : ""
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ps-card-meta",
								children: [currentRow?.isDefault === true ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-tag ps-tag-primary",
									children: "新会话默认"
								}) : null, currentRow?.broken !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-tag ps-tag-danger",
									title: currentRow.broken,
									children: "当前加载失败"
								}) : null]
							})
						]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-actions",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ps-button ps-button-primary",
							onClick: () => {
								saveDraft();
							},
							disabled: saving || writesBlocked,
							children: saving ? "保存中…" : "保存"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ps-button ps-button-danger",
							onClick: () => {
								deleteDraft();
							},
							disabled: saving,
							children: isNew ? "放弃" : "删除"
						})]
					})]
				}),
				error === null ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
					tone: "error",
					children: error
				}),
				notice === null ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
					tone: "success",
					children: notice
				}),
				writesBlocked ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
					tone: "error",
					children: "预设数据文件存在错误，当前不能保存；请先修复数据文件。"
				}) : null,
				currentRow?.registrationError !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Banner, {
					tone: "warning",
					children: ["注册失败：", currentRow.registrationError]
				}) : null,
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ps-panel",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ps-section-head",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								className: "ps-section-title",
								children: "基本信息"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ps-section-desc",
								children: "名称和说明会出现在「Agent 预设」的卡片里。排序数字越小越靠前。"
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ps-field-row",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
								className: "ps-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-label",
									children: "预设名称"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: "ps-input",
									value: draft.name,
									maxLength: 120,
									onChange: (event) => {
										setDraft((current) => current === null ? current : {
											...current,
											name: event.target.value
										});
									},
									disabled: saving
								})]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
								className: "ps-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-label",
									children: "排序"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: "ps-input",
									type: "number",
									value: draft.order,
									onChange: (event) => {
										setDraft((current) => current === null ? current : {
											...current,
											order: event.target.value
										});
									},
									disabled: saving
								})]
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ps-field-row",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
								className: "ps-field",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ps-label",
										children: "预设 ID"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										className: "ps-input",
										value: draft.id,
										disabled: true,
										readOnly: true,
										spellCheck: false
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ps-hint",
										children: isNew ? "创建后不可修改。" : "ID 创建后不可修改；要换 ID 请新建一个预设。"
									})
								]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
								className: "ps-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-label",
									children: "模板"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: "ps-input",
									value: draft.base || "（无）",
									disabled: true,
									readOnly: true
								})]
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
							className: "ps-field",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ps-label",
								children: "说明"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
								className: "ps-textarea",
								value: draft.description,
								maxLength: 800,
								rows: 3,
								onChange: (event) => {
									setDraft((current) => current === null ? current : {
										...current,
										description: event.target.value
									});
								},
								placeholder: "这个模式适合做什么？",
								disabled: saving
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ps-tabs",
					role: "tablist",
					"aria-label": "编辑方式",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						role: "tab",
						"aria-selected": tab === "visual",
						className: `ps-tab${tab === "visual" ? " ps-tab-active" : ""}`,
						onClick: openVisualTab,
						children: "可视化"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						role: "tab",
						"aria-selected": tab === "json",
						className: `ps-tab${tab === "json" ? " ps-tab-active" : ""}`,
						onClick: openJsonTab,
						children: "JSON 源码"
					})]
				}),
				tab === "visual" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-panel",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ps-section-head",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
									className: "ps-section-title",
									children: "系统提示词"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "ps-section-desc",
									children: "这里修改预设的 persona 前缀。模型、工具和技能还会各自提供提示；其他部分的系统提示不在此处显示。"
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
								className: "ps-textarea",
								value: getPersonaPrefix(draft.plugins),
								rows: 9,
								onChange: (event) => {
									handlePersonaChange(event.target.value);
								},
								placeholder: "You are a coding agent powered by the {{model}} model.",
								disabled: saving
							}),
							findPersonaRow(draft.plugins) === void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ps-hint",
								children: "当前模板没有 persona 行；填写内容并保存时会自动在开头新增一行。"
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
								className: "ps-hint",
								children: [
									"支持 ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "{{model}}" }),
									" 占位符，由 DSH 在模型请求时替换。"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-panel",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ps-section-head",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								className: "ps-section-title",
								children: "工具与插件"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ps-section-desc",
								children: "勾选表示启用。一个插件行可能注册多个模型工具，它们一起开关；关闭一个组会同时停用组内工具，关闭「自动压缩与结果裁剪」也会移除该组提供的 /compact 命令。带「条件启用」的行由平台或运行环境决定，可切到 JSON 源码手动覆盖。"
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "ps-tree",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToolTree, {
								rows: draft.plugins,
								env,
								onToggle: handleToggleRow
							})
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-panel",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ps-section-head",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								className: "ps-section-title",
								children: "技能"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
								className: "ps-section-desc",
								children: [
									"勾选表示允许模型使用该技能。取消勾选会把技能名写入所有 ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "tool-skill" }),
									" 行的 ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "excludedSkills" }),
									"。这里不修改技能目录本身。"
								]
							})]
						}), !hasSkillTool ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
							className: "ps-note",
							children: [
								"当前组合没有 ",
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "tool-skill" }),
								" 行。可以先在「工具与插件」中查看技能相关行，或使用 JSON 源码添加。"
							]
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ps-skill-tools",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: "ps-input",
									value: skillFilter,
									onChange: (event) => {
										setSkillFilter(event.target.value);
									},
									placeholder: "搜索技能名称或说明…"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "ps-button ps-button-outline ps-button-sm",
									onClick: () => {
										refreshSkills(skillsSource.primary, skillsSource.fallback);
									},
									disabled: skills.status === "loading",
									children: "刷新技能清单"
								})]
							}),
							skills.status === "loading" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ps-loading",
								children: "正在读取当前模板的技能清单…"
							}) : null,
							skills.status === "error" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Banner, {
								tone: "warning",
								children: [
									"读取技能清单失败：",
									skills.error,
									"。仍可在下方手动输入技能名，或用 JSON 源码编辑 excludedSkills。"
								]
							}) : null,
							skills.status === "idle" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ps-note",
								children: "技能清单尚未加载，点击「刷新技能清单」读取。"
							}) : null,
							skills.status === "ready" && skillItems.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ps-note",
								children: "当前模板没有返回可用技能。"
							}) : null,
							skillItems.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "ps-skill-list",
								children: visibleSkills.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "ps-note ps-skill-empty",
									children: "没有匹配的技能。"
								}) : visibleSkills.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
									className: "ps-skill",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										className: "ps-checkbox",
										type: "checkbox",
										checked: !excludedSkills.has(item.name),
										onChange: (event) => {
											toggleSkill(item.name, event.target.checked);
										},
										disabled: saving
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: "ps-skill-main",
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "ps-skill-name",
												children: item.name
											}),
											item.description ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "ps-skill-desc",
												children: item.description
											}) : null,
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
												className: "ps-skill-meta",
												children: [
													SKILL_SOURCE_LABELS[item.source] ?? item.source,
													item.provider ? ` · ${item.provider}` : "",
													item.manual ? " · 手动/模板原有" : ""
												]
											})
										]
									})]
								}, item.name))
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ps-skill-add",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: "ps-input",
									value: manualSkill,
									onChange: (event) => {
										setManualSkill(event.target.value);
									},
									onKeyDown: (event) => {
										if (event.key === "Enter") {
											event.preventDefault();
											addManualSkill();
										}
									},
									placeholder: "手动屏蔽一个技能名，例如 my-skill",
									disabled: saving,
									spellCheck: false
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "ps-button ps-button-outline ps-button-sm",
									onClick: addManualSkill,
									disabled: saving || manualSkill.trim().length === 0,
									children: "屏蔽"
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ps-hint",
								children: "技能清单按当前模板读取；工作目录特有的技能可能不在列表里，可以手动输入。"
							})
						] })]
					})
				] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ps-panel",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ps-section-head",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								className: "ps-section-title",
								children: "插件组合 JSON"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
								className: "ps-section-desc",
								children: [
									"直接编辑完整的 ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "plugins" }),
									" 行列表。支持 ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "{\"__jsExpr\": \"...\"}" }),
									" 形式的条件表达式。应用后会回到可视化编辑器；保存前还可以继续修改。"
								]
							})]
						}),
						jsonError === null ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
							tone: "error",
							children: jsonError
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
							className: "ps-json",
							value: jsonText,
							onChange: (event) => {
								setJsonText(event.target.value);
							},
							spellCheck: false
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ps-json-actions",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ps-button ps-button-outline",
								onClick: () => {
									const parsed = applyJson();
									if (parsed !== null) {
										setJsonText(JSON.stringify(parsed, null, 2));
										setJsonError(null);
									}
								},
								children: "应用 JSON"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ps-button",
								onClick: openVisualTab,
								children: "应用并回到可视化"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ps-actions",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "ps-button ps-button-primary",
						onClick: () => {
							saveDraft();
						},
						disabled: saving || writesBlocked,
						children: saving ? "保存中…" : "保存"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "ps-button ps-button-danger",
						onClick: () => {
							deleteDraft();
						},
						disabled: saving,
						children: isNew ? "放弃" : "删除"
					})]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: "ps-note",
					children: "只有新会话会采用保存后的版本；已经开始或已有回合的会话保持原组合。当前已有会话的预设选择不会自动改变。"
				})
			] }) : null
		]
	});
}
const inject = ["slots"];
/** Register the settings section and its scoped styles. */
function apply(ctx) {
	ctx.effect(() => {
		const style = document.createElement("style");
		style.dataset.plugin = "dsh-preset-studio";
		style.textContent = STYLE;
		document.head.appendChild(style);
		return () => {
			style.remove();
		};
	}, "preset-studio: styles");
	ctx.effect(() => ctx.slots.inject("settings.section", () => ctx.slots.register({
		name: "settings.section",
		id: "agent-presets-manual",
		order: 21,
		label: "手动创建预设"
	}, PresetStudioSection)), "preset-studio: settings section");
}
//#endregion
exports.apply = apply;
exports.inject = inject;


return module.exports;
} });
