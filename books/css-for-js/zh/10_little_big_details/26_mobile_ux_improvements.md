# 移动端交互细节

触控输入会改变界面约束。手指不如鼠标指针精确，悬停可能不存在，而且操作系统手势会与应用手势竞争。除非组件提供了同样清晰的替代反馈，否则不应移除浏览器原有行为。

## 让目标足够宽松

设计允许时，应直接放大交互元素本身：

```css
.icon-button {
  display: inline-grid;
  place-items: center;
  min-inline-size: 2.75rem;
  min-block-size: 2.75rem;
  padding: 0.5rem;
}
```

可见图标仍可保持较小，内边距则会扩大可点击按钮。这也为焦点背景和按下状态留出足够空间。

如果视觉尺寸必须保持紧凑，可以用定位伪元素扩展命中区域：

```html
<button class="compact-action" type="button" aria-label="Add bookmark">
  <span aria-hidden="true">★</span>
</button>

<style>
  .compact-action {
    position: relative;
    inline-size: 2rem;
    block-size: 2rem;
  }

  .compact-action::before {
    position: absolute;
    inset: -0.375rem;
    content: "";
  }
</style>
```

![高亮区域超出可见边界的紧凑图标按钮](../../images/10_little_big_details_26_01_highlighted_button_showing_tap_target.png)

伪元素会参与按钮命中测试，在不改变布局的前提下形成 `2.75rem` 的方形目标。必须确认扩展后的目标没有互相重叠，否则不可见区域可能误触相邻控件。

## 保留触控反馈

部分基于 WebKit 的浏览器会在链接和控件上绘制点击高亮，用来确认触摸已经被接收。只有当组件提供了其他即时、可见的按下状态时，才应修改它：

```css
.pressable {
  -webkit-tap-highlight-color: transparent;
}

.pressable:active {
  transform: translateY(1px);
  filter: brightness(0.92);
}
```

`-webkit-tap-highlight-color` 是厂商特定增强，因此即使该声明被忽略，组件也必须保持可用。

## 只在必要位置禁用选择

长按和拖动手势可能选中文字。对于拖动手柄或按钮内部的标签，`user-select: none` 可能合理；但不应把它应用到整个页面、文章、代码示例，或用户可能需要复制的值上：

```css
.drag-handle__label {
  user-select: none;
}
```

文字选择是有用的浏览器功能，也是一项无障碍辅助。只有在它确实会干扰交互时，才应从特定内容上移除。

## 不要依赖悬停

悬停可以补充控件，但关键操作与说明必须始终能通过点击、键盘焦点或常驻文字获得。媒体特性可以只针对真正支持便捷悬停的设备：

```css
@media (hover: hover) and (pointer: fine) {
  .card:hover .card__actions {
    opacity: 1;
  }
}

.card:focus-within .card__actions {
  opacity: 1;
}
```

`:focus-within` 规则会为键盘用户保持操作可见，而触控布局可以让这些操作始终显示。

## 在真实移动条件下测试

应检查：

- 单手触达范围与真实手指落点；
- 启用页面缩放并放大文字；
- 竖屏和横屏方向；
- 硬件键盘与屏幕阅读器；
- 慢渲染或延迟网络响应；
- 相邻控件扩展后的命中边界。

设备模拟适合检查布局，却无法重现手指遮挡、操作系统手势和真实触达距离。最终交互测试至少应包含一台真实触控设备。
