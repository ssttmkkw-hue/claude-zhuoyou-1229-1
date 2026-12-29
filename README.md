# claude-zhuoyou-1229-1
桌游复刻 1（真实好评桌游复刻）

## 截码对决

手机竖屏的两队猜词传讯游戏：每队守四个密词，写线索、猜密码、截情报。可以一个人对战 AI，也可以开房间多人一起玩，支持 4、6、8 人场。

- `index.html`：完整的单文件页面，直接打开即可。
- `src/`：页面的各个部分（样式和骨架 `top.html`，规则与 AI `game.js`，多人房间 `net.js`，界面 `render.js`，启动 `boot.js`）。
- 改完 `src/` 后运行 `python3 src/build.py` 重新生成 `index.html`。

### 运行环境

AI 队友和对手、多人房间都依赖 Claude 的 artifact 运行环境（`window.claude`）。页面需要作为 Claude artifact 打开才能开局；在普通网页里打开只能看到主页，开局按钮不可用。
