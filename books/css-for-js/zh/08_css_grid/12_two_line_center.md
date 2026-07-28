# 两侧内容不等宽时保持居中

有时，即使两侧内容宽度不同，中间项目也必须位于容器的精确中心。

![A box centered within its parent](../../images/08_css_grid_12_01_a_box_that_is_horizontally_and_vertically_centered_within_its_parent.svg)

使用 `display: flex` 配合 `justify-content: space-between` 并不能保证这一点：中间项目会位于两个兄弟元素边缘之间的中心，而不一定是容器边缘之间的中心。

## 等宽的弹性侧轨道

```html
<header class="site-header">
  <a class="back" href="/">Back to projects</a>
  <strong class="brand">Atlas</strong>
  <button class="menu">Menu</button>
</header>

<style>
  .site-header {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    align-items: center;
    gap: 1rem;
  }

  .back {
    justify-self: start;
    min-width: 0;
  }

  .brand {
    grid-column: 2;
  }

  .menu {
    justify-self: end;
  }
</style>
```

第一、第三条轨道会平分剩余空间，因此由内容自动确定尺寸的中间轨道始终位于容器中心线上。`minmax(0, 1fr)` 允许侧轨道收缩，而不是把整个页头撑宽。

## 处理过长的侧边内容

数学上的居中无法创造不存在的空间。我们必须决定侧边内容如何让步：

```css
.site-header .back {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@media (width < 30rem) {
  .site-header {
    grid-template-columns: 1fr auto;
  }

  .site-header .brand {
    grid-column: 1;
    grid-row: 1;
    justify-self: start;
  }

  .site-header .back {
    display: none;
  }
}
```

在窄宽度下，同时保留所有标签并维持精确居中可能根本做不到。与其让项目互相覆盖，不如在响应式布局中改变结构。

## 叠加式替代方案

绝对定位也能让品牌独立居中：

```css
.site-header {
  position: relative;
  display: flex;
  justify-content: space-between;
}

.site-header .brand {
  position: absolute;
  inset-inline-start: 50%;
  translate: -50% 0;
}
```

这会让品牌脱离正常流，因此两侧内容可能从它下面穿过。当防碰撞和内在尺寸很重要时，应使用三轨道网格；只有明确处理重叠时，才使用叠加方案。
