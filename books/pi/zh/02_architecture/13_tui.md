# 第 13 章：`pi-tui` 终端界面实现

`@earendil-works/pi-tui` 是一个独立的终端 UI 库。它不知道模型、Session 或 Tool Call，只接收 Component 输出的字符串行，并负责输入、焦点、Overlay 和高效重绘。

## 最小可运行示例

```typescript
// tui-demo.ts
import {
  Key,
  matchesKey,
  ProcessTerminal,
  Text,
  TUI,
} from "@earendil-works/pi-tui";

const terminal = new ProcessTerminal();
const tui = new TUI(terminal);
tui.addChild(new Text("Pi TUI demo\n按 Esc 或 Ctrl+C 退出"));

const removeInput = tui.addInputListener((data) => {
  if (matchesKey(data, Key.escape) || matchesKey(data, Key.ctrl("c"))) {
    removeInput();
    tui.stop();
    return { consume: true };
  }
});

tui.start();
```

```bash
npm install @earendil-works/pi-tui
npx tsx tui-demo.ts
```

Raw Mode 下 Ctrl+C 不会自动产生普通 SIGINT，因此应用需要像示例一样处理退出键并调用 `tui.stop()` 恢复终端状态。

## Component 模型

在 `0.82.1` 源码类型中，Component 的关键接口是：

```typescript
interface Component {
  render(width: number): string[];
  handleInput?(data: string): void;
  invalidate(): void;
}
```

`render()` 返回一行一个字符串；每一行的可见宽度都不能超过 `width`，否则 TUI 会报错。ANSI 转义码不计入可见宽度，可用 `visibleWidth()`、`truncateToWidth()` 和 `wrapTextWithAnsi()` 安全处理。

**官方事实**：TUI 会在每一渲染行末追加 SGR 与 OSC 8 Reset，样式不会自动跨行延续。自定义多行组件必须逐行恢复样式。

## 内置组件

| 组件 | 用途 |
| --- | --- |
| `Container`、`Box`、`Spacer` | 布局、内边距、背景与间距 |
| `Text`、`TruncatedText` | 自动换行文本与单行截断 |
| `Input`、`Editor` | 单行/多行编辑、提交、粘贴与补全 |
| `Markdown` | 标题、列表、代码块、链接和可选语法高亮 |
| `Loader`、`CancellableLoader` | 动画状态与 AbortSignal |
| `SelectList`、`SettingsList` | 选择器与设置面板 |
| `Image` | Kitty/iTerm2 图片协议，失败时文本降级 |

`Editor` 还支持 Slash Command、路径补全、大段粘贴占位、滚动与假光标。`CombinedAutocompleteProvider` 可以同时提供命令与文件建议。

## 差分渲染为什么不闪烁

Pi TUI 使用三种策略：

1. 首次渲染直接输出全部行，不清空 Scrollback；
2. 终端宽度变化或视口上方内容变化时全量重绘；
3. 普通更新定位到第一处变化，清除其后区域，只重画变化部分。

更新被包裹在 CSI 2026 同步输出序列中，让支持该能力的终端原子显示一帧。`requestRender()` 还会合并高频请求，源码以约 16ms 为最小渲染间隔。

这与 Web 前端 Virtual DOM 类似，但比较单位是终端行，并且必须处理光标位置、Scrollback、ANSI 状态和终端尺寸。

组件可以缓存上次宽度与渲染结果，但状态变化时必须清空缓存；主题切换或父级失效会调用 `invalidate()`。对于流式回复，不要每个 Token 创建一棵全新组件树：更新已有文本组件、使其缓存失效并请求下一帧，能减少重绘和焦点抖动。

终端宽度按“显示列”计算，而不是 JavaScript 字符串长度。中文全角字符、Emoji、组合字符和 ANSI 序列都可能让 `text.length` 与实际列宽不同，所以布局代码应始终使用库提供的宽度函数。

## 焦点、Overlay 与 IME

只有获得焦点的组件接收键盘输入。`showOverlay()` 可以在基础内容上显示对话框，支持宽高、Anchor、绝对/百分比定位、Margin、响应式可见性和非捕获模式；返回的 Handle 可隐藏、恢复和调整焦点。

需要中文、日文或韩文输入法定位的组件应实现 `Focusable`，在假光标前输出 `CURSOR_MARKER`。TUI 会定位硬件光标，内置 `Input` 与 `Editor` 已实现这一机制。容器若包裹输入组件，需要把 `focused` 状态继续传给子组件。

## 键盘与终端适配

`matchesKey()`/`Key` 同时处理普通转义序列和 Kitty 键盘协议。`ProcessTerminal` 负责真实 stdin/stdout；`VirtualTerminal` 用于测试，但它不是公共根入口中导出的常规运行实现。

图片支持 Kitty（Kitty、Ghostty、WezTerm 等）与 iTerm2 协议，并从 PNG/JPEG/GIF/WebP Header 解析尺寸。不支持时必须接受文本占位降级，不能把终端图片当成所有环境都可用。

**本文建议**：自定义组件的测试至少覆盖窄终端、CJK 宽字符、ANSI 截断、窗口 Resize 和 Overlay 焦点恢复。

**社区经验**：终端 UI 的多数“随机闪烁”来自某行超过宽度、组件缓存未在状态变化时失效，或直接 `console.log` 绕过 TUI。运行期间应统一通过组件状态与 `requestRender()` 更新。

## 在 Coding Agent 中的位置

Interactive Mode 将 AgentSession 事件翻译为 Markdown、工具结果、状态栏和 Editor 组件。Print、JSON、RPC、SDK 并不依赖用户看到 TUI，所以 Extension 的交互 UI 在非交互模式下必须有降级策略。

## 本章检查清单

- [ ] 自定义 Component 的每一行都不超过 `width`。
- [ ] Raw Mode 下自行处理退出并调用 `stop()`。
- [ ] CJK 输入组件正确传播 `Focusable` 状态。
- [ ] 不用 `console.log` 绕过正在运行的 TUI。
- [ ] 图片与复杂快捷键都有终端不支持时的降级。

## 延伸阅读

- [`pi-tui` README](https://github.com/earendil-works/pi/blob/main/packages/tui/README.md)
- [TUI 源码](https://github.com/earendil-works/pi/blob/main/packages/tui/src/tui.ts)
- [Coding Agent TUI 文档](https://pi.dev/docs/latest/tui)
- [终端设置](https://pi.dev/docs/latest/terminal-setup)
