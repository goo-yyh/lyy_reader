# 管理溢出

网格溢出通常不是因为 `fr` 失效，而是某项最小尺寸约束阻止了轨道或项目继续收缩。

## 为什么弹性轨道仍会溢出

当 `1fr` 位于 `minmax()` 外部时，它相当于带自动最小值的弹性最大值。这个最小值通常受轨道内项目的 `min-content` 贡献影响。

```html
<div class="layout">
  <main>
    <pre>an_extremely_long_unbroken_line_of_code...</pre>
  </main>
  <aside>Inspector</aside>
</div>

<style>
  .layout {
    display: grid;
    grid-template-columns: 1fr 16rem;
    gap: 1rem;
  }
</style>
```

代码长行的 `min-content` 宽度可能迫使第一条轨道超过可用空间。

## 修复轨道最小值

```css
.layout {
  grid-template-columns: minmax(0, 1fr) 16rem;
}
```

`minmax(0, 1fr)` 表示轨道可以先缩小到零，再分得自由空间。它移除了轨道级自动最小值。

这是一项尺寸决策，并不意味着隐藏内容。很宽的后代现在可能从网格项目中溢出，因此下一步是把溢出交给正确的所有者。

## 修复项目最小值

网格项目默认拥有 `min-width: auto` 和 `min-height: auto`。在特定条件下，实际使用的自动最小值会基于内容。

```css
.layout > main {
  min-width: 0;
}
```

这表示网格项目可以比自身内容更窄。在块轴上，有限高度网格中的滚动项目通常还需要 `min-height: 0`。

```css
.app {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  height: 100dvh;
}

.app main {
  min-height: 0;
  overflow: auto;
}
```

轨道修复与项目修复处理的是不同约束。在可复用布局中同时使用二者，可以把意图表达得更明确。

## 把溢出交给真正拥有它的内容

```css
.layout pre {
  max-width: 100%;
  overflow-x: auto;
}
```

代码示例确实比阅读区域更宽，因此应该自己拥有横向滚动条。如果把 `overflow-x: auto` 放到整个页面上，无关内容也会滚动，而且问题来源会被隐藏。

对于可以换行的文本，应允许断行：

```css
.user-content {
  overflow-wrap: anywhere;
}
```

应根据内容选择换行还是滚动。代码、表格和时间线通常需要局部滚动；正文和用户生成的标识符通常可以换行。

## 横向媒体架

有时溢出是刻意设计：

```html
<section class="shelf" aria-label="Recent projects">
  <article>Project A</article>
  <article>Project B</article>
  <article>Project C</article>
  <article>Project D</article>
</section>
```

```css
.shelf {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: min(85%, 18rem);
  gap: 1rem;
  overflow-x: auto;
  overscroll-behavior-inline: contain;
  scroll-snap-type: inline proximity;
}

.shelf > * {
  scroll-snap-align: start;
}
```

媒体架拥有自己的溢出，每条自动创建的列也有一份会感知容器的固定轨道尺寸。这是有意的横向浏览，而不是意外把页面撑宽。

## 先诊断，再打补丁

页面意外变宽时：

1. 找到右边缘超出包含块的元素。
2. 检查网格计算后的轨道尺寸。
3. 查找不可断行内容、替换元素、固定宽度和 `white-space: nowrap`。
4. 判断拒绝收缩的是轨道、网格项目，还是后代。
5. 决定内容应该换行、裁剪还是滚动。

不要全局设置 `overflow-x: hidden`。它可能隐藏焦点环、浮层和真正的错误，却没有改变尺寸约束。

## 可靠的两列模式

```css
.page {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(12rem, 18rem);
  gap: clamp(1rem, 3vw, 2rem);
}

.page > main,
.page > aside {
  min-width: 0;
}

.page :is(img, svg, iframe) {
  max-width: 100%;
}

.page :is(pre, .data-table-wrapper) {
  overflow-x: auto;
}
```

这个模式定义了可收缩的轨道与项目，约束普通媒体，并把真正的宽内容交给局部滚动器。
