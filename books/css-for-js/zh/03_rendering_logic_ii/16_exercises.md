# 溢出与粘性定位练习

每道练习都有明确目标和完整解答。请分别推理包含块、滚动容器与层叠上下文。

## 1. 带呼吸空间的粘性 header

创建一个满足以下要求的 header：

- 保留在常规流中；
- 粘在文档滚动口顶边下方 12px；
- 绘制在文章内容上方；
- 片段导航目标不会被它遮住。

```html
<header class="site-header">
  <a href="#main">Skip to article</a>
  <nav aria-label="Primary">
    <a href="/">Home</a>
    <a href="/archive">Archive</a>
  </nav>
</header>

<main id="main">
  <h1>Rendering notes</h1>
  <p>Long article content…</p>
</main>
```

<details>
<summary>解答</summary>

```css
:root {
  --header-offset: 12px;
  --header-height: 4rem;
}

html {
  scroll-padding-top:
    calc(var(--header-offset) + var(--header-height));
}

.site-header {
  position: sticky;
  top: var(--header-offset);
  z-index: 10;
  min-height: var(--header-height);
  background: white;
  box-shadow: 0 2px 12px rgb(0 0 0 / 0.12);
}

#main {
  scroll-margin-top:
    calc(var(--header-offset) + var(--header-height));
}
```

header 仍在常规流中，因此页面会保留它的原始空间。滚动间距单独处理导航，不与视觉定位混为一谈。

</details>

## 2. 排查完全无法移动的 sticky 盒子

粉色标记设置了 `position: sticky`，但无法跟随文档滚动。解释原因，并调整结构，让整个 header 粘住。

```html
<style>
  .page-header {
    position: relative;
    height: 48px;
    background: silver;
  }

  .marker {
    position: sticky;
    top: 0;
    width: 48px;
    height: 48px;
    background: hotpink;
  }

  main {
    min-height: 150vh;
  }
</style>

<header class="page-header">
  <div class="marker"></div>
</header>
<main>Long content…</main>
```

<details>
<summary>解答</summary>

标记的包含块是 48px 高的 header，而标记自身也是 48px 高，因此在包含块内没有移动距离。应把 sticky 放在真正需要保持可见的区域上：

```css
.page-header {
  position: sticky;
  top: 0;
  z-index: 1;
  min-height: 48px;
  background: silver;
}

.marker {
  width: 48px;
  height: 48px;
  background: hotpink;
}
```

单独把标记移到 header 外会改变文档语义。把粘性行为移动到 header 上，可以保留预期区域，并让它使用文档滚动上下文。

</details>

## 3. 横向裁剪，同时保留纵向装饰

圆形应在组件行内边缘被裁剪，但在组件上方和下方仍然可见。溢出区域中没有交互内容。

下面的声明无法按预期工作：

```css
.banner {
  overflow-x: hidden;
  overflow-y: visible;
}
```

请解释计算值，并写出不创建滚动容器的方案。

<details>
<summary>解答</summary>

因为 `hidden` 是可滚动的 overflow 值，另一条轴上的 `visible` 会计算为 `auto`。应改用两个不可滚动值：

```css
.banner {
  overflow-x: clip;
  overflow-y: visible;
}
```

如果组件还需要独立块格式化上下文，应显式添加：

```css
.banner {
  display: flow-root;
  overflow-x: clip;
  overflow-y: visible;
}
```

`flow-root` 提供格式化上下文，`clip` 提供不可滚动裁剪；它们解决不同问题。

</details>

## 4. 修复被 transform 捕获的 fixed 按钮

按钮应停在 viewport 右下角，但它会随滚动面板移动：

```html
<style>
  .panel {
    transform: translateX(0);
    height: 200px;
    overflow: auto;
  }

  .help {
    position: fixed;
    right: 24px;
    bottom: 24px;
  }
</style>

<section class="panel">
  <div style="height: 600px"></div>
  <button class="help" type="button">Help</button>
</section>
```

给出两种有效修复，并说明各自适用场景。

<details>
<summary>解答</summary>

transform 让 `.panel` 成为固定定位包含块。

方案 A：移除不必要的 transform：

```css
.panel {
  height: 200px;
  overflow: auto;
}
```

方案 B：把按钮 DOM 节点移到 `.panel` 外：

```html
<section class="panel">
  <div style="height: 600px"></div>
</section>
<button class="help" type="button">Help</button>
```

当 transform 没有实际用途时选择方案 A；当面板确实需要 transform，且按钮语义上是页面级控件时选择方案 B。在 React 中，只有 Portal 目标位于 `.panel` 外时，Portal 才能完成这种移动。

</details>

## 复查问题

对每个方案都指出：

1. 盒子的包含块；
2. 最近滚动容器与滚动口；
3. 它是否留在常规流中；
4. 它是否建立层叠上下文；
5. 被裁剪或聚焦的内容是否仍然可达。
