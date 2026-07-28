# 对齐

Grid 的对齐发生在两个不同层级：

1. 用 `*-content` 对齐**容器内部的整组轨道**；
2. 用 `*-items` 和 `*-self` 对齐**各自网格区域内部的项目**。

行内轴使用 `justify-*`，块轴使用 `align-*`。在从左到右的横向书写模式中，它们通常对应水平和垂直方向；逻辑轴规则也能适用于其他书写模式。

## 对齐整组轨道

假设固定宽度的列没有占满容器：

```html
<div class="palette">
  <div>Coral</div>
  <div>Mint</div>
  <div>Ink</div>
</div>

<style>
  .palette {
    display: grid;
    grid-template-columns: repeat(3, 6rem);
    justify-content: center;
    gap: 1rem;
    min-height: 12rem;
    align-content: end;
  }
</style>
```

`justify-content` 在剩余行内空间中放置整组列，`align-content` 在剩余块空间中放置整组行。

![A grid whose columns are aligned inside the container](../../images/08_css_grid_05_01_the_grid_above_visualized_in_the_devtools.png)

常用值包括 `start`、`end`、`center`、`space-between`、`space-around` 和 `space-evenly`。分布式取值会改变轨道之间的空间；这与 `gap` 不同，后者提供固定的最小沟槽。

如果弹性轨道已经占满可用空间，`justify-content` 就没有自由空间可以移动。

## 对齐所有项目

```html
<div class="board">
  <button>Short</button>
  <button>A longer label</button>
  <button>Third</button>
</div>

<style>
  .board {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: 6rem;
    justify-items: center;
    align-items: end;
  }
</style>
```

`justify-items` 沿行内轴对齐每个项目，`align-items` 则沿块轴对齐项目。

![Items aligned within their separate grid areas](../../images/08_css_grid_05_03_the_grid_above_visualized_in_the_devtools.png)

普通非替换网格项目的初始行为通常是拉伸。选择 `start`、`center` 或 `end` 后，自动尺寸项目会在对应轴上改用基于内容的尺寸。图片等替换元素通常保留自然尺寸，除非明确要求拉伸。

成对简写更紧凑：

```css
.board {
  place-items: end center;
  /* align-items: end; justify-items: center; */
}
```

只写一个值时，`place-items: center` 会在两个轴上都使用 `center`。

## 对齐单个项目

用 `justify-self` 和 `align-self` 覆盖单个网格项目：

```html
<div class="panel">
  <div>Default</div>
  <button class="dismiss">Close</button>
</div>

<style>
  .panel {
    display: grid;
    grid-template-columns: 1fr auto;
    grid-auto-rows: 5rem;
    align-items: stretch;
  }

  .dismiss {
    place-self: start end;
  }
</style>
```

`place-self` 同样先写块轴，再写行内轴。

自动外边距也是项目级工具。它会在对应轴上吸收项目网格区域内的自由空间：

```css
.actions {
  margin-inline-start: auto;
}
```

## 安全对齐

在小区域里居中过大的项目，可能让内容同时越过两侧边缘，甚至导致滚动时无法到达起始边。`safe` 关键字会在首选对齐导致溢出时，请浏览器退回到起点对齐：

```css
.dialog {
  justify-self: safe center;
}
```

当访问内容开头比完美居中更重要时，应使用它。

## 基线对齐

`align-items: baseline` 会对齐同一行对齐上下文中各项目的文字基线，适合字号不同的标签或卡片：

```css
.form-row {
  display: grid;
  grid-template-columns: 10rem minmax(0, 1fr);
  align-items: baseline;
  gap: 1rem;
}
```

基线对齐针对的是文字参考线，而不是等高。

## 选择正确属性

可以按下面的方式判断：

- 所有轨道整体偏左、偏右、偏上或偏下？用 `justify-content` 或 `align-content`。
- 每个项目在自己的区域里都放错了？用 `justify-items` 或 `align-items`。
- 只有一个项目需要不同处理？用 `justify-self`、`align-self` 或 `place-self`。
- 需要轨道之间保持一致距离？用 `gap`。

大多数对齐错误都源于选错层级，而不是选错关键字。
