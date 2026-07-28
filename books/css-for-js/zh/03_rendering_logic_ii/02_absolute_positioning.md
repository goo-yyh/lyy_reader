# 绝对定位

当一个盒子需要独立于常规流放置时，绝对定位很有用，例如卡片上的徽标、装饰图层，或锚定在已知边缘的控件。

它会同时改变两件事：

1. 盒子脱离常规流，不再预留空间，也不再参与常规流父元素的尺寸计算。
2. 盒子会在一个**绝对定位包含块**内确定尺寸和位置。

## 脱离常规流

```html
<style>
  .notice {
    position: absolute;
    top: 0;
    right: 0;
    width: 8rem;
    padding: 8px;
    background: gold;
  }
</style>

<aside class="notice">Maintenance at 20:00</aside>
<p>This paragraph is laid out as if the aside did not occupy space.</p>
```

段落可能延伸到通知下面。因此，绝对定位不适合构建页面的主体结构；当兄弟元素需要彼此让出空间时，应使用 Flexbox 或 Grid。

如果绝对定位元素是唯一能为父元素提供高度的子元素，父元素看起来会“塌陷”：

```html
<style>
  .parent {
    border: 3px solid;
  }

  .child {
    position: absolute;
    width: 120px;
    height: 80px;
    background: hotpink;
  }
</style>

<div class="parent">
  <div class="child"></div>
</div>
```

边框本身仍有厚度，但子元素不会参与父元素自动高度的计算。应该修正组件结构，而不是添加一个来历不明的固定高度：可以保留一个参与常规流的尺寸元素、使用宽高比，或在多个图层应共享同一网格区域时改用 Grid。

```css
.layered-card {
  display: grid;
}

.layered-card > * {
  grid-area: 1 / 1;
}
```

## 在包含块内放置

`top`、`right`、`bottom` 和 `left` 表示从包含块对应边缘向内的距离。百分比会沿相应轴，根据包含块的尺寸解析。

```html
<style>
  .card {
    position: relative;
    width: 240px;
    min-height: 140px;
    padding: 16px;
    border: 2px solid;
  }

  .badge {
    position: absolute;
    top: 12px;
    right: 12px;
    padding: 4px 8px;
    background: gold;
  }
</style>

<article class="card">
  <span class="badge">New</span>
  <h2>Notebook</h2>
  <p>Dot grid, 192 pages.</p>
</article>
```

这里由 `.card` 建立包含块。对于非行内祖先，包含块通常由它的 **padding 边缘**形成，因此 `right: 12px` 是从这条边缘向内测量的。

![百分比 inset 根据包含块解析](../../images/03_rendering_logic_ii_02_01_width_percentage.png)

如果没有祖先建立绝对定位包含块，就会使用初始包含块。不要想当然地把直接父元素当作坐标系，应检查整条祖先链。

## 静态位置

inset 的默认值是 `auto`。如果某条轴两端的 inset 都是 `auto`，浏览器会根据该盒子原本参与布局的位置推导一个**静态位置矩形**：

```html
<p>
  Before
  <span class="label">absolute, no insets</span>
  after
</p>

<style>
  .label {
    position: absolute;
    padding: 2px 6px;
    background: lavender;
  }
</style>
```

标签会从假想的行内位置附近开始，但它依然脱离常规流：“after”的布局不会为它预留空间。这个行为有时有用，不过显式指定锚点通常更容易维护。

## 尺寸规则

可以直接给绝对定位盒子指定尺寸：

```css
.panel {
  position: absolute;
  width: 18rem;
  height: 12rem;
}
```

也可以在某条轴上同时设置两端 inset，并让该轴尺寸保持 `auto`，从而把盒子拉伸：

```css
.backdrop {
  position: absolute;
  inset: 0;
}

.bottom-sheet {
  position: absolute;
  right: 16px;
  bottom: 16px;
  left: 16px;
  min-height: 8rem;
}
```

对于 `.bottom-sheet`，`left` 和 `right` 共同确定可用行内空间。padding 和 border 仍受盒模型影响，因此 `box-sizing: border-box` 能让显式尺寸更容易推理。

当行内轴两端 inset 与 `width` 都是 `auto` 时，非替换绝对定位盒子会采用内容相关的自动尺寸，而不是常规块元素占满可用宽度的行为。不可断开的长内容仍可能溢出，所以要添加合适的约束：

```css
.tooltip {
  position: absolute;
  max-width: min(24rem, calc(100vw - 2rem));
  overflow-wrap: anywhere;
}
```

## 适用边界

绝对定位适合：

- 锚定在组件内部的徽标或图标；
- 不应影响尺寸计算的装饰图层；
- 共享同一已知矩形的多个视觉图层；
- 包含块和裁剪行为都经过明确设计的覆盖层。

它本身并不是完整的 tooltip、菜单或对话框方案。这类界面还需要处理碰撞、键盘交互、焦点管理和无障碍语义。它们能否越过裁剪与层叠限制，取决于 DOM 祖先关系、包含块、层叠上下文，以及某些情况下由浏览器管理的顶层。

详细的尺寸与静态位置规则见 [CSS Positioned Layout](https://www.w3.org/TR/css-position-3/)。
