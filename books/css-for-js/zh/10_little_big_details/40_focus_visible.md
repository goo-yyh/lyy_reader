# `:focus-visible`

焦点表示键盘输入和许多辅助技术命令接下来会作用于哪里。它可以通过 Tab 导航、指针交互、脚本、autofocus 或浏览器行为移动。

对于无法通过指针推断焦点的人，可见焦点指示器至关重要。不要只因为浏览器默认焦点环与设计风格不同就移除它。

## 焦点不等于焦点可见

`:focus` 匹配当前获得焦点的元素；当用户代理判断需要显示指示器时，`:focus-visible` 才会匹配：

```css
.button:focus-visible {
  outline: 3px solid var(--focus-ring);
  outline-offset: 3px;
}
```

这套启发式判断有意比“键盘还是鼠标”更细致。键盘导航通常会让它匹配，而文本输入框即使由指针点击，也可能仍需要指示器。脚本移动焦点时，还可能延续此前交互的 focus-visible 状态。

不要对输入设备做简单假设。浏览器会综合元素类型、导航历史、操作系统偏好和其他信号。

## 保留可靠的默认值

现代用户代理样式通常会在适当时提供焦点指示器，自定义 CSS 并非必需：

```html
<a href="/settings">Settings</a>
<button type="button">Save changes</button>
<label>
  Display name
  <input name="displayName">
</label>
```

如果原生指示器在每种主题中都清楚可见，就保留它。如果产品需要替换，自定义状态必须至少同样清楚：

```css
:where(a, button, input, select, textarea):focus-visible {
  outline: 0.2rem solid var(--focus-ring);
  outline-offset: 0.2rem;
}
```

这条规则不需要配套的 `outline: none`；它只会在 `:focus-visible` 匹配时覆盖指示器。下面这种全局重置会删除关键反馈，不应存在：

```css
/* Do not do this. */
*:focus {
  outline: none;
}
```

## 不同交互状态具有不同含义

不要把焦点、悬停、激活、选中和禁用合并成一种样式：

```css
.button:hover {
  background: var(--button-hover);
}

.button:active {
  translate: 0 1px;
}

.button:focus-visible {
  outline: 3px solid var(--focus-ring);
  outline-offset: 3px;
}
```

Hover 回答“指针下面是什么”，Focus 回答“下一次键盘操作会作用在哪里”。一个控件可以同时处于两种状态。

## 测试焦点

在不使用指针的情况下测试：

1. 从浏览器工具栏开始，按 Tab 进入页面。
2. 使用 Tab 和 Shift+Tab 前后移动。
3. 根据控件语义使用 Enter 或 Space 激活。
4. 打开并关闭菜单和对话框，验证初始焦点与返回焦点。
5. 确认粘性区域、裁剪和滚动不会隐藏指示器。
6. 在浅色、深色、缩放和强制颜色模式中重复测试。

在 JavaScript 中，`document.activeElement` 有助于调试：

```js
console.log(document.activeElement);
```

Shadow DOM 或嵌入文档会增加焦点边界，因此需要检查对应的根。只有在交互改变上下文时才用 JavaScript 管理焦点；焦点的可见呈现仍应由 CSS 负责。
