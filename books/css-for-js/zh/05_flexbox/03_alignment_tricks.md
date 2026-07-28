# 对齐技巧

Flexbox 提供了多种对齐工具，分别解决不同问题。选择前应先判断：这项关系属于整个项目组、某一个项目，还是两组项目之间的剩余空间。

## 基线对齐

居中对齐比较的是项目盒子：

![穿过标志与导航文字中心的参考线](../../images/05_flexbox_03_01_a_line_drawn_through_the_playground_above_shows_center_alignment.png)

相邻文字字号不同时，盒子在几何上居中，文字看起来却可能高低不齐。基线对齐比较的是排版文字时使用的基线：

![穿过共同文字基线的参考线](../../images/05_flexbox_03_02_a_line_drawn_through_the_playground_above_shows_center_alignment.png)

```html
<header class="site-header">
  <a class="logo" href="/">Tommy's</a>
  <nav class="links" aria-label="Primary">
    <a href="/">Home</a>
    <a href="/browse">Browse</a>
  </nav>
</header>
```

```css
.site-header {
  display: flex;
  align-items: baseline;
  gap: 2rem;
}

.logo {
  font-size: 2rem;
  font-weight: 700;
}

.links {
  display: flex;
  gap: 1rem;
}
```

设置 `align-items: baseline` 后，各 Flex 项目的第一条基线会相互对齐。项目的基线可以来自后代元素中的文字；如果项目没有可用基线，浏览器会根据它的盒子合成一条基线。

表单控件和自定义字体的度量可能因平台而异。应使用真实控件与字体，测试空值状态、缩放级别和需要支持的浏览器，而不要假设所有盒子都能自然共享理想基线。

## 让基线对齐的整组内容居中

有时，整组内容需要位于较高区域的中央，而组内成员仍要按基线对齐：

![在较高页头内居中的标志和导航，组内文字按基线对齐](../../images/05_flexbox_03_05_a_screenshot_showing_a_logo_and_navigation_which_are_baseline_aligned_but_then_centered_within_a_larger_container.png)

这时可以使用两层布局。外层容器负责让整组内容居中，内层容器负责对齐文字：

```html
<header class="header-shell">
  <nav class="primary-nav" aria-label="Primary">
    <a class="logo" href="/">Tommy's</a>
    <a href="/">Home</a>
    <a href="/browse">Browse</a>
  </nav>
</header>
```

```css
.header-shell {
  min-height: 6rem;
  display: flex;
  align-items: center;
}

.primary-nav {
  width: 100%;
  display: flex;
  align-items: baseline;
  justify-content: space-evenly;
}

.logo {
  font-size: 2rem;
  font-weight: 700;
}
```

同一个容器无法让同一批项目在同一条轴线上同时采用 `center` 和 `baseline`。嵌套容器可以建立两层独立的对齐关系。

标题元素应表达文档标题，而不是只用来获得更大字号。每页重复出现的网站标志通常适合作为首页链接；页面真正的标题应描述当前页面。

## 用 align-self 覆盖单个项目

`align-self` 可以让某个 Flex 项目覆盖容器提供的交叉轴对齐方式：

```html
<section class="account-actions">
  <a class="back-link" href="/dashboard">← Go back</a>
  <a href="/account">View account</a>
  <a href="/transfer">Make a transfer</a>
  <a href="/loan">Request a loan</a>
</section>
```

```css
.account-actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}

.back-link {
  align-self: flex-start;
}
```

`align-self: auto` 的初始值会采用容器的 `align-items` 值。为它显式设置 `flex-start` 等值，就会替换所选项目的默认对齐方式。

## Flexbox 为什么没有 justify-self

Flexbox 会在主轴上为整组项目分配自由空间。逐项目的 `justify-self` 会与这项整组计算冲突，因此它在 Flexbox 中不起作用。

如果要在主轴上分开一个项目或一组项目，自动外边距通常是最直接的工具：

```css
.toolbar {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.account-menu {
  margin-inline-start: auto;
}
```

自动外边距会先吸收主轴上的可用空间，之后 `justify-content` 才处理剩余空间。增长、收缩、嵌套分组以及某些场景下的 Grid 可以解决其他主轴需求，但不存在一个适用于所有问题的替代方案。

## 练习

构建一个包含标志、三个导航链接和账户按钮的工具栏。让文字基线对齐，相邻项目之间至少保留 `1rem`，并在不改变 HTML 顺序的前提下把账户按钮推到逻辑终点。随后把文档切换为从右到左的方向，确认逻辑自动外边距会把账户按钮移到正确一侧。
