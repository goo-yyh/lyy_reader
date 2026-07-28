# Grid 的易错行为

只要看清格式化与尺寸规则，Grid 的行为其实很一致。下面这些现象之所以容易让人意外，是因为它们不同于块布局。

## 外边距不会折叠

相邻网格项目的外边距会分别保留：

```css
.stack {
  display: grid;
}

.stack > * {
  margin-block: 1rem;
}
```

项目之间会出现 `2rem` 空间，而不是 `1rem`。网格项目之间应优先用 `gap`：

```css
.stack {
  display: grid;
  gap: 1rem;
}

.stack > * {
  margin: 0;
}
```

## 裸文本会成为匿名项目

```html
<div class="grid">
  Unwrapped text
  <span>A selectable item</span>
</div>
```

这段文本会被包进匿名网格项目。它会参与自动放置，但没有可以设置 `grid-column` 的元素。应该显式包裹有意义的文本。

只包含空白的文本节点不会被渲染成网格项目。

## z-index 可用于静态定位的网格项目

网格项目可以重叠。即使项目没有定位，只要 `z-index` 不是 `auto`，也会为它创建堆叠上下文：

```html
<div class="cover">
  <img src="landscape.jpg" alt="" />
  <h1>Field Notes</h1>
</div>

<style>
  .cover {
    display: grid;
  }

  .cover > * {
    grid-area: 1 / 1;
  }

  .cover h1 {
    place-self: end start;
    z-index: 1;
  }
</style>
```

应有意识地使用 `z-index`；每个非 `auto` 值都会为该项目建立新的堆叠上下文。

## fr 行需要确定的可分配空间

```html
<section class="panel">
  <header>Header</header>
  <main>Content</main>
</section>

<style>
  .panel {
    display: grid;
    grid-template-rows: 1fr 1fr;
  }
</style>
```

当容器高度为自动值时，并没有预先确定的剩余块空间可以分配。弹性行因此会受内容影响，看起来不一定是两个相等的半区。

如果等高行必须划分已知高度，应给容器确定尺寸：

```css
.panel {
  display: grid;
  grid-template-rows: repeat(2, minmax(0, 1fr));
  height: 24rem;
}
```

如果真实需求只是让内容行等高，也可以谨慎使用 `grid-auto-rows: 1fr`：最大的内容贡献可能决定弹性行尺寸，所有生成行都可能变得同样高。

## 百分比同样需要确定参照

百分比行尺寸需要根据确定的网格容器块尺寸解析。如果该尺寸不确定，百分比轨道在尺寸计算期间可能表现为 `auto`，并在百分比最终解析后溢出。

文档内容应优先使用由内容决定的行。只有容器确实拥有已知块尺寸时，例如应用面板中，才使用百分比行或弹性行。

## 隐式轨道模式会循环

```css
.grid {
  grid-auto-rows: 2rem 4rem 6rem;
}
```

第四条隐式行会重新使用 `2rem`。如果定位在显式网格起点一侧创建隐式轨道，模式也会向前扩展；模式方向很重要时，应使用网格叠加层检查。

## 负数网格线止于显式网格

`grid-column: 1 / -1` 跨越的是显式网格。如果外部还存在隐式列，`-1` 不会移动到最外侧隐式边缘。

应该显式定义所需边界，或在了解隐式结构后定位项目。不要把 `-1` 理解为“网格碰巧拥有的最后一条线”。

## 替换元素保留内在行为

图片不一定像普通 `div` 那样拉伸。应该明确设置媒体规则：

```css
.card img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

只有网格区域确实有预期高度时才使用 `height: 100%`。否则应优先用 `height: auto`，在不裁剪的情况下保留图片纵横比。

这些并非浏览器怪招，而是 Grid 的项目、对齐和轨道尺寸规则的直接结果。
