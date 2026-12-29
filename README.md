# claude-zhuoyou-1229-1
桌游复刻 1（真实好评桌游复刻）

## 截码对决

手机竖屏的两队猜词传讯游戏：每队守四个密词，写线索、猜密码、截情报。可以一个人对战 AI，也可以开房间多人一起玩，支持 4、6、8 人场。

做其他桌游时可以参考：[桌游打磨经验总结](docs/桌游打磨经验总结.md)

## 部署到 Render

1. 打开 https://dashboard.render.com/blueprints ，点 New Blueprint Instance，选这个仓库（会读取 `render.yaml`）。
2. 按提示填变量：
   - `ANTHROPIC_API_KEY`：Claude 的密钥，必填
   - `DASHSCOPE_API_KEY`：阿里云百炼的密钥，不用就留空
   - `ACCESS_CODE`：访问码，建议填。不填的话，拿到网址的人都能用你的额度
3. 部署完打开 Render 给的网址。单人局直接开始；多人局建房后把邀请链接发给朋友。

密钥只放在 Render，网页和仓库里都没有。免费方案闲置一段时间会休眠，休眠或重新部署后，没打完的对局会丢失。

### 其他变量

| 变量 | 默认 | 作用 |
| --- | --- | --- |
| `AI_DAILY_CALLS` | 1500 | 全站每天最多调用 AI 的次数 |
| `CLAUDE_MODELS` | Opus、Sonnet、Haiku | 可选的 Claude 模型，逗号分隔，第一个是默认 |
| `ALIYUN_MODELS` | qwen-plus,qwen-max | 可选的阿里云模型，逗号分隔 |
| `DASHSCOPE_BASE_URL` | 北京地域 | 其他地域的密钥要换成对应地域的地址 |
| `AI_CONCURRENCY` | 10 | 同时进行的 AI 调用数 |

一局大约要调多少次 AI（4 人场、单人对战，用假 AI 数的）：深思前两轮每轮约 18 次，第三轮起每轮约 27 次；快速每轮约 4 次。

AI 出题：前两轮写词本身（一条抓特征，一条低暴露，前后错开）；第三轮起不再描述词，三条线索取自同一套不相干的东西（三国人物、标点、鞋子……），队友拿着四个词比一比才对得上。

半固定策略：25 组词每组备有 4 到 6 串预演过的线索（`src/game.js` 里 `SETS` 的 `m`）。第三轮起先取 3 串没用过的，再让 AI 现编 2 套，由 1 位模拟队友和 2 位模拟对手试猜，成绩接近时用预演过的；同一串一局只用一次。快速模式直接用预演串。两队的词都从这 25 组里抽。

## 本地开发

```bash
npm ci
npm run dev    # 假 AI，不联网、不花钱
npm test       # 规则测试 + 联机测试
```

## 代码结构

- `src/`：页面。样式和骨架 `top.html`，规则与 AI `game.js`，房间操作 `room.js`，界面 `render.js`，连服务器 `ws.js`，artifact 房间 `net.js`，启动 `boot.js`。
- `index.html`：由 `python3 src/build.py` 从 `src/` 生成，不要直接改。
- `server/`：Node 服务器。规则和页面用同一份代码；每个人只收到自己该看的内容。
- `test/`：测试。`sim/`：早期 AI 对打的脚本和结果。

同一个页面也能作为 Claude artifact 打开，那时 AI 和房间用的是 Claude 自带的能力，不需要服务器和密钥。

手机上开局或进房间时自动全屏（安卓浏览器、安卓微信），菜单里可以关；iPhone 不支持网页全屏，按钮不显示，可以用“添加到主屏幕”打开。
