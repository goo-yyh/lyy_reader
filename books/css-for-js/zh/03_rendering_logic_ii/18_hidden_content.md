# 隐藏内容与无障碍

“隐藏”可能表示多种不同含义：

- 不绘制；
- 不参与布局；
- 指针和键盘无法到达；
- 不暴露在无障碍树中；
- 页面内查找无法搜索；
- 仍挂载在 DOM 中，但暂时不可用。

没有一个 CSS 属性能表达所有含义。应根据界面所需行为选择原语。

## 行为矩阵

| 技术 | 布局空间 | 是否绘制 | 指针/键盘 | 无障碍树 | 后代能否退出隐藏 |
| --- | --- | --- | --- | --- | --- |
| `display: none` | 无 | 否 | 不可用 | 排除 | 否 |
| `hidden` | 通常无 | 否 | 不可用 | 排除 | 否 |
| `visibility: hidden` | 保留 | 否 | 不可用 | 排除 | 后代可设为 `visible` |
| `opacity: 0` | 保留 | 透明 | 仍可用 | 仍暴露 | 没有实用意义 |
| `inert` | 不变 | 不变 | 禁用 | 排除 | 模态 dialog 是特殊例外 |
| `aria-hidden="true"` | 不变 | 不变 | 不变 | 排除 | `false` 无法撤销祖先 |
| 视觉隐藏 CSS | 极小/移出视觉 | 不可感知 | 取决于元素 | 暴露 | 不适用 |

无障碍树一列描述的是当前用户代理中的常规 HTML 行为。关键界面仍应使用需要支持的辅助技术实际测试。

## 从布局与交互中移除内容

### `display: none`

```html
<button type="button">One</button>
<button class="removed" type="button">Two</button>
<button type="button">Three</button>
```

```css
.removed {
  display: none;
}
```

隐藏按钮不会生成盒子，不占空间，无法获得焦点，也不会暴露给辅助技术。

当可见性取决于媒体查询时，使用 CSS 很合适：

```css
.desktop-navigation {
  display: none;
}

@media (min-width: 64rem) {
  .desktop-navigation {
    display: block;
  }

  .mobile-navigation {
    display: none;
  }
}
```

如果两个版本都包含控件，应保持状态同步，并确保每个断点恰好只有一个版本可用。当可见性取决于应用状态而不是呈现方式时，条件渲染未激活分支可能更简单。

### HTML `hidden` 属性

```html
<section id="account-panel" hidden>
  <h2>Account</h2>
  <button type="button">Sign out</button>
</section>
```

`hidden` 表示内容当前不相关。用户代理通常用 `display: none` 实现，因此布局、焦点与无障碍行为相近。

该属性是语义状态，不是安全边界。DOM 内容依然存在，作者 CSS 还可能意外覆盖用户代理规则：

```css
/* Avoid broad rules that reveal hidden elements. */
section {
  display: block;
}
```

可以通过 DOM 属性切换状态：

```js
const panel = document.querySelector('#account-panel');
panel.hidden = false;
```

### `hidden="until-found"`

如果内容应默认折叠，但仍能被页面内查找和片段导航发现，可以使用：

```html
<section id="advanced-settings" hidden="until-found">
  <h2>Advanced settings</h2>
  <p>Rarely used configuration…</p>
</section>
```

当查找或片段操作命中其子树时，浏览器会先揭示内容再导航。与普通 `hidden` 不同，这种状态仍可能生成包含盒子，margin、border 和 padding 也可能保持可见。在把它当作手风琴替代方案之前，应验证支持情况和布局。

## 隐藏绘制但保留布局

`visibility: hidden` 会保留盒子布局，但停止渲染与交互：

```css
.reserved-slot {
  visibility: hidden;
}
```

当布局必须保留稳定区域时，它很有用。由于 `visibility` 会继承，后代默认也隐藏，但后代可以显式恢复可见：

```css
.toolbar {
  visibility: hidden;
}

.toolbar .always-available {
  visibility: visible;
}
```

这个例外有时有用，但在同一语义容器中混合可见与不可见内容，可能让无障碍工具困惑。可以时应优先采用更清晰的 DOM 结构。

## 透明不等于隐藏状态

`opacity: 0` 会让子树透明，但布局、命中测试、焦点、文本选择和无障碍暴露都保持不变：

```css
.transparent-button {
  opacity: 0;
}
```

不可见按钮仍然可以被点击或通过 Tab 到达。`pointer-events: none` 只会禁用指针命中，不会移除键盘焦点或无障碍暴露：

```css
.not-a-complete-hide {
  opacity: 0;
  pointer-events: none;
}
```

opacity 应用于视觉过渡或半透明，而不应单独承担隐藏状态。淡出期间，应把视觉状态与 `hidden`、`visibility`、`inert` 或组件卸载协调起来，避免用户与不可见控件交互。

小于 `1` 的 opacity 还会建立层叠上下文。

## 禁用仍可见或被临时覆盖的子树

HTML `inert` 属性会让元素 flat tree 中的后代不可交互，并将其从无障碍树排除，同时保持视觉布局不变：

```html
<main id="workspace" inert>
  <button type="button">Save draft</button>
  <a href="/preview">Preview</a>
</main>
```

内容在视觉上仍可能显得可用，因此 CSS 需要传达状态：

```css
[inert] {
  opacity: 0.6;
  cursor: not-allowed;
}
```

不要把必要信息只放在 inert 子树里。通过 `showModal()` 打开的模态 `<dialog>` 位于最上方时，会自动让文档其余部分变为 inert；普通覆盖层不会。

`inert` 与 `aria-hidden` 不能互换。`inert` 除了无障碍暴露，还会处理焦点与交互。

## 只对辅助技术隐藏

对重复或纯装饰内容使用 `aria-hidden="true"`：

```html
<button type="button">
  <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
    <path d="M12 4v16M4 12h16"></path>
  </svg>
  Add item
</button>
```

`aria-hidden` 不会改变布局、绘制、指针事件或键盘焦点。因此：

- 绝不能把它放在可聚焦元素上；
- 绝不能把它放在含可聚焦后代的祖先上；
- 不要给已经通过 `display: none`、`visibility: hidden` 或 `hidden` 隐藏的内容重复添加；
- `aria-hidden="false"` 无法重新暴露 `aria-hidden="true"` 祖先下的后代。

对于装饰性 `<img>`，`alt=""` 通常是原生 HTML 方案。

## 只在视觉上隐藏，同时保留无障碍名称

纯图标控件需要程序化名称。一种方式是保留真实文本，并把它裁剪到极小的视觉区域：

```html
<button type="button">
  <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
    <path d="M4 12h16"></path>
  </svg>
  <span class="visually-hidden">Collapse sidebar</span>
</button>
```

```css
.visually-hidden:not(:focus):not(:active) {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
```

旧的 `clip` 属性与现代 `clip-path` 是两个不同属性；`clip` 不是 `clip-path` 的别名。两者同时出现是成熟视觉隐藏模式的兼容做法。

焦点例外让同一个 class 也适用于跳转链接：

```html
<a class="visually-hidden" href="#main">
  Skip to main content
</a>
```

链接获得焦点后会恢复可见和可操作。不要把这种技术用于大段内容，也不要用于视力正常的键盘用户同样需要感知的控件。

`aria-label` 也能为某些控件命名：

```html
<button type="button" aria-label="Collapse sidebar">
  <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
    <path d="M4 12h16"></path>
  </svg>
</button>
```

可以时优先使用可见文本。在视觉隐藏文本与 ARIA 命名之间选择时，应测试本地化、语音控制和目标辅助技术。

## 决策指南

- 内容在当前界面状态中不存在：使用 `hidden`、`display: none`，或不渲染它。
- 内容应在揭示前仍可被查找：考虑 `hidden="until-found"`。
- 必须保留布局空间：使用 `visibility: hidden`。
- 子树保持可见但必须暂时停用：使用 `inert`，并提供视觉提示。
- 重复装饰应被辅助技术忽略：使用 `aria-hidden="true"` 或原生空替代文本。
- 文本需要为控件命名，但不应视觉显示：使用经过测试的视觉隐藏工具类。
- 需要淡入淡出：动画化 `opacity`，但单独协调交互与无障碍状态。

HTML 对 [`hidden` 与 `inert`](https://html.spec.whatwg.org/dev/interaction.html) 的行为定义，以及 WAI 关于 [`aria-hidden` 不得包含可聚焦内容](https://www.w3.org/WAI/standards-guidelines/act/rules/6cfa84/)的规则，共同给出了规范边界。
