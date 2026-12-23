# dsh-preset-console

面向 DeepSeek Harness 的手动预设控制台：在「设置 → 手动创建预设」里从所有预设合并出的**全量工具目录**中选择工具/插件，直接改系统提示词、屏蔽技能，并保存成自己的预设。预设目录之外，宿主层 link 插件、`forget`（旧版为 `compress`）等常驻工具以及宿主固定身份句也会在页面中列出。

> 名称说明：本插件原名 `dsh-preset-studio`。为避免与插件市场已有项目重名，首次发布改用 `dsh-preset-console`，API 与用户数据目录同步改名。旧版数据目录 `<DSH_HOME>/preset-studio` 不再读取；需要保留旧数据时，请复制到 `<DSH_HOME>/preset-console`。
>
> 已验证环境：DSH 0.3.0-rc.5（Windows x64）。设置页导航中，它紧跟在「Agent 预设」之后。
>
> 代码仓库：[GitHub](https://github.com/LDyty/dsh-preset-console) · [GitCode](https://gitcode.com/LDxtx/dsh-preset-console)

## 功能

- **全量工具/插件目录**：合并所有已注册预设（标准、PTC、对话、最小、创造及自定义预设）的插件行。当前预设没有的条目也会显示为**未勾选**；勾选一个缺失条目会把它加入当前预设，缺失分组会连同组内服务一起加入。目录上显示当前预设已包含的数量。
- **互斥变体处理**：标准终端与持久终端注册同名 `bash`/`pwsh`；原生工具根与 PTC 工具根互斥。勾选其中一项会自动停用另一项，并在工具面板提示。
- **全量基础模板**：新建预设时默认模板是「全量基础」。它由所有预设的兼容工具合并而成：含标准工具、子代理/工作流、目标、文档、Cordis 自省、最新消息提醒等；不包含互斥的原生/PTC 工具根和持久终端变体。检测到 `dsh-context-forgetting`（原 `dsh-context-decay`）时，官方自动压缩组不加入，保持上下文遗忘插件为唯一自动压缩者。
- **宿主常驻面板**：显示 profile 通过 `link:`/npm 安装的宿主插件（如 `dsh-call-session`、`dsh-context-forgetting`、`dsh-file-claim`、`dsh-persona-switcher`、`dsh-save-money`、`dsh-context`），以及宿主工具（`forget`、旧版 `compress`、`claim_*`、`pending_*`、`board_*`、`session_*` 等）和运行时工具（如 CUA 的 `cua_run_code`）。这些不属于单个预设，所有预设共享。
- **宿主级系统提示**：显示宿主 system-prompt 的实际段落，包括固定身份句 `You are an AI agent powered by DeepSeek Harness.`（`harness:identity`）；它不属于预设 persona 行，页面里只读显示。
- **系统提示词**：直接编辑预设 persona 前缀，支持 `{{model}}` 占位符。若模板缺少 persona 行，填写内容后会自动添加。其他系统提示段落通过宿主级只读面板查看。
- **技能屏蔽**：列出当前模板作用域内可调用的技能，可逐个允许/屏蔽，也可手动输入技能名。技能名写入所有 `tool-skill` 行的 `excludedSkills`。
- **JSON 源码编辑**：显示并编辑完整的 `plugins` 行列表，支持保留 `{"__jsExpr": "..."}` 条件表达式；可做比可视化控件更深层的修改。
- **编辑与删除**：保存后自动出现在原「Agent 预设」页；已保存的自定义预设可再次打开修改。当前新会话默认预设不能删除，需要先在「Agent 预设」页切换默认。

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

- 用户预设存放在 `<DSH_HOME>/preset-console/presets.json`，随 HOME 一起保存和迁移；不写入应用源码或 Git。建议将它与 HOME 一起备份。
- 保存时，宿主会通过 `agentPresets.register()` 注册新版本。**新会话**会使用新版本；已经存在、尤其已经记录 `agentPreset` 的会话继续使用原组合。修改不会回写旧会话的系统提示。
- 创建时是**快照复制**，不是动态继承：改模板预设不会改变已创建的副本。要跟随模板变化，请新建一个副本。
- 如果数据文件是无效 JSON 或有非法条目，页面会显示错误并禁止写入；请先修复/备份该文件。
- 技能清单读取当前预设作用域可见的技能，因此可能缺少仅在某工作目录出现的项目技能；可以手动输入技能名，或通过 JSON 源码管理 `excludedSkills`。
- 「全量基础」是创建时生成的快照，不是动态继承；保存后与其他预设互不影响。它会根据当前 profile 是否提供 `modelMessageDecoration`（`dsh-context-forgetting`，旧名 `dsh-context-decay`）决定是否省略官方自动压缩组。
- 宿主工具清单来自宿主工具注册表；部分工具（例如 `team_task_*`）可能只在特定模式出现，CUA 的 `cua_run_code` 是按 Agent 创建时注册的运行时工具，页面会单列。它们都不能在单个预设里关闭。

## 安全注意

- 宿主 API 只注册在 Connection 的 owner 专用 Fetch 路由（`/api/preset-console/*`）上，页面不会接受远端登录用户的直接访问。
- JSON 源码中的 `{"__jsExpr": "..."}` 会在宿主挂载预设时被 Loader 执行。它等同本机配置的信任级别，只粘贴你信任的内容。
- 预设不包含 API Key；凭据仍在 DSH 自己的凭据存储里。不要把带有凭据的 HOME 不加处理地分享出去。

## 开发

```powershell
npm install          # 需要 yaml（仅用于构建/测试）
npm run build        # lib/index.js + lib/client.js
npm test
npm run check
```

构建会从 `DSH_HARNESS_ROOT`、同级 `deepseek-harness`、`deepseek-harness-test1` 或 `dsh-workspace/deepseek-harness` 自动查找带 `tsdown` 的 DSH checkout，用它内置的 Rolldown 打包。

## 已知限制

- 可视化页只覆盖常用项：名称/说明/排序、persona 前缀、插件行启用状态、`tool-skill` 的 `excludedSkills`。权限、模型、命令参数和其他系统提示段落需要在 JSON 源码或 profile 层调整。
- 一个插件行可能注册多个模型工具；当前开关作用于整行。需要更细粒度时，请用 JSON 源码或独立插件实现。
- 宿主层工具、宿主 link 插件和宿主级系统提示是全局的，页面只读显示；不能在单个预设里勾选或关闭。要关闭它们，需要在 profile 层禁用对应插件。
- 互斥变体会自动处理或从「全量基础」中排除：原生/PTC 工具根不能共存，标准终端与持久终端会注册同名工具；官方自动压缩组在检测到上下文遗忘插件（`dsh-context-forgetting`）时不会加入全量基础模板，但其条目仍在全量目录中，可手动勾选。
- 默认预设的切换仍由原「Agent 预设」页负责；删除当前默认预设会被拒绝。
- 当前没有为同一个预设 ID 保留历史版本的 UI；注册表会为已经开始的会话保留旧 revision，但不会把旧版本列出来供回滚。
