# 角色创建器 Workshop 解答

这个解答把本模块的核心知识组合成一个角色定制界面：

- 用受约束的内容列承载控件；
- 使用固定在 viewport 上的 SVG 角色；
- 可横向滚动的选项行；
- 位于角色后方的固定透视色带；
- 绘制在两个 fixed 图层之上的 footer；
- 键盘操作高效的选项组。

示例使用 React 和 CSS Modules，但所有布局规则都是普通 CSS。

## 1. Footer 链接颜色

footer 是深色背景配浅色文字。让链接继承前景色：

```css
.footer {
  position: relative;
  padding: 64px;
  background: hsl(0deg 0% 5%);
  color: white;
  text-align: center;
}

.footer a {
  color: inherit;
}
```

`position: relative` 还会让 footer 成为定位盒子。由于它在 DOM 中位于编辑器之后，且没有显式层级干扰，因此它会在可比较的 fixed 装饰之后绘制。

不要移除正常焦点指示器。如果继承后的链接颜色仍需更多区分，可以添加下划线：

```css
.footer a {
  color: inherit;
  text-decoration-thickness: 0.12em;
  text-underline-offset: 0.2em;
}
```

## 2. 主布局与固定角色

约束文字和控件，同时给右侧角色留出空间：

```css
.characterEditor {
  padding-block: 128px 64px;
}

.maxWidthWrapper {
  position: relative;
}

.header {
  width: 65%;
  padding-block-end: 64px;
}

.controlColumn {
  width: 50%;
}
```

让角色相对 viewport 放置：

```css
.characterWrapper {
  position: fixed;
  top: 15%;
  right: 5%;
  bottom: 5%;
  left: 60%;
  min-height: 500px;
  pointer-events: none;
}

.character {
  display: block;
  width: 100%;
  height: 100%;
}
```

`top` 与 `bottom` 会给 fixed 包装器一个确定的使用高度，因此 SVG 可以解析 `height: 100%`。`left` 与 `right` 同样会给它确定的可用宽度。

`min-height: 500px` 在较矮窗口中维持插图的最小比例。角色下半部分可能被 viewport 裁掉；由于插图是装饰性的，控件又始终可达，这对桌面设计来说可以接受。

### 为什么只有 `min-height` 时 SVG 会塌陷

下面这组不完整规则还不够：

```css
.characterWrapper {
  position: fixed;
  top: 15%;
  left: 60%;
  min-height: 500px;
}

.character {
  height: 100%;
}
```

`min-height` 会约束包装器，却不会为百分比高度后代提供确定的指定高度。父元素询问内容需要多高，子元素又请求父元素高度的百分比，形成相互依赖。添加 `bottom`、设置显式 `height`，或直接给 SVG 定尺寸，都能打破这个依赖。

## 3. 可横向滚动的选项行

每张控制卡可能包含超出宽度的选项。用 Flexbox 让选项保持一行，并让这一行成为滚动容器：

```css
.buttonRow {
  display: flex;
  gap: 4px;
  overflow-x: auto;
  margin: 0 -22px -22px;
  padding: 22px;
  overscroll-behavior-inline: contain;
}

.toggleButton {
  flex: 0 0 50px;
  width: 50px;
  height: 50px;
  border: 2px solid hsl(0deg 0% 5%);
  border-radius: 2px;
  background: white;
  font-size: 1.25rem;
  font-weight: 700;
  cursor: pointer;
}

.toggleButton:focus-visible {
  outline: 3px solid royalblue;
  outline-offset: 2px;
}

.toggleButton[aria-pressed='true'] {
  border-width: 6px;
}
```

外侧负 margin 让滚动区域延伸到控制卡的 padding 边缘，等量 padding 保证第一个与最后一个选项都完整可见。`flex: 0 0 50px` 防止收缩，并产生有意的行内溢出。

不要使用 `overflow: hidden`：键盘焦点必须能让每一个选项滚动到可见区域。

## 4. 透视色带与绘制顺序

在 DOM 中先渲染色带，再渲染角色：

```jsx
<main className={styles.characterEditor}>
  <div
    className={styles.perspectiveEffect}
    aria-hidden="true"
  />

  <MaxWidthWrapper>
    {/* header and controls */}
  </MaxWidthWrapper>

  <div
    className={styles.characterWrapper}
    aria-hidden="true"
  >
    <Character />
  </div>
</main>
```

把色带固定在 viewport 下方 40%：

```css
.perspectiveEffect {
  position: fixed;
  inset: 60% 0 0;
  background: hsl(195deg 20% 86%);
  pointer-events: none;
}
```

可比较定位盒子之间的目标顺序由 DOM 顺序提供：

```text
perspective band
character
footer
```

色带最先出现，角色随后，定位 footer 又位于编辑器之后，因此不使用 `z-index` 也能满足设计。

这个方案依赖这些元素仍位于可比较的父层叠上下文中。如果 transform、opacity、isolation 或显式层级改变了上下文树，应明确设计页面图层架构，而不是添加任意数字。

## 5. 大量互斥选项使用 radio 组

`aria-pressed` 按钮作为切换按钮是有效的，但几十个按钮也会产生几十个 Tab 停靠点。radio 组更准确地表达“身体、脸型或颜色只能选一个”：Tab 进入组，方向键在选项间移动。

```jsx
function OptionGroup({
  name,
  legend,
  options,
  value,
  onChange,
}) {
  return (
    <fieldset className={styles.optionGroup}>
      <legend>{legend}</legend>

      <div className={styles.buttonRow}>
        {options.map(({ id, label, color, children }) => {
          const inputId = `${name}-${id}`;

          return (
            <div className={styles.option} key={id}>
              <input
                className={styles.radio}
                type="radio"
                id={inputId}
                name={name}
                value={id}
                checked={value === id}
                onChange={() => onChange(id)}
              />
              <label
                className={styles.optionLabel}
                htmlFor={inputId}
                style={{ backgroundColor: color }}
              >
                <span className="visually-hidden">
                  {label}
                </span>
                {children}
              </label>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
```

```css
.optionGroup {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.option {
  position: relative;
  flex: 0 0 50px;
  width: 50px;
  height: 50px;
}

.radio {
  position: absolute;
  z-index: 1;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}

.optionLabel {
  display: grid;
  width: 100%;
  height: 100%;
  place-items: center;
  border: 2px solid hsl(0deg 0% 5%);
  border-radius: 2px;
  font-weight: 700;
}

.radio:focus-visible + .optionLabel {
  outline: 3px solid royalblue;
  outline-offset: 2px;
}

.radio:checked + .optionLabel {
  border-width: 6px;
}
```

透明 radio 仍然可交互，也会暴露给辅助技术；它的可见 label 承载自定义外观。不要给 input 添加 `aria-hidden`，也不要只用颜色代替原生 `checked` 状态。

## 6. 响应式安全处理

65%/50% 分栏以桌面 viewport 为前提。较窄时，应让内容恢复单列，并给角色一个明确的响应式矩形：

```css
@media (max-width: 48rem) {
  .characterEditor {
    padding-block-start: 64px;
  }

  .header,
  .controlColumn {
    width: 100%;
  }

  .header {
    padding-block-end: min(52vh, 32rem);
  }

  .characterWrapper {
    top: 8rem;
    right: auto;
    bottom: auto;
    left: 50%;
    width: min(60vw, 18rem);
    height: min(45dvh, 26rem);
    min-height: 0;
    transform: translateX(-50%);
  }

  .perspectiveEffect {
    inset-block-start: 50%;
  }
}
```

最终界面应测试键盘导航、200% 文字缩放、较矮 viewport、永久显示滚动条，以及较长的本地化标签。

## 最终推理检查

- 内容列留在常规流中，并决定文档高度。
- 角色与透视色带是 fixed，不预留空间。
- 确定的对向 inset 让 SVG 百分比高度可以解析。
- 选项行是真正的横向滚动容器。
- DOM 顺序提供简单视觉层叠。
- footer 始终可达，并绘制在 fixed 装饰上方。
- 原生 radio 组减少键盘操作次数，并暴露选择状态。
