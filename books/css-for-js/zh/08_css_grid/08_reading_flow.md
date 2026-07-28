# 读取流程

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/08.01-reading-flow

在过去的几段课中,我们看到了几种不同的方式,儿童可以被放在网格内:

- 使用一个命名区域(例如:
  
  网格区域: 页眉
  
  )
- 使用行/列任务(例如:
  
  网格栏: 2 / 4
  
  )
- 使用自动放置(例如)
  
  网格自动流量:行密度
  
  )

所有这些选择都有可能导致网格儿童的排列顺序: *doesn’t* 匹配其顺序 DOM. 无法保证要素在 HTML 标记将匹配屏幕上的视觉顺序。

这对大多数用户来说并不是个问题, 但让我们考虑这如何影响使用键盘导航的人。 **Try tabbing between the buttons below:**

以下是你应该看到的:

键盘用户期望标签导航遵循逻辑序列,从左到右,从上到下. 在此情况下,我认为制表顺序应该是D → C → A → B,而是按照加价中指定的顺序:

```html
<button class="btn one">A</button>
<button class="btn two">B</button>
<button class="btn three">C</button>
<button class="btn four">D</button>
```

像这样的焦点跳遍了各地 简直让人迷惑不解 对于鼠标用户来说,一个粗略的类比是如果滚动部分页面方向相反。

在这种情况下,解决办法相当简单:我们可以重新安排 DOM 节点可以匹配视觉顺序。 情况如下:

```html
<!-- ✂️ Styles have been moved to /styles.css -->

<div class="wrapper">
  <!-- 👇 Rearranged DOM nodes: -->
  <button class="btn four">D</button>
  <button class="btn three">C</button>
  <button class="btn one">A</button>
  <button class="btn two">B</button>
</div>
```

但是,如果我们 *can’t* 通过重新安排 DOM 节点?

例如,假设我们有一个响应性设计,根据视图大小改变布局:

```html
<style>
  /*
    On mobile, all three children stack vertically:
  */
  .wrapper {
    display: grid;
    grid-template-areas:
      'header'
      'sidebar'
      'main-content';
    grid-template-columns: 1fr;
    grid-template-rows: 80px 1fr 1fr;
  }
  
  /* On desktop, the layout shifts: */
  @media (min-width: 450px) {
    .wrapper {
      grid-template-areas:
        'sidebar header'
        'sidebar main-content';
      grid-template-columns: 250px 1fr;
      grid-template-rows: 80px 1fr;
    }
  }

  aside {
    grid-area: sidebar;
  }
  header {
    grid-area: header;
  }
  main {
    grid-area: main-content;
  }
</style>
<div class="wrapper">
  <aside>Aside</aside>
  <header>Header</header>
  <main>Main</main>
</div>
```

在更大的屏幕上, `<aside>` 在视觉顺序中第一, 但是在较小的屏幕上, `<header>` 先来 我们无法匹配 DOM 命令到视觉命令,因为视觉命令根据窗口宽度而改变。

这里还有一个例子:如果我们设定 `grid-auto-flow: row dense`? 。 。 。 正如我们在上一节课的结尾所看到的那样,这个声明将促使网格算法重新排列网格子以避免漏洞,动态地改变视觉秩序.

有很多情况 CSS Grid 当它只是 *not practical* 以确保 DOM 命令匹配网格子的视觉顺序。 **Fortunately, a modern CSS feature offers a solution to this long-standing problem.**

那个 `reading-flow` CSS 属性允许我们推翻默认的标签顺序,而使用可视命令。 看看这个:

```html
<style>
  .wrapper {
    display: grid;
    /* 👇 The magic property 👇 */
    reading-flow: grid-rows;
  }
  
  /* ✂️ Styles have been moved to /styles.css */
</style>

<div class="wrapper">
  <!-- Back to the original problematic order: -->
  <button class="btn one">A</button>
  <button class="btn two">B</button>
  <button class="btn three">C</button>
  <button class="btn four">D</button>
</div>
```

如果你正在使用一个支持的浏览器,你现在应该看到焦点按正确的顺序排列:D~C~A~B.

在这个例子中, `reading-flow` 改为: `grid-rows`,从左到右通过每行,从上行到下行。 此财产尊重 `writing-mode`,因此水平顺序会用右向左语言翻转。

我们也可以用这房子 Flexbox 设置为 `flex-visual`我们甚至可以建立我们的 *own* 设置为 `source-order` 适用a `reading-order` 每个孩子的整数。 *

也就是说, `reading-flow` 让我们选择在穿越时如何命令元素。 这适用于制表命令,但也会影响诸如为屏幕阅读器宣布内容的顺序等. 到目前为止,辅助技术依赖 *exclusively* 编辑 DOM 命令,基于 HTML 标记,当真正的这种关切应该由演示层处理时, CSS.

你可以多学点 `reading-flow` 以及相关 `reading-order` 迪·张和瑞秋·安德鲁的这篇精彩文章:

- 使用 CSS 逻辑顺序焦点导航的读取流程

> 浏览器支持
>
> 截至2025年12月 `reading-flow` 只在Chrome、Edge和Opera中支持。 它就坐着 [around 71%](https://caniuse.com/wf-reading-flow) 有轨浏览器
>
> 这个 *feels* 因此我希望浏览器的支持在明年左右会有相当的改善。
>
> 同时,还是个好主意, DOM 如果可能,请按目视顺序排列。 如果有的话 *can’t* 留着 DOM 与视觉秩序同步 `reading-flow` 是一个巨大的渐进式增强。
