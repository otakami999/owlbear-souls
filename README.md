# Soulsborne Banner — Owlbear Rodeo 扩展

一款零构建、纯静态的 [Owlbear Rodeo](https://www.owlbear.rodeo/) 扩展，参照 [FromSoft Image Macro Creator](https://rezuaq.be/new-area/image-creator/) 复刻了全部魂系与彩蛋文字样式，可在房间内所有玩家的地图画面上同步弹出透明背景横幅（保留原地图画面且不影响鼠标操作）。

## 核心特性

- **左上角工具条入口**：通过 `manifest.json` 的 `action` 注册在房间左上角扩展工具条，不占用右侧地图工具栏。
- **仅 GM 可触发**：面板自动校验 `OBR.player.getRole()`，普通玩家打开仅显示锁定提示，但房间内所有玩家均通过 `background_url` 静默接收全员广播。
- **保留原地图背景**：调用 `OBR.modal.open` 并开启 `fullScreen`、`hideBackdrop`、`hidePaper` 与 `disablePointerEvents`，全屏透明叠加且点击穿透。
- **完整文字样式库**：
  - **击杀 / 成就**：血源诅咒（含 `PREY SLAUGHTERED`、`已屠杀猎物`、`NIGHTMARE SLAIN`、`已屠杀梦魇`、`YOU HUNTED`）、艾尔登法环、只狼（含毛笔大字）、黑暗之魂 1/2/3、恶魔之魂。
  - **死亡提示**：血源（中/英文）、只狼（`死` / 虚影）、黑魂/法环、恶魔之魂（肉身/灵魂形态）。
  - **区域名称**：血源、法环（主/子区域）、只狼（水墨底）、黑魂（下划线）。
  - **非魂系彩蛋**：GTA V（`MISSION PASSED!` / `WASTED`）、任天堂大乱斗（`GAME!`）、致命公司（`LOOT` / `ENEMY` 扫描框）、Impact 表情包。
- **自由定制与动效控制**：支持自由输入中英文主文字/副标题/只狼装饰大字，实时调节字体、字号、字距、文字色、外发光颜色/半径/强度、黑条透明度，支持手动输入**淡入 / 停留 / 淡出时长（秒）**，并可保存本地常用预设。

## 部署到 GitHub Pages（3 步）

1. 在 GitHub 新建一个公开仓库（例如 `soulsborne-banner-obr`），将压缩包内**全部文件**上传至仓库根目录（或 `docs/` 目录）。
2. 进入仓库的 **Settings → Pages**，在 **Build and deployment** 中选择 **Deploy from a branch**，分支选 `main`、目录选 `/ (root)`，保存后等待 1~2 分钟生成 `https://<你的用户名>.github.io/<仓库名>/`。
3. 打开 Owlbear Rodeo → **Profile → Extensions → Add Custom Extension**，粘贴：
   ```text
   https://<你的用户名>.github.io/<仓库名>/manifest.json
   ```
   > **子路径提示**：如果 Owlbear Rodeo 加载 `manifest.json` 时提示找不到子路径下的图标或页面，只需将 `manifest.json` 中的 `./icon.svg`、`./popover.html`、`./background.html` 改为 `/<你的仓库名>/icon.svg`、`/` 开头的仓库绝对路径即可（`overlay.html` 会自动识别子路径，无需修改）。

## 本地测试

直接用浏览器打开 `popover.html`（或通过 `python3 -m http.server 8080` 启动本地静态服务访问 `http://localhost:8080`），扩展会自动进入**本地测试模式**，可直接预览全屏动画效果。
