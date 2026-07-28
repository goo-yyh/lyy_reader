# `:focus-within`

当元素自身或任意后代拥有焦点时，`:focus-within` 会匹配该元素。它能让分组响应内部焦点，无需把状态复制到 JavaScript 中。

## 高亮表单字段

把标签、控件、提示和错误放在同一个包装器中：

```html
<div class="field">
  <label for="email">Email address</label>
  <input id="email" name="email" type="email">
  <p class="hint">We will send the receipt here.</p>
</div>
```

```css
.field {
  padding: 0.75rem;
  border: 2px solid var(--border);
  border-radius: 0.75rem;
}

.field:focus-within {
  border-color: var(--focus-ring);
  background: var(--focused-surface);
}

.field input:focus-visible {
  outline: 3px solid var(--focus-ring);
  outline-offset: 2px;
}
```

分组获得了上下文提示，而输入框仍保留准确的焦点指示器。如果以后分组中加入第二个可聚焦控件，移除输入框轮廓就会造成歧义。

## 保持组合区域可见

当键盘焦点在后代之间移动时，导航区域可以保持打开：

```css
.menu__panel {
  visibility: hidden;
  opacity: 0;
}

.menu:hover .menu__panel,
.menu:focus-within .menu__panel {
  visibility: visible;
  opacity: 1;
}
```

这段 CSS 可以支持简单的悬停与焦点展开，但并没有提供完整菜单行为。按钮应暴露展开状态，需要时 Escape 应关闭面板，焦点顺序也必须符合逻辑。CSS 状态不能取代交互语义。

## `:focus-within` 与 `:has()`

任意后代获得焦点都应触发同一分组状态时，`:focus-within` 最合适：

```css
.toolbar:focus-within {
  border-color: var(--focus-ring);
}
```

当具体后代或焦点启发式判断很重要时，使用 `:has()`：

```css
.toolbar:has(button:focus-visible) {
  border-color: var(--focus-ring);
}
```

第二条规则不会仅仅因为工具栏中的文本输入框或链接获得焦点就匹配。

`:focus-within` 跟随焦点本身，而不是 focus-visible 启发式判断。因此，即使浏览器不显示键盘式焦点环，指针引起的焦点也可能激活分组样式。应把分组处理视为上下文，并在获得焦点的控件需要时保留可见指示器。

## 测试

- 使用 Tab 和 Shift+Tab 进入、穿过并离开分组。
- 点击每个可聚焦后代。
- 加入第二个控件，确认仍能识别真正获得焦点的项目。
- 如果组件使用 Shadow DOM 或嵌入式小部件，要一并测试。
- 确认隐藏面板不会留下无法触达或不可见的焦点目标。

使用 `:focus-within` 反映焦点，而不是移动焦点。初始焦点、焦点约束，以及对话框关闭后的焦点返回，仍属于 JavaScript 和组件行为职责。
