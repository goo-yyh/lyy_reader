# 包含块

**包含块**是布局计算使用的一个矩形。它不一定由元素的直接父元素建立，也不同于层叠上下文、格式化上下文或滚动容器。

“这个百分比或 inset 是相对什么测量的？”往往需要通过找到对应的包含块来回答。

![包含块定义了布局计算使用的矩形](../../images/03_rendering_logic_ii_04_01_diagram_showing_the_containing_block.svg)

## 常规流盒子

静态定位、相对定位和粘性定位盒子的包含块由周围的格式化上下文决定。在普通块布局中，一个块的包含块通常由最近块容器祖先的 content box 形成。

```html
<style>
  .container {
    width: 320px;
    padding: 24px;
    border: 4px solid;
  }

  .child {
    width: 50%;
    background: lavender;
  }
</style>

<section class="container">
  <div class="child">Half of the containing block's width</div>
</section>
```

这里恰好由父元素建立包含块，但“父元素”和“包含块”并不是同义词。

## 绝对定位包含块

绝对定位盒子使用最近一个能够建立**绝对定位包含块**的祖先。常见触发条件包括：

- 祖先的 `position` 不是 `static`；
- `transform: translate(...)` 等变换；
- 非 `none` 的 `perspective`；
- 布局包含或绘制包含，包括 `contain: layout`、`contain: paint`、`contain: content` 和 `contain: strict`；
- 能预告相关属性变化的 `will-change`；
- 其他在各自规范中明确会建立包含块的属性。

对于非行内祖先，包含块通常由它的 padding 边缘形成：

```html
<style>
  .card {
    position: relative;
    width: 260px;
    height: 160px;
    padding: 20px;
    border: 5px solid;
  }

  .marker {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 32px;
    height: 32px;
    background: deeppink;
  }
</style>

<div class="card">
  <div class="marker"></div>
</div>
```

标记会贴在边框内边缘，也就是 padding 边缘，而不是 content 边缘。卡片的 padding 位于包含块矩形内部。

如果没有祖先建立绝对定位包含块，盒子会使用**初始包含块**。

## 最近的合格祖先优先

```html
<style>
  .outer {
    position: relative;
    padding: 40px;
    border: 3px solid navy;
  }

  .inner {
    transform: translateZ(0);
    min-height: 120px;
    padding: 24px;
    border: 3px solid silver;
  }

  .marker {
    position: absolute;
    top: 0;
    right: 0;
    width: 24px;
    height: 24px;
    background: tomato;
  }
</style>

<div class="outer">
  <div class="inner">
    <div class="marker"></div>
  </div>
</div>
```

虽然 `.outer` 是定位元素，但 `.inner` 上的 transform 也会建立包含块，而且它离 `.marker` 更近。因此标记会锚定到 `.inner`。

不要随意把 `translateZ(0)` 当作性能提示使用。即使变换在视觉上等同于没有变化，它仍会改变包含块和层叠行为。

## 固定定位包含块

固定定位盒子**并不总是**以 viewport 为参照。它会使用最近一个能够建立固定定位包含块的祖先。transform、perspective、布局或绘制包含，以及某些相关属性都可能产生这个效果：

```html
<style>
  .panel {
    transform: translateX(0);
    height: 240px;
    overflow: auto;
  }

  .actions {
    position: fixed;
    right: 0;
    bottom: 0;
  }
</style>

<section class="panel">
  <button class="actions">Save</button>
</section>
```

这里 `.actions` 固定在 `.panel` 的坐标系中，并可能随 `.panel` 的滚动而移动。只有在没有祖先建立固定定位包含块时，固定定位盒子才会回退到初始固定包含块；在连续媒体中，它以布局 viewport 为基础。

相比之下，单独的 `position: relative` 会为绝对定位后代建立包含块，但不会为固定定位后代建立包含块。

## 容易混淆的四个概念

| 概念 | 它主要回答的问题 |
| --- | --- |
| 包含块 | 尺寸与位置根据哪个矩形解析？ |
| 格式化上下文 | 哪套布局规则排列参与其中的盒子？ |
| 层叠上下文 | 哪些盒子会作为一个原子绘制组参与比较？ |
| 滚动容器与滚动口 | 哪些溢出可以滚动，又通过哪个视口查看？ |

一条声明可能同时创建其中多个概念。例如，`transform` 会建立包含块和层叠上下文；`overflow: auto` 可能创建滚动容器和独立格式化上下文，但它本身不会建立常见徽标模式所依赖的绝对定位包含块。

排查定位元素位置错误时：

1. 检查所有祖先，而不只是父元素。
2. 找到最近一个能建立对应*绝对*或*固定*定位包含块的祖先。
3. 确认由哪条 box 边缘定义矩形。
4. 在修改 inset 之前，检查 transform、containment、filter 和 `will-change`。

规范定义见 [CSS Positioned Layout 的包含块规则](https://www.w3.org/TR/css-position-3/#def-cb)。
