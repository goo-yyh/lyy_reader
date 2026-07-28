# 动画常见陷阱

大多数动画错误本质上是状态、几何或渲染上下文错误，只是在时间变化中暴露出来。应先调试静态端点，再检查浏览器如何在它们之间移动。

## 移动触发器

如果元素在自身 `:hover` 选择器生效时移开，它可能失去悬停、返回、重新悬停并不断闪烁。应保持触发器静止，只动画化子元素：

```css
.trigger {
  display: inline-block;
}

.trigger__surface {
  display: block;
  transition: transform 160ms ease-out;
}

.trigger:is(:hover, :focus-visible) .trigger__surface {
  transform: translateY(-0.25rem);
}
```

这样也能保留稳定的键盘焦点轮廓和指针目标。

## 覆盖 transform

`transform` 是一个属性，两条规则不会自动合并各自的函数列表：

```css
.card {
  transform: translateY(-0.5rem);
}

.card.is-selected {
  transform: scale(1.05);
}
```

选中规则会删除位移。可以在一个状态中组合全部函数，使用独立的 `translate`、`rotate` 和 `scale` 属性，或把不同效果拆到包装层。

当关键帧端点使用兼容的 transform 函数列表时，插值也最容易推理。如果列表分歧，矩阵转换可能产生和源码暗示不同的路径或旋转。

## `display`、DOM 移除与首次渲染

`display: none` 的元素不参与渲染，因此普通 transition 无法在隐藏后展示退出效果。立即删除节点也会产生同样结果。

可选策略包括：

- 让节点保持渲染，等退出效果稳定后再删除；
- 配合严格匹配的时间使用 `opacity` 与 `visibility`；
- 使用 `transition-behavior: allow-discrete` 和 `@starting-style` 渐进增强；
- 使用 Web Animations API，在效果稳定后再关闭或移除。

`@starting-style` 可以为刚进入渲染状态的元素提供起点值，但不同目标引擎采用这一行为的时间不同。缺少它时，最终状态仍必须可用。

## 固有尺寸

`height: auto` 和 `width: max-content` 等值依赖布局，通常无法和数值长度插值。常见策略包括：

- 用 JavaScript 测量明确的起止尺寸；
- 为展开区域动画化兼容的网格轨道；
- 立即改变布局，同时动画化被裁剪的视觉包装层；
- 只在验证目标浏览器后，把较新的固有尺寸特性用作渐进增强。

每种技巧都需要权衡动态内容、尺寸变化、书写模式和嵌套可聚焦元素。不能只在视觉上隐藏交互后代，却让键盘仍能到达它们。

## 定位后代

变换后的祖先可能为绝对定位和固定定位后代建立包含块。固定子元素可能不再固定到视口，而是固定到该祖先。

如果覆盖层必须属于视口或顶层，应把它移出变换子树，或在适用时使用 `dialog`、popover 等平台原语。

## 裁剪与滚动条

Transform 不会改变正常文档流，但变换后的内容可以扩大溢出边界。从屏幕外开始的进入动画可能意外产生滚动条。

应在不会破坏必要 3D 深度的包装层进行裁剪，并测试两个轴、页面缩放、从右到左布局和窄视口。直接在动画元素上隐藏全部溢出，可能裁掉阴影、焦点轮廓或 3D 内容。

## 文字与像素取整

缩放或位移文字可能暴露光栅化和亚像素取整差异。尤其在缩放范围较大时，中间状态可能比端点模糊。

让文字接近自然尺寸，优先采用小幅变换，并在不同引擎和设备像素比下测试真实字体。不要盲目添加 `translateZ(0)`；新图层可能改变渲染，却没有解决根因。

## 事件与减弱动态效果

`transitionend` 和 `animationend` 是观察结果，不是有保证的定时器。取消、移除、属性变化或减弱动态效果覆盖都可能改变事件分发。

当应用工作必须继续时：

1. 立即提交语义状态。
2. 在可用时观察真实 `Animation.finished` promise。
3. 处理取消。
4. 为清理提供有上限的后备路径，但不要用它维护核心正确性。

不能假定一个把时长全局压缩到极小值的减弱动态效果规则，会保留事件驱动逻辑。

## 浏览器差异

规范定义动画类型和渲染规则，但复杂组合仍可能暴露引擎差异。高风险区域包括：

- SVG 参考盒与 transform 原点；
- 离散 transition 与首次渲染 transition；
- 固有尺寸插值；
- 3D 扁平化与裁剪、滤镜、透明度的组合；
- 文字光栅化与背面边缘。

应使用渐进增强、特性检测和视觉测试。不要写容易过时的精确支持率。

## 练习

修复下面这个会闪烁且脆弱的菜单：

```css
.menu-button:hover {
  transform: translateY(-8px);
}

.menu {
  display: none;
  transition: all 300ms;
}

.menu-button:hover + .menu {
  display: block;
  height: auto;
}
```

触发器必须保持静止，键盘用户必须可以打开菜单，而且解答不能依赖动画化 `display` 或 `height: auto`。

## 解答

```html
<div class="menu-control" data-open="false">
  <button
    class="menu-control__button"
    type="button"
    aria-expanded="false"
    aria-controls="account-menu"
  >
    <span>Account</span>
  </button>
  <nav class="menu-control__panel" id="account-menu">
    <a href="/profile">Profile</a>
    <a href="/settings">Settings</a>
  </nav>
</div>
```

```css
.menu-control {
  position: relative;
  display: inline-block;
}

.menu-control__button > span {
  display: block;
  transition: transform 160ms ease-out;
}

.menu-control__button:is(:hover, :focus-visible) > span {
  transform: translateY(-0.15rem);
}

.menu-control__panel {
  position: absolute;
  inset: calc(100% + 0.4rem) 0 auto auto;
  display: grid;
  min-width: 10rem;
  padding: 0.5rem;
  border: 1px solid #c7d2df;
  border-radius: 0.5rem;
  background: white;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform: translateY(-0.35rem);
  transition:
    opacity 140ms ease-in,
    transform 140ms ease-in,
    visibility 0s 140ms;
}

.menu-control[data-open='true'] .menu-control__panel {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translateY(0);
  transition:
    opacity 180ms ease-out,
    transform 180ms ease-out,
    visibility 0s;
}

@media (prefers-reduced-motion: reduce) {
  .menu-control__button > span,
  .menu-control__panel {
    transition: none;
    transform: none;
  }
}
```

```js
const menu = document.querySelector('.menu-control');
const menuButton = menu.querySelector('.menu-control__button');

menuButton.addEventListener('click', () => {
  const open = menu.dataset.open === 'true';
  const nextOpen = !open;

  menu.dataset.open = String(nextOpen);
  menuButton.setAttribute('aria-expanded', String(nextOpen));
});
```

应用代码还应在 Escape 和外部交互时关闭菜单，并根据组件交互契约恢复焦点。
