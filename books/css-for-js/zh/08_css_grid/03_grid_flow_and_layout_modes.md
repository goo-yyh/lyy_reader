# 网格流与布局模式

`display: grid` 会改变一个元素布置其直接子元素的方式：

```css
.container {
  display: grid;
}
```

该元素在父布局中仍像普通块级盒子一样参与布局；但在其内部，处于正常流的直接子元素会成为网格项目。

## 网格内部发生了什么

网格项目会被“块化”：内联子元素在放置时会表现为网格级盒子。浮动和 `clear` 不再移动网格项目，`vertical-align` 也不能对齐它们。

每个普通网格项目都会为自己的内容建立独立格式化上下文。这种隔离有几个实际影响：

- 相邻网格项目的外边距不会折叠；
- 网格项目的后代不会自动加入父网格；
- 子元素溢出可能影响项目的内在尺寸，进而影响轨道尺寸。

```html
<div class="gallery">
  <article>
    <h2>First card</h2>
    <p>This paragraph is laid out inside the article.</p>
  </article>
  <article>
    <h2>Second card</h2>
    <p>The articles, not their descendants, are gallery grid items.</p>
  </article>
</div>

<style>
  .gallery {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }
</style>
```

网格容器中的裸文本会被包在匿名网格项目中。由于没有可选择的元素，我们无法直接设置它的位置或样式。因此，应该用元素包裹有意义的文本。

## 自动放置

没有显式位置的项目会进入自动放置算法。默认是按行推进：从行内起点到终点填满一行，再创建下一行。

```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-flow: row;
}
```

`grid-auto-flow: column` 会改变主要搜索方向。网格会先填充每一列的各行，并按需创建隐式列；如果需要确定的行数，应同时定义 `grid-template-rows`。

```css
.shelf {
  display: grid;
  grid-template-rows: repeat(2, 6rem);
  grid-auto-flow: column;
  grid-auto-columns: 10rem;
}
```

加入 `dense` 后，算法可以回填前方空位：

```css
.mosaic {
  grid-auto-flow: row dense;
}
```

密集放置可能让后面的项目在视觉上出现在前面。它只适合顺序无关的内容，例如装饰性拼贴；不要用于步骤、消息、搜索结果或可用键盘操作的控件。

## 显式放置与自动增长

显式放置和自动放置可以共存。只定位特殊项目，其余项目继续自动排列：

```css
.featured {
  grid-column: span 2;
}
```

如果当前行没有连续两个单元格可用，自动放置游标会继续向后搜索并创建隐式行，而不会覆盖已占据的单元格。

## 检查不可见的结构

浏览器开发者工具中的网格叠加层可以显示：

- 显式与隐式网格线编号；
- 命名网格线与命名区域；
- 轨道尺寸和间距；
- 所选项目占据的区域。

叠加层用于验证心智模型，而不是取代它。如果项目出现在意外位置，应先判断原因是显式定位、自动放置顺序、跨轨道设置，还是意外生成的隐式轨道。
