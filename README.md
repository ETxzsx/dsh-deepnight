# dsh-deepnight

DSH Desktop 的 DeepNight 深色皮肤插件 —— 深空蓝黑底色、冷色文字、蓝紫高光。

![DeepNight 截图](docs/screenshot.png)

## 特性

- 深空蓝黑底色（`#0b1322` / `#070d18`），冷色文字与蓝紫高光（`#7aa2ff`）
- 覆盖 DSH 主题变量 `--dsw-static-neutral-bluish-*` 与 `--dsw-alias-*`，全局一致生效
- 通过客户端主题服务 `ctx.theme.setTheme('dark')` 进入深色方案（已深色时自动跳过）
- 样式只作用于 `body[data-ds-dark-theme]`，浅色模式保持原样
- 只注入一个 `<style>` 标签，不修改 body 属性、不挂 MutationObserver

## 设计约束（重要）

DSH 的 `data-ds-dark-theme` 属性、主题变量、`theme-color` meta 都由
`@deepseek-ai/dsh-client-ui-layout` 的 ThemePresenter 依据 `ctx.theme` 快照统一写入。
插件若自行强改这些 DOM（本插件 v1.0.0 初版就因此与主题系统互相打架），
渲染进程会在启动阶段卡死，桌面端报
`The Renderer did not report boot health within 120000ms`。

因此本插件：

1. 只调用公开服务 `ctx.theme.setTheme('dark')`；
2. 只追加作用域限定的 CSS；
3. 不观察、不改写宿主接管的 DOM 属性。

## 安装（本地插件）

1. 复制本目录到 `~/.dsh/local-plugins/dsh-deepnight`
2. 在 `~/.dsh/profiles/desktop/package.json` 的 `dependencies` 增加：
   `"dsh-deepnight": "link:C:/Users/<you>/.dsh/local-plugins/dsh-deepnight"`
3. 在同一文件的 `dsh.profile.bundles` 数组末尾加入 `"dsh-deepnight"`
4. 在 profile 目录执行 `pnpm install`（或手工建立 node_modules 链接）
5. 重启 DSH Desktop

## 卸载

从 bundles 与 dependencies 中移除后重启；或直接停用/删除本插件目录。

## 许可

MIT
