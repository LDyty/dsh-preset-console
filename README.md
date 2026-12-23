# dsh-preset-studio

面向 DeepSeek Harness 的手动预设工作室：在「设置 → 手动创建预设」里以现有 Agent 预设为模板，直接改系统提示词、开关工具/插件、屏蔽技能，并保存成自己的预设。

> 已验证环境：DSH 0.3.0-rc.5（Windows x64）。设置页导航中，它紧跟在「Agent 预设」之后。

## 功能

- **以任意预设为模板**：内置预设（标准、对话、PTC、最小、创造等）和由本插件创建的自定义预设都可以作为模板。创建时复制完整插件行，之后与新预设互不影响。
- **系统提示词**：直接编辑 persona 前缀，支持 `{{model}}` 占位符。若模板缺少 persona 行，填写内容后会自动添加。
- **工具与插件开关**：按插件行显示完整组合树，支持整组开关、子项开关，以及带平台条件的行（例如 Bash/PowerShell）。打开「查看配置」可以看该行的原始配置。
- **技能屏蔽**：列出当前模板作用域内可调用的技能，可逐个允许/屏蔽，也可手动输入技能名。技能名写入所有 `tool-skill` 行的 `excludedSkills`。
- **JSON 源码编辑**：显示并编辑完整的 `plugins` 行列表，支持保留 `{"__jsExpr": "..."}` 条件表达式；可做比可视化控件更深层的修改。
- **编辑与删除**：保存后自动出现在原「Agent 预设」页；已保存的自定义预设可再次打开修改。当前新会话默认预设不能删除，需要先在「Agent 预设」页切换默认。

## 安装

1. 确保插件目录、DSH home 和应用源码是同级的（当前测试 profile 使用 `link:../../../dsh-preset-studio`）。
2. 在 profile 的 `package.json` 中把包加入 bundles 和 dependencies：

   ```json
   {
     "dsh": {
       "profile": {
         "bundles": ["@deepseek-ai/dsh-base", "@deepseek-ai/dsh-web-app", "dsh-preset-studio"]
       }
     },
     "dependencies": {
       "dsh-preset-studio": "link:../../../dsh-preset-studio"
     }
   }
   ```

3. 在 profile 目录安装并重启：

   ```powershell
   pnpm install
   ```

   该包自带 `cordis.patch.yml`，会把宿主条目 `preset-studio` 插入 profile。不要只复制 `lib/client.js` 而不装宿主端；两条面都需要。

4. 打开「设置 → 手动创建预设」。它位于「Agent 预设」下方。

运行时不需要在插件目录执行 `npm install`：`lib/index.js` 已经内联 YAML 解析器，`lib/client.js` 只向 shell 模块表请求 React。

## 数据与行为

- 用户预设存放在 `<DSH_HOME>/preset-studio/presets.json`，随 HOME 一起保存和迁移；不写入应用源码或 Git。建议将它与 HOME 一起备份。
- 保存时，宿主会通过 `agentPresets.register()` 注册新版本。**新会话**会使用新版本；已经存在、尤其已经记录 `agentPreset` 的会话继续使用原组合。修改不会回写旧会话的系统提示。
- 创建时是**快照复制**，不是动态继承：改模板预设不会改变已创建的副本。要跟随模板变化，请新建一个副本。
- 如果数据文件是无效 JSON 或有非法条目，页面会显示错误并禁止写入；请先修复/备份该文件。
- 技能清单读取当前预设作用域可见的技能，因此可能缺少仅在某工作目录出现的项目技能；可以手动输入技能名，或通过 JSON 源码管理 `excludedSkills`。

## 安全注意

- 宿主 API 只注册在 Connection 的 owner 专用 Fetch 路由（`/api/preset-studio/*`）上，页面不会接受远端登录用户的直接访问。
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
- 默认预设的切换仍由原「Agent 预设」页负责；删除当前默认预设会被拒绝。
- 当前没有为同一个预设 ID 保留历史版本的 UI；注册表会为已经开始的会话保留旧 revision，但不会把旧版本列出来供回滚。
