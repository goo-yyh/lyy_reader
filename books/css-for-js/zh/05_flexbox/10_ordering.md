# 项目顺序

Flex 项目最初遵循源代码顺序。Flexbox 可以改变视觉顺序，却不会重写文档顺序、朗读顺序或连续键盘导航顺序。

这一区别构成了本节最重要的原则：**先在源代码中建立合理顺序**。

## 反向排列

`row-reverse` 和 `column-reverse` 会互换主轴的起点与终点：

```css
.items {
  display: flex;
  flex-direction: row-reverse;
}
```

在从左到右的水平书写模式中，反向 Flex 行从右侧开始。在从右到左的文档中，物理结果又会不同，因为 `row` 本身已经沿相反的行内方向延伸。

反向排列改变的不只是盒子的显示先后，也会改变哪一侧是主轴起点。因此，`justify-content: flex-start` 会跟随新的起点。

不要把反向方向和额外对齐声明组合起来，只为模拟任意项目排列。如果目标顺序具有真实含义，应修正 HTML。

## order 属性

每个 Flex 项目的初始值都是 `order: 0`。项目会按照整数值从小到大进入不同顺序组；值相同的项目仍保留源代码顺序：

```css
.featured {
  order: -1;
}

.deferred {
  order: 2;
}
```

`order` 会改变视觉布局和经过排序修正的绘制顺序，但不会改变：

- DOM 顺序；
- 屏幕阅读器的朗读顺序；
- 连续焦点顺序；
- 复制粘贴以及许多非视觉表示。

因此，如果对交互项目进行视觉重排，键盘用户可能看到焦点在页面中来回跳跃。Flexbox 规范明确警告：不要用 `order` 或反向方向代替正确的源代码顺序。

只有当底层顺序怎样排列都同样合理时，例如移动纯装饰徽标，或者已经测试并接受所有呈现方式的后果时，才应使用视觉重排。

[MDN Flex 项目排序指南](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Ordering_items)演示了源代码顺序与视觉顺序脱节的情况。

## wrap-reverse

`flex-wrap: wrap-reverse` 会互换 Flex 行堆叠时采用的交叉轴起点与终点。它不会反转每一行内的项目，也不会改变源代码顺序。

和其他视觉重排工具一样，它应表达视觉选择，而不是修补语义。

## 练习：文章目录

设计要求正文位于左侧，文章目录位于右侧：

![左侧为文章内容、右侧为文章目录的布局](../../images/05_flexbox_10_01_a_screenshot_of_a_common_blog_post_layout_with_the_contents_on_the_left_and_a_table_of_contents_on_the_right.png)

如果目录用于帮助用户尽早导航，应在 HTML 中把它放到正文之前：

```html
<div class="article-layout">
  <aside>
    <nav aria-labelledby="toc-heading">
      <h2 id="toc-heading">Table of Contents</h2>
      <ol>
        <li><a href="#one">Heading One</a></li>
        <li><a href="#two">Heading Two</a></li>
        <li><a href="#three">Heading Three</a></li>
      </ol>
    </nav>
  </aside>

  <main>
    <h1>Article title</h1>
    <h2 id="one">Heading One</h2>
    <p>Article content.</p>
    <h2 id="two">Heading Two</h2>
    <p>More article content.</p>
    <h2 id="three">Heading Three</h2>
    <p>Final article content.</p>
  </main>
</div>
```

```css
.article-layout {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.article-layout main {
  min-width: 0;
}

.article-layout aside {
  flex: none;
}

@media (min-width: 48rem) {
  .article-layout {
    flex-direction: row-reverse;
    align-items: flex-start;
  }

  .article-layout main {
    flex: 1 1 auto;
  }

  .article-layout aside {
    flex: 0 0 14rem;
  }
}
```

在窄屏上，源代码和视觉顺序都先显示目录。在宽屏上，`row-reverse` 把源代码中的第一个项目放到右侧，从而得到图中的设计。

这套方案会有意制造桌面端的不一致：键盘焦点从右侧目录开始，再移到左侧正文。与把目录放在左侧相比，这可能更难理解。CSS 无法同时保留目录在右侧的视觉位置和与之吻合的从左到右源代码顺序。应把它当成产品决策，用键盘和辅助技术测试；如果这种不一致造成困扰，就应修改视觉设计。
