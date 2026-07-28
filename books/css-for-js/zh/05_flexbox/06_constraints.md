# 尺寸约束

增长和收缩因子表达偏好，最小和最大尺寸则建立 Flex 算法必须遵守的边界。

在 Flex 行中，最常见的约束是 `min-width` 和 `max-width`；在 Flex 列中则是 `min-height` 和 `max-height`。`min-inline-size`、`max-inline-size` 等逻辑属性可以在不同书写模式下表达同一意图。

## 约束如何参与算法

浏览器先计算 Flex 基准尺寸，再应用最小和最大约束形成假设主尺寸；伸缩过程中，项目到达约束后会被冻结。

```css
.rail {
  flex: 1 1 15rem;
  min-width: 9rem;
  max-width: 18rem;
}
```

这条侧栏希望从 `15rem` 开始，可以增长或收缩，但最终不能小于 `9rem`，也不能大于 `18rem`。

约束可以打破比例。三个 `flex-grow` 因子相同的项目，在其中一个到达 `max-width` 后不会继续等宽；剩余正自由空间会重新分给仍能增长的兄弟项目。

## min-width: auto 陷阱

在 Flex 行中，如果项目的溢出方式不可滚动，初始的 `min-width: auto` 往往会得到基于内容的最小尺寸。它可以保护内容可读性，却也可能让嵌套区域意外溢出：

```html
<section class="shell">
  <aside class="sidebar">Filters</aside>
  <main class="results">
    <p class="long-value">order-2026-07-28-with-a-very-long-unbroken-identifier</p>
  </main>
</section>
```

```css
.shell {
  display: flex;
}

.sidebar {
  flex: 0 0 12rem;
}

.results {
  flex: 1 1 0;
  min-width: 0;
}

.long-value {
  overflow-wrap: anywhere;
}
```

`min-width: 0` 允许 `.results` 小于基于内容的自动最小尺寸；`overflow-wrap` 再规定文字如何处理。两条声明解决的是不同层次的问题。

在 Flex 列中，如果某个可滚动子元素需要小于内容高度，对应修复通常是在这个子元素上设置 `min-height: 0`。

规范细节可查阅 [CSS Flexbox 规范的自动最小尺寸章节](https://www.w3.org/TR/css-flexbox-1/#min-size-auto)。

## 练习一：带上限的侧边栏布局

要求如下：

- 容器比内容更宽时，让整组内容居中；
- 导航占一份，主内容占两份；
- 导航最大为 `9.375rem`；
- 主内容最大为 `31.25rem`。

```html
<div class="layout">
  <nav aria-label="Sections">Navigation</nav>
  <main>Main content</main>
</div>
```

```css
.layout {
  display: flex;
  justify-content: center;
}

.layout nav {
  flex: 1 1 0;
  min-width: 0;
  max-width: 9.375rem;
}

.layout main {
  flex: 2 1 0;
  min-width: 0;
  max-width: 31.25rem;
}
```

零基准尺寸让正自由空间按 1:2 分配。任一项目到达最大值后，多余空间会留在整组内容外部，`justify-content: center` 则让受限后的项目组保持居中。

## 练习二：三栏应用外壳

创建两条相等的侧栏：它们希望保持 `15.625rem`，不能窄于 `9.375rem`，并且比主栏更积极地让出空间。在 `43.75rem` 以下隐藏主导航。

```html
<div class="app-shell">
  <nav class="rail primary-nav" aria-label="Primary">
    Navigation
  </nav>
  <main class="feed">Feed</main>
  <aside class="rail" aria-label="Contacts">
    Contacts
  </aside>
</div>
```

```css
.app-shell {
  display: flex;
  justify-content: center;
}

.rail {
  flex: 1 3 15.625rem;
  min-width: 9.375rem;
  max-width: 15.625rem;
}

.feed {
  flex: 2 1 31.25rem;
  min-width: 0;
  max-width: 50rem;
}

@media (max-width: 43.75rem) {
  .primary-nav {
    display: none;
  }
}
```

两条侧栏使用相同声明，因此只要内容没有引入不同约束，它们就会保持等宽。更大的收缩因子让它们承担更多负自由空间。由于缩放后的收缩因子还包含各自的基准尺寸，“因子大三倍”并不意味着所有布局中都会“恰好少掉三倍像素”。

侧栏到达最小值后会被冻结，剩余缺口随即重新计算。导航被隐藏后不再参与布局，其余两栏会再次解析空间。

如果设计确实需要切换布局模式，不要用极端因子代替断点。比例表达相对优先级，媒体查询或容器查询表达离散布局状态。
