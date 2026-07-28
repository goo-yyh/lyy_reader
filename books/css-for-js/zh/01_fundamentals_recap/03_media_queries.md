# 媒体查询

Source: https://courses.joshwcomeau.com/css-for-js/00-recap/03-media-queries

Web 是一个覆盖面极广的平台：同一份 HTML 和 CSS，可能既要运行在 5 英寸的手机屏幕上，也要运行在 72 英寸的电视上！

为了适配不同形状和尺寸的屏幕，CSS 提供了 **媒体查询（media queries）**。它让我们可以在不同场景下应用不同的 CSS。

响应式设计是现代前端开发中非常重要的一部分，课程后面会深入讲解。现在，我们先把基础概念弄清楚。

媒体查询使用 `@media` 语法。你可以把它粗略理解成 JavaScript 里的 `if` 语句：

```js
// JavaScript
if (condition) {
  // Some JS that will run if the condition is met.
}
```

```css
/* CSS */
@media (condition) {
  /* Some CSS that'll run if the condition is met. */
}
```

来看一个例子：

```html
<style>
  @media (max-width: 300px) {
    .thing {
      font-weight: bold;
      text-align: center;
      background: peachpuff;
    }
  }
</style>

<p class="thing">
  Hello there!
</p>
```

在这个例子中，条件是 `max-width: 300px`。如果窗口宽度在 0px 到 300px 之间，就会应用媒体查询内部的 CSS。

默认情况下，你应该会看到普通的黑色文本，因为窗口通常会宽于 300px。你可以调整 “Result” 区域的大小，观察样式何时生效：

> 视频已跳过。

（抱歉，移动端用户，这个演示只能在桌面电脑上使用。）

> **关于这些 playground**
>
> 通常来说，如果想测试媒体查询，你需要调整整个浏览器窗口的大小。那为什么在 playground 里，我们只调整白色预览区域的宽度，就能触发媒体查询呢？
>
> 这个 playground 使用了 *iframe*。iframe 是嵌入在主 HTML 文档里的另一个 HTML 文档，也就是页面中的页面。
>
> 当你调整代码区和预览区之间的分隔线时，实际调整的是这个嵌入文档的尺寸。媒体查询是在这个内部页面的上下文里执行的。

## 隐藏内容

根据屏幕尺寸显示不同的界面，是媒体查询的常见用途。

在下面这个演示中，同一时间只会显示其中一个 HTML 元素：

```html
<style>
  .large-screens {
    display: none;
  }

  @media (min-width: 300px) {
    .large-screens {
      display: block;
    }
    .small-screens {
      display: none;
    }
  }
</style>

<div class="large-screens">
  I only show up on large screens.
</div>
<div class="small-screens">
  Meanwhile, you'll only see me on small ones.
</div>
```

`display: none` 是一条会把元素从渲染流程中移除的声明；效果就像这个元素不存在一样。默认情况下，我们会隐藏带有 `large-screens` 类名的元素。

不过，如果窗口宽度至少为 300px，我们就会应用一些覆盖样式：显示 `large-screens` 元素，并隐藏 `small-screens` 元素。

这种做法适合那些只应该在特定设备尺寸下出现的 UI。例如，一个网站在桌面端可能显示一排导航链接，而在移动端只显示汉堡菜单图标。

## 有效条件

在括号里，我们通常使用 `max-width` 为小屏幕添加样式，或使用 `min-width` 为更大的屏幕添加样式。

它的语法看起来很像声明语法，尤其是 `max-width: 1023px` 本身就是一条有效的 CSS 声明！不过这很容易误导我们；在媒体查询中，`max-width` 是一个 “媒体特性（media feature）”，而不是 CSS 属性。它们只是刚好同名。

并不是所有 CSS 属性都有对应的媒体特性。比如，下面这段代码就是无效的：

```css
/* 🚫 Not valid, since `font-size` can't be queried */
@media (font-size: 32px) {

}
```

## 嵌套媒体查询

过去，我们处理媒体查询的典型方式，是为每个断点分别写一块 CSS。常见的样式表结构大概是这样：

```css
/* Default (desktop) styles */
.wrapper {
  /* ... */
}
.title {
  /* ... */
}
.hero-image {
  /* ... */
}

/* Tablet styles */
@media (max-width: 768px) {
  .wrapper {
    /* ... */
  }
  .title {
    /* ... */
  }
  .hero-image {
    /* ... */
  }
}

/* Mobile styles */
@media (max-width: 440px) {
  .wrapper {
    /* ... */
  }
  .title {
    /* ... */
  }
  .hero-image {
    /* ... */
  }
}
```

这种组织方式一直让我觉得有点别扭。相比按设备类型分组，我更希望把某个元素的所有样式都放在同一个位置。使用 React 这类基于组件的框架时，这一点 *尤其* 有价值，课程后面会看到原因。

如果我们可以这样写，是不是会更好？

```css
.wrapper {
  /* Default (desktop) styles here */

  @media (max-width: 768px) {
    /* Tablet styles */
  }

  @media (max-width: 440px) {
    /* Mobile styles */
  }
}
```

这样一来，不需要把三个 `.wrapper` 规则分散到三段 CSS 里，而是把媒体查询 *嵌套* 在同一个 `.wrapper` 规则内部。舒服多了！

我刚发布这门课程时，这还不是合法 CSS。我们需要借助 Sass/Less 这样的 CSS 预处理器，把这段代码转换成前面那种浏览器能理解的顶层结构。

**幸运的是，CSS 现在已经正式支持嵌套了！** 在我写下这次更新时，也就是 2025 年 12 月，所有主流浏览器都已经支持嵌套，不过[总支持率仍然略低于 90%](https://caniuse.com/css-nesting)。

下面是一个完整例子，展示如何嵌套媒体查询：

```html
<style>
  .large-screens {
    display: none;
    
    @media (min-width: 300px) {
      display: block;
    }
  }

  .small-screens {
    @media (min-width: 300px) {
      display: none;
    }
  }
</style>

<div class="large-screens">
  I only show up on large screens.
</div>
<div class="small-screens">
  Meanwhile, you'll only see me on small ones.
</div>
```

我更喜欢这种写法！

这门课程的大部分内容是在 CSS 嵌套广泛可用之前制作的；即使到了今天（2025 年 12 月），我仍然认为使用预处理器或其他工具把嵌套样式“拍平”是个好主意，这样可以确保我们的作品能在更大比例的用户浏览器中正常显示。课程后面会详细讲解预处理器。
