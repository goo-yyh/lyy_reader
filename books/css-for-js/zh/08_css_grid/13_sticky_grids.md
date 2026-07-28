# 粘性网格

粘性侧栏是 Grid 与定位布局之间的协作问题。Grid 创建列，`position: sticky` 则让侧栏到达指定偏移后，在滚动区域内保持可见。

## 基础模式

```html
<div class="docs-layout">
  <aside class="table-of-contents">
    <nav aria-label="On this page">…</nav>
  </aside>
  <main>…long document…</main>
</div>
```

```css
.docs-layout {
  display: grid;
  grid-template-columns: minmax(12rem, 16rem) minmax(0, 1fr);
  gap: clamp(1.5rem, 4vw, 4rem);
  align-items: start;
}

.table-of-contents {
  position: sticky;
  inset-block-start: 1rem;
  max-block-size: calc(100dvh - 2rem);
  overflow: auto;
}
```

`align-items: start` 很重要。网格项目默认会沿块轴拉伸。如果侧栏被拉伸到与长正文同高，它在自己的网格区域里就没有可移动距离。在侧栏上单独设置 `align-self: start` 也能达到相同效果。

## sticky 相对于什么

粘性盒子受最近的相关滚动祖先和自身包含块约束。常见失败原因包括：

- 祖先设置了 `overflow: auto`、`scroll` 或 `hidden`，从而建立或裁剪了相关滚动区域；
- 粘性项目与滚动区域一样高，甚至更高；
- 没有指定 `top` 或 `inset-block-start` 等偏移；
- 被拉伸的网格项目没有移动范围；
- 包含块在页面结束前就已经结束。

当 sticky 看似失效时，应先检查祖先，而不是先修改 sticky 值。

## 滚动面板中的粘性页头

```html
<section class="panel">
  <header>Activity</header>
  <ol>
    <li>Build finished</li>
    <li>Review requested</li>
    <li>Deployment approved</li>
  </ol>
</section>
```

```css
.panel {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  max-block-size: 24rem;
  overflow: auto;
}

.panel header {
  position: sticky;
  inset-block-start: 0;
  z-index: 1;
  padding: 0.75rem;
  background: white;
}
```

这里的滚动容器是面板，而不是视口。背景色可以防止滚动内容从粘性页头下方透出来。

## 响应式回退

```css
@media (width < 48rem) {
  .docs-layout {
    grid-template-columns: 1fr;
  }

  .table-of-contents {
    position: static;
    max-block-size: none;
    overflow: visible;
  }
}
```

小屏上的粘性导航可能占用过多视口空间。让它回到正常流，通常是更清楚的设计。

## 测试完整移动范围

需要验证元素在以下阶段的行为：

1. 到达偏移位置之前；
2. 保持粘性期间；
3. 接近包含块底部时；
4. 放大文字且视口变矮时；
5. 自身内容也需要滚动时。

粘性定位并不是“延迟启动的固定定位”；它的开始和结束约束都来自周围布局。
