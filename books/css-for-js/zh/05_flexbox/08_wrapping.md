# Flex 换行

Flex 项目默认保持在一条线上，因为 `flex-wrap` 的初始值是 `nowrap`。项目会在允许的范围内收缩，无法继续收缩时就会溢出。设置 `flex-wrap: wrap` 后，容器可以创建更多 Flex 行。

```css
.cards {
  display: flex;
  flex-wrap: wrap;
}
```

`flex-flow` 可以同时设置方向与换行：

```css
.cards {
  display: flex;
  flex-flow: row wrap;
}
```

## 项目换行，盒子不会被拆开

普通行内布局中的文字可以分散到多个行盒中。Flex 项目不同：整个项目会移动到另一条 Flex 行。项目内部的内容仍可按照自身布局规则换行，但 Flexbox 不会把同一个项目拆到两条线上。

浏览器根据每个项目的外部假设主尺寸决定在哪里换行。因此，`flex-basis`、`width` 或 `height`、最小和最大约束、外边距以及间距都可能影响换行阈值。

```css
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.card {
  flex: 1 1 16rem;
}
```

每张卡片希望从 `16rem` 基准尺寸开始。如果当前行放不下另一张卡片和它前面的间距，这张卡片就会移到下一行。随后，项目只会在**自己所在的行内**增长或收缩。

各行相互独立会带来一个重要结果：最后一行的项目往往更少；如果 `flex-grow` 为正，它们可能比上面几行的项目更宽。Flexbox 不会在多行之间协调列轨道。如果重复列必须对齐，应使用 Grid。

## 多行之间的对齐

三个属性分别回答不同问题：

- `justify-content` 沿主轴分配**每一行内部**的项目；
- `align-items` 沿交叉轴对齐**项目所在行内部**的项目；
- `align-content` 沿容器交叉轴分配多条 Flex 行。

只有容器存在多行，而且交叉轴还有额外空间时，`align-content` 才会产生可见效果：

```css
.gallery {
  min-height: 30rem;
  display: flex;
  flex-wrap: wrap;
  align-content: center;
  gap: 1rem;
}
```

单行 Flex 容器没有可供 `align-content` 分配的多条行。如果多行容器的交叉轴尺寸恰好由各行决定，也不存在可分配的额外交叉轴空间。

`wrap-reverse` 会互换各行在交叉轴上的起点与终点。它只改变视觉布局，不改变文档顺序或键盘顺序，因此不应被用来修补错误的源代码顺序。

[MDN Flexbox 基础概念](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Basic_concepts#multi-line_flex_containers_with_flex-wrap)介绍了多行容器以及每条 Flex 行相互独立的特点。

## 练习：解构式薄饼布局

创建一组卡片：空间足够时位于同一行，空间不足时自动换行，并在每条行内增长以填满空间。列数变化不需要媒体查询。

```html
<main class="features">
  <article>
    <h2>Fast</h2>
    <p>Optimized for common tasks.</p>
  </article>
  <article>
    <h2>Clear</h2>
    <p>Every state has an explanation.</p>
  </article>
  <article>
    <h2>Flexible</h2>
    <p>Adapts to the available space.</p>
  </article>
</main>
```

```css
.features {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.features article {
  flex: 1 1 15rem;
}
```

这种模式常被称为[解构式薄饼布局](https://web.dev/articles/one-line-layouts#02_the_deconstructed_pancake_flex_grow_shrink_basewidth)：基准尺寸定义期望的最小列宽，换行决定列数，增长则填满每一行。

请在“能放两张卡片，第三张移到下一行”的宽度下测试，并判断最后一张卡片占满整行是否符合设计。如果每行都必须保持对应列宽，应把外层布局改为 Grid，而不要试图让相互独立的 Flex 行模拟共享轨道。
