# 原生控件强调色

原生复选框、单选按钮、范围输入和进度指示器包含大量难以正确重建的平台行为。`accent-color` 属性可以让它们融入产品调色板，同时保留原有语义和交互。

```html
<form class="preferences">
  <label>
    <input type="checkbox" checked>
    Send weekly summary
  </label>

  <fieldset>
    <legend>Density</legend>
    <label><input type="radio" name="density" checked> Comfortable</label>
    <label><input type="radio" name="density"> Compact</label>
  </fieldset>

  <label>
    Text size
    <input type="range" min="80" max="140" value="100">
  </label>

  <progress value="72" max="100">72%</progress>
</form>
```

```css
.preferences {
  accent-color: hsl(275deg 75% 48%);
}
```

`accent-color` 会继承，因此一条声明就能设置某个区域中的控件主题。具体几何、动画和周围的中性色仍由用户代理与操作系统控制。

## 集成主题

把强调色与 `color-scheme` 配合使用，让原生控件的其余部分也适应所在表面：

```css
:root {
  color-scheme: light dark;
  --accent: hsl(275deg 75% 48%);
}

[data-theme='dark'] {
  color-scheme: dark;
  --accent: hsl(285deg 85% 72%);
}

form {
  accent-color: var(--accent);
}
```

不要假定作者颜色会被精确还原。用户代理可能调整控件的部分颜色，以保持对比度和系统惯例。

## 保留原生语义

修改强调色并不意味着应该隐藏真实输入框，再用通用元素重建。原生控件已经提供：

- 键盘和指针交互。
- 表单提交与校验行为。
- 选中、不确定、禁用和焦点状态。
- 平台无障碍映射。
- 高对比度和系统主题适配。

如果设计确实需要完全自定义的控件，应尽可能保留原生输入框，并测试每种状态。用 `<div>` 或无关 `<button>` 制作的视觉替代品，并不会自动获得复选框或单选按钮语义。

## 无障碍与回退

选择一种能在允许的浅色和深色表面上保持可辨认的颜色，再测试选中、未选中、不确定、禁用、悬停、激活和 focus-visible 状态。

在强制颜色模式中交还给系统：

```css
@media (forced-colors: active) {
  .preferences {
    accent-color: auto;
  }
}
```

当 `accent-color` 不受支持，或某种控件忽略它时，原生控件仍会以默认外观正常工作，因此它是一种安全的渐进增强。不同平台的视觉差异本来就是预期行为，除非它隐藏状态或降低可用性。
