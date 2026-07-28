# 媒体查询

Web 是一个覆盖面极广的平台：同一份 HTML 和 CSS，可能既要运行在 5 英寸的手机屏幕上，也要运行在 72 英寸的电视上！

为了适配不同形状和尺寸的屏幕，CSS 提供了 **媒体查询（media queries）**。它让我们可以在不同场景下应用不同的 CSS。

响应式设计的目标，是让界面在不同视口、输入方式、用户偏好和输出媒介下都保持可用。本节先从最常见的视口宽度查询开始。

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

默认情况下，宽于 300px 的视口会显示普通黑色文本。调整浏览器视口，让它跨过 300px 边界，即可观察条件样式。

> **iframe 中的媒体查询**
>
> iframe 是带有自身视口的嵌入式 HTML 文档。iframe 样式表中的媒体查询响应 iframe 视口，而不是外层页面尺寸。因此，调整嵌入预览的大小就能触发其中的媒体查询，无需改变整个浏览器窗口。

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

把每个断点放进独立区块，可能会让同一个组件的样式散落在整份样式表中。原生嵌套提供了另一种组织方式：把组件的默认规则和条件规则放在一起。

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

这样就不用把三个 `.wrapper` 规则分散在不同位置，而是把媒体查询 *嵌套* 在同一个 `.wrapper` 规则里。

这种模式过去需要 Sass 或 Less 等预处理器。原生 CSS 现在已经支持嵌套样式规则和嵌套条件 at-rule，包括 `@media`。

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

嵌套可以把组件的基础规则和条件规则放在一起。请根据产品的浏览器目标决定是否直接使用；如果需要兼容旧浏览器，构建工具可以把嵌套规则展开。原生嵌套并不等同于所有 Sass 功能，例如它不能用 `&__child` 拼接选择器文本。
