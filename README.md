# 条约与钢铁 Treaty & Steel

一个可以直接在浏览器里运行的原创回合制战略桌游。玩家控制一个势力，其他势力由本地 AI 自动下令，玩法参考经典外交/地图战略桌游的同时下令、支援和补给点争夺。

## 本地运行

直接双击打开 `index.html` 即可游玩。也可以在仓库目录启动任意静态服务器：

```bash
python -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 上传到 GitHub Pages

1. 把本项目提交并推送到 GitHub 仓库。
2. 进入仓库的 `Settings`。
3. 打开 `Pages`。
4. 在 `Build and deployment` 中选择 `Deploy from a branch`。
5. Branch 选择 `main` 或 `master`，目录选择 `/root`。
6. 保存后等待 GitHub 生成页面链接。

## 玩法概要

- 每回合为你的单位选择驻守、移动、支援驻守或支援进攻。
- AI 会为其他势力自动下令。
- 所有命令同时结算。
- 秋季结束时，占据补给点的势力会获得该补给点。
- 冬季自动根据补给点数量增援或裁军。
- 率先控制 16 个补给点的势力获胜。

## 文件结构

- `index.html`：页面结构。
- `styles.css`：复古桌游界面和响应式布局。
- `game.js`：地图数据、规则结算、AI 和交互逻辑。
