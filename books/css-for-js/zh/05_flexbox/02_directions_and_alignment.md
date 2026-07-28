# 方向与对齐

只要把每个属性对应到轴线上，Flexbox 对齐就会清晰许多。

## 主轴与交叉轴

`flex-direction` 用来选择主轴：

| 值 | 主轴 |
| --- | --- |
| `row` | 行内轴，从行内起点到行内终点 |
| `row-reverse` | 行内轴，但起点和终点互换 |
| `column` | 块轴，从块级起点到块级终点 |
| `column-reverse` | 块轴，但起点和终点互换 |

在水平书写、从左到右的英文文本中，`row` 通常表现为从左到右的水平方向，`column` 通常表现为从上到下的垂直方向。但这些并不是固定的物理方向；从右到左的文本和垂直书写模式会改变逻辑起点与终点的位置。

交叉轴始终与主轴垂直。

## 容器的对齐属性

```css
.wrapper {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
}
```

- `justify-content` 在项目尺寸和自动外边距确定后，沿**主轴**分配整组项目。
- `align-items` 为项目提供沿**交叉轴**的默认对齐方式。
- `align-self` 允许某个项目覆盖容器的 `align-items` 值。

`align-items` 的初始值是 `normal`，对典型 Flex 项目而言表现为 `stretch`。只有项目的交叉轴尺寸为自动值时，拉伸才会生效；显式的交叉轴 `width` 或 `height`、相关的固有宽高比以及最小或最大尺寸约束，都可能限制结果。

常见的 `justify-content` 值包括 `flex-start`、`flex-end`、`center`、`space-between`、`space-around` 和 `space-evenly`。这些空间分配值划分的是**剩余**空间，不会改变项目自身尺寸。

常见的 `align-items` 值包括 `stretch`、`flex-start`、`flex-end`、`center` 和 `baseline`。

## 练习一：对话框操作区

把 Cancel 和 OK 按钮分别放到操作行的两端。

![分别位于两端的对话框按钮](../../images/05_flexbox_02_01_04_02_solution_a.png)

```html
<section class="dialog">
  <div class="body">
    <h2>Are you sure?</h2>
    <p>This action cannot be undone.</p>
  </div>
  <footer class="actions">
    <button type="button">Cancel</button>
    <button type="button">OK</button>
  </footer>
</section>
```

```css
.actions {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}
```

在当前书写模式中，这一行的主轴是水平方向，因此 `justify-content` 控制水平分布。对话框变窄时，`gap` 仍会保证两个按钮之间的最小间距。

## 练习二：在视口中居中

让弹珠在两条轴线上都居中。

![在视口中居中的金色弹珠](../../images/05_flexbox_02_02_04_02_solution_b.png)

```html
<main class="viewport">
  <div class="marble" aria-label="Golden marble"></div>
</main>
```

```css
body {
  margin: 0;
}

.viewport {
  min-height: 100dvh;
  display: flex;
  justify-content: center;
  align-items: center;
}
```

默认方向为 `row` 时，`justify-content` 负责水平居中，`align-items` 负责垂直居中。如果方向改成 `column`，两者依旧分别控制主轴和交叉轴，因此可见方向会互换。

## 练习三：响应式导航

在窄屏上把链接堆成居中的一列；空间足够时，再把它们分布成一行：

```html
<nav aria-label="Primary">
  <ul class="nav-list">
    <li><a href="/">Home</a></li>
    <li><a href="/browse">Browse</a></li>
    <li><a href="/contact">Contact</a></li>
  </ul>
</nav>
```

```css
.nav-list {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.nav-list a {
  display: block;
  padding: 0.5rem;
}

@media (min-width: 30rem) {
  .nav-list {
    flex-direction: row;
    justify-content: space-evenly;
  }
}
```

HTML 顺序在任何宽度下都保持合理，改变的只有轴线与分布方式。
