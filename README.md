# dsh-preset-console

面向 DeepSeek Harness 的手动预设控制台：在「设置 → 手动创建预设」里从所有预设合并出的**全量工具目录**中选择工具/插件，直接改系统提示词、调整插件行参数、按工具名逐个屏蔽模型工具、屏蔽技能，并保存成自己的预设。预设目录之外，宿主层 link 插件、`forget`（旧版为 `compress`）等常驻工具以及宿主固定身份句也会在页面中列出。

> 名称说明：本插件原名 `dsh-preset-studio`。为避免与插件市场已有项目重名，首次发布改用 `dsh-preset-console`，API 与用户数据目录同步改名。旧版数据目录 `<DSH_HOME>/preset-studio` 不再读取；需要保留旧数据时，请复制到 `<DSH_HOME>/preset-console`。
>
> 已验证环境：DSH 0.3.0-rc.5（Windows x64）。设置页导航中，它紧跟在「Agent 预设」之后。
>
> 代码仓库：[GitHub](https://github.com/LDyty/dsh-preset-console) · [GitCode](https://gitcode.com/LDxtx/dsh-preset-console)

## 功能

- **全量工具/插件目录**：合并所有已注册预设（标准、PTC、对话、最小、创造及自定义预设）的插件行。当前预设没有的条目也会显示为**未勾选**；勾选一个缺失条目会把它加入当前预设，缺失分组会连同组内服务一起加入。旧预设中已全部由标准预设提供的分组会展开到已有条目，不再在目录末尾重复显示为空组。目录上显示当前预设已包含的数量。目录中的每个插件行/分组下方都有中文说明，说明它是工具、上下文注入还是后台服务，以及主要作用；未收录的新插件会保留模块名和配置，不显示猜测性说明。
- **互斥变体处理**：标准终端与持久终端注册同名 `bash`/`pwsh`；原生工具根与 PTC 工具根互斥。勾选其中一项会自动停用另一项，并在工具面板提示。带 `!!js` 平台/宿主条件的行由宿主环境决定是否启用，复选框固定不可直接开关；需要改条件时使用 JSON 源码编辑，避免误清除 `disabled` 条件。
- **服务依赖检查**：已知的服务依赖（`pty` → 终端/持久终端、`workflow-ptc` → `tool-workflow`、`compaction-basic` → `command-compact`）在保存前检查。提供者已在预设中停用、依赖者仍启用且宿主没有提供该服务时，保存会被拒绝并提示具体行，避免保存后才发现预设加载失败。
- **全量基础模板**：新建预设时默认模板是「全量基础」。它由所有预设的兼容工具合并而成：含标准工具、子代理/工作流、目标、文档、Cordis 自省、最新消息提醒等；不包含互斥的原生/PTC 工具根和持久终端变体。检测到 `dsh-context-forgetting`（原 `dsh-context-decay`）时，官方自动压缩组不加入，保持上下文遗忘插件为唯一自动压缩者。全量基础会把各预设中字面 `disabled: true` 的兼容行改为启用（例如 `tool-plugin-market`），带 `!!js` 条件的行则保留条件。
- **插件行配置**：每个已包含的插件行都有「编辑行配置」，宿主会读取插件导出的 `Config` schema，按布尔、数字、字符串、枚举字段生成控件；嵌套对象展开为点路径，数组和复杂对象仍可在 JSON 源码里编辑。例如 `dsh-tool-jobs` 的 `allowWait`、`waitTimeoutMs`、`completionDelivery` 都可以直接改，而不必手写 JSON。
- **逐工具明细与屏蔽**：读取当前模板/已保存预设作用域内模型可见的工具，显示工具名、中文名称、中文用途、来源（宿主/预设）、参数摘要和完整 JSON Schema；原始英文工具说明可展开查看。全量基础是尚未保存的虚拟模板，没有独立作用域，保存前不显示工具表；保存后会读取实际预设作用域，避免用标准模板的工具表误导判断。取消勾选会把工具名写入预设的 `toolFilter.deny`；保存时自动追加一条 `preset-console-tool-filter` 行，在 Agent 创建时通过 `tools.restrict({ deny })` 从模型工具表里隐藏这些工具。也可以手动输入列表之外的工具名；`run_code` 是 PTC 程序入口，不能屏蔽。用户预设中的宿主 CUA 工具 `cua_run_code` 同样可以勾选关闭：宿主 CUA 会跳过该预设的注册，`computer-use` 技能自动隐藏，旧宿主上则至少由执行前 guard 拒绝调用。
- **宿主常驻面板**：显示 profile 通过 `link:`/npm 安装的宿主插件（如 `dsh-call-session`、`dsh-context-forgetting`、`dsh-file-claim`、`dsh-persona-switcher`、`dsh-save-money`、`dsh-context`），以及宿主工具（`forget`、旧版 `compress`、`claim_*`、`pending_*`、`board_*`、`session_*` 等）和运行时工具（如 CUA 的 `cua_run_code`）。宿主插件本身不能按预设卸载；宿主/运行时工具列表的复选框可以直接取消勾选，把工具名加入当前预设的 `toolFilter.deny`（等同于在「逐个工具」里屏蔽），只影响当前预设的新会话。`cua_run_code` 的屏蔽会同时关闭电脑操作工具和 `computer-use` 技能。
- **宿主级系统提示**：显示宿主 system-prompt 的实际段落，包括固定身份句 `You are an AI agent powered by DeepSeek Harness.`（`harness:identity`）；它不属于预设 persona 行，页面里只读显示。
- **系统提示词**：直接编辑预设 persona 前缀，支持 `{{model}}` 占位符。若模板缺少 persona 行，填写内容后会自动添加。其他系统提示段落通过宿主级只读面板查看。
- **技能屏蔽**：列出当前模板作用域内可调用的技能，可逐个允许/屏蔽，也可手动输入技能名。技能名写入所有 `tool-skill` 行的 `excludedSkills`。关闭 `cua_run_code` 时 `computer-use` 会随 CUA 工具一起自动隐藏，页面显示“随 CUA 关闭”。
- **JSON 源码编辑**：显示并编辑完整的 `plugins` 行列表，支持保留 `{"__jsExpr": "..."}` 条件表达式；可做比可视化控件更深层的修改。逐工具屏蔽列表独立保存在预设的 `toolFilter` 中，不在这个 JSON 里；保存时自动生成筛选行。
- **编辑与删除**：保存后自动出现在原「Agent 预设」页；已保存的自定义预设可再次打开修改。当前新会话默认预设不能删除，需要先在「Agent 预设」页切换默认。
- **迁移说明**：设置页「我的预设」底部可展开「迁移说明」，显示当前 `presets.json` 的实际路径，以及把预设复制到另一个 HOME 的步骤。

## 安装

1. 确保插件目录、DSH home 和应用源码是同级的（当前测试 profile 使用 `link:../../../dsh-preset-console`）。
2. 在 profile 的 `package.json` 中把包加入 bundles 和 dependencies：

   ```json
   {
     "dsh": {
       "profile": {
         "bundles": ["@deepseek-ai/dsh-base", "@deepseek-ai/dsh-web-app", "dsh-preset-console"]
       }
     },
     "dependencies": {
       "dsh-preset-console": "link:../../../dsh-preset-console"
     }
   }
   ```

3. 在 profile 目录安装并重启：

   ```powershell
   pnpm install
   ```

   该包自带 `cordis.patch.yml`，会把宿主条目 `preset-console` 插入 profile。不要只复制 `lib/client.js` 而不装宿主端；两条面都需要。

4. 打开「设置 → 手动创建预设」。它位于「Agent 预设」下方。

运行时不需要在插件目录执行 `npm install`：`lib/index.js` 已经内联 YAML 解析器，`lib/client.js` 只向 shell 模块表请求 React。

## 数据与行为

- 用户预设存放在 `<DSH_HOME>/preset-console/presets.json`，设置页会显示当前文件路径，并附迁移说明；文件随 HOME 一起保存和迁移，不写入应用源码或 Git。建议将它与 HOME 一起备份。每条预设包含显示信息、`base`、`plugins` 和独立的 `toolFilter: { deny: [] }`。
- 保存时，宿主会通过 `agentPresets.register()` 注册新版本。**新会话**会使用新版本；已经存在、尤其已经记录 `agentPreset` 的会话继续使用原组合。修改不会回写旧会话的系统提示或工具表。需要把当前定义同步到运行中且空闲的 Agent 时，可调用 `POST /api/preset-console/apply-live`；请求体可选传 `presetIds`（默认本插件管理的全部预设）和 `sessionIds`（默认所有匹配的运行中 Agent）。接口会通过宿主 `agentPresets.recompose()` 重新装配；有匹配 Agent 正在运行时返回 409 且不改动。下次模型请求会把变化的系统提示段落作为历史内系统更新追加；冷会话下次恢复时自动读取当前定义，并会出现在响应的 `notLive` 中。
- 逐工具屏蔽在注册时变成一条保留行 `preset-console-tool-filter`（模块 `dsh-preset-console/tool-filter`），它不显示在目录里，也不会写进用户看到的 `plugins` JSON；插件行配置修改则直接改对应 `config`。
- 工具明细接口读取的是**预设作用域**下的工具表，因此能反映插件行配置（例如 `dsh-tool-jobs` 的 `allowWait: false` 会让 `job_output` 的参数表少掉 `wait`/`timeout_ms`）。逐工具屏蔽作用在 Agent 作用域，所以工具仍会出现在预设作用域列表里，只是保存后对之后创建的 Agent 隐藏。
- 创建时是**快照复制**，不是动态继承：改模板预设不会改变已创建的副本。要跟随模板变化，请新建一个副本。
- 如果数据文件是无效 JSON 或有非法条目，页面会显示错误并禁止写入；请先修复/备份该文件。
- 技能清单读取当前预设作用域可见的技能，因此可能缺少仅在某工作目录出现的项目技能；可以手动输入技能名，或通过 JSON 源码管理 `excludedSkills`。
- 「全量基础」是创建时生成的快照，不是动态继承；保存后与其他预设互不影响。它会根据当前 profile 是否提供 `modelMessageDecoration`（`dsh-context-forgetting`，旧名 `dsh-context-decay`）决定是否省略官方自动压缩组。
- 宿主工具清单来自宿主工具注册表；部分工具（例如 `team_task_*`）可能只在特定模式出现，CUA 的 `cua_run_code` 是按 Agent 创建时注册的运行时工具，页面会单列。宿主/运行时工具列表和「逐个工具」都可以按预设屏蔽；屏蔽后，插件的宿主端通过 `agentToolPolicy` 服务告诉支持该接口的宿主 CUA 提供者跳过注册；不支持该接口的旧宿主仍会用执行前 guard 拒绝调用。

## 迁移到另一个 HOME

设置页「我的预设」底部有可展开的「迁移说明」，会显示当前数据文件的实际路径和简版步骤。完整流程：

1. 在目标 HOME 的 profile 中安装 `dsh-preset-console`，并安装预设用到的其他插件；profile 的 `bundles`/`dependencies` 可参考源 HOME。
2. 关闭目标 HOME 对应的 DSH 实例。把 `<源 HOME>/preset-console/presets.json` 复制到 `<目标 HOME>/preset-console/presets.json`；目标目录不存在时新建。
3. 目标 HOME 已经有预设时，先备份原文件，再合并两个文件的 `presets` 数组；同一个 ID 只能保留一条，重复 ID 会被加载器跳过并使数据文件进入错误状态。ID 只能使用小写字母、数字、点、下划线和连字符。
4. 重新启动目标 DSH，打开「设置 → 手动创建预设」；导入的预设会出现在「我的预设」。到「Agent 预设」页选择它或设为默认。改动对新会话生效，已开始的会话保持原样。

说明：

- 预设文件只保存预设数据（`name`、`description`、`order`、`base`、`plugins`、`toolFilter`），不包含 API Key、插件源码或角色技能文件。目标 HOME 缺少预设引用的插件时，相关插件行不会生效，预设可能显示加载失败。
- `base` 只是创建来源的记录，实际组成由 `plugins` 与 `toolFilter` 决定。
- 整套复制 HOME 时，`preset-console/presets.json` 会一起带过去；只需确认目标 profile 仍安装本插件。
- 只迁移预设时，复制这一个文件即可，不需要复制 `node_modules` 或整个 HOME。

## 安全注意

- 宿主 API 只注册在 Connection 的 owner 专用 Fetch 路由（`/api/preset-console/*`）上，页面不会接受远端登录用户的直接访问。
- JSON 源码中的 `{"__jsExpr": "..."}` 会在宿主挂载预设时被 Loader 执行。它等同本机配置的信任级别，只粘贴你信任的内容。
- 预设不包含 API Key；凭据仍在 DSH 自己的凭据存储里。不要把带有凭据的 HOME 不加处理地分享出去。

## 开发

```powershell
npm install          # 需要 yaml（仅用于构建/测试）
npm run build        # lib/index.js + lib/client.js + lib/tool-filter.js
npm test
npm run check
```

构建会从 `DSH_HARNESS_ROOT`、同级 `deepseek-harness`、`deepseek-harness-test1` 或 `dsh-workspace/deepseek-harness` 自动查找带 `tsdown` 的 DSH checkout，用它内置的 Rolldown 打包。

## 已知限制

- 可视化页覆盖名称/说明/排序、persona 前缀、插件行启用状态、插件行 `Config` 的常用标量字段、`tool-skill` 的 `excludedSkills` 以及逐工具屏蔽。权限、模型、命令参数、数组/复杂配置和其他系统提示段落仍需要在 JSON 源码或 profile 层调整。
- 插件行开关作用于整行；逐工具屏蔽只是从模型工具表中隐藏工具，不会卸载插件，也不会删除插件独立注册的系统提示段落（例如 `dsh-tool-jobs` 的后台任务指引）。要彻底移除插件行为，仍需停用对应插件行。
- 逐工具屏蔽在 Agent 创建时应用，并由 `tools.restrict` 写入 Agent 作用域。`cua_run_code` 等 Agent 创建时注册的运行时工具在 Agent 自身作用域内注册，不受 `restrict` 影响；本插件改为提供 `agentToolPolicy` 服务，宿主 CUA 在注册工具前查询它，屏蔽时完全不注册 `cua_run_code`/`cua` 及其 CUA 系统提示段，同时在注册定义里加入 `computer-use` 技能排除。旧宿主即使不识别该服务，也仍会安装执行前 guard，调用 CUA 会被拒绝，但工具可能仍出现在模型工具表里。PTC 工具根下模型直接看到的是 `run_code`，其余工具可用手动工具名屏蔽，但它们不会出现在工具明细列表里。
- 工具明细是当前**已保存**预设或模板的快照；在页面上改了插件行或行配置但尚未保存时，明细可能还是旧的，保存后点「刷新工具明细」即可。全量基础是虚拟模板，保存前不读取工具表；保存后才读取实际预设作用域。宿主工具按预设屏蔽只隐藏模型工具，不卸载宿主插件。
- 带 `!!js` 条件的插件行在可视化页只读，不能直接改启用状态；需要强制覆盖条件时编辑 JSON 源码。服务依赖检查只覆盖已知的内置依赖组合；未知第三方插件之间的依赖或同名工具冲突仍需自行确认。
- 逐工具屏蔽绑定到 Agent 创建时的预设 revision。正常切换预设时，旧 revision 的限制会随插件卸载释放，或由 `agent-preset/selected` 事件移除；极少数旧 revision 仍被其他会话保留时，同一预设 ID 的新旧 revision 可能短时同时叠加屏蔽列表。遇到异常时新建会话即可获得当前版本的准确限制。
- 互斥变体会自动处理或从「全量基础」中排除：原生/PTC 工具根不能共存，标准终端与持久终端会注册同名工具；官方自动压缩组在检测到上下文遗忘插件（`dsh-context-forgetting`）时不会加入全量基础模板，但其条目仍在全量目录中，可手动勾选。
- 默认预设的切换仍由原「Agent 预设」页负责；删除当前默认预设会被拒绝。
- 当前没有为同一个预设 ID 保留历史版本的 UI；注册表会为已经开始的会话保留旧 revision，但不会把旧版本列出来供回滚。

## 许可

MITNC-1.0（MIT + NO CLAUDE License，SPDX：`LicenseRef-MITNC-1.0`），见 [LICENSE](LICENSE)。该许可证在 MIT 的基础上排除 Anthropic / Claude 相关方使用。
