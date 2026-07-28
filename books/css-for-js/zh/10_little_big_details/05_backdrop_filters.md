# 后投放过滤器

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/01.03-backdrop-filters

那个 `filter` 属性将应用 SVG 过滤到选中的元素, 但是如果我们想要模糊一切 。 *behind* 元素吗?

例如,也许我们希望在照片前加一张牌,模糊背景:

西雅图

我们可以利用 `backdrop-filter` 属性 :

在这个课程平台上(虽然不是在这个页面上),我使用 `backdrop-filter` 以混淆粘贴头后面的内容。

为了确保标题中的文字保持可见性,我还增加了半不透明背景颜色:

```html
<style>
  header {
    background: hsl(0deg 0% 100% / 0.5);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }
</style>

<header>
  <h1>Course Platform</h1>
</header>

<main>
  <h2>Module 1: Rendering Logic I</h2>
  <p class="intro">Flow layout is the “OG” layout algorithm of the web, and it's still used heavily today. In this module, we explore how to best use Flow layout in modern times. We'll also deepen our understanding of common fundamentals like the Box Model.</p>
  
  <ol>
    <li>
      Built-in Declarations and Inheritance
    </li>
    <li>
      The Cascade
    </li>
    <li>
      Directions
    </li>
    <li>
      The Box Model
      <ol>
        <li>
          Padding
        </li>
        <li>
          Border
        </li>
        <li>
          Margin
        </li>
      </ol>
    </li>
    <li>
      Flow Layout
      <ol>
        <li>
          Width Algorithms
        </li>
        <li>
          Height Algorithms
        </li>
      </ol>
    </li>
    <li>
      Margin Collapse
      <ol>
        <li>
          Rules of Margin Collapse
        </li>
        <li>
          Will It Collapse?
        </li>
        <li>
          Using Margin Effectively
        </li>
      </ol>
    </li>
    <li>
      Workshop: Agency page
    </li>
  </ol>
</main>
```

## 冰山的一角

`backdrop-filter` 解锁了很多有趣的,创造性的可能性。 它最常用的是与 `blur` 过滤器,但是 `backdrop-filter` 支持我们看到的全部过滤器 `filter`您也可以结合多个背景过滤器:

```css
.header {
  backdrop-filter:
    brightness(150%)
    hue-rotate(30deg)
    blur(5px);
}
```

值得用这个地产做实验——它可以做很多整洁的事情!

> 更现实的冰冻玻璃
>
> `backdrop-filter: blur()` 可以产生冰冻的玻璃效果,但这个地产有一些微妙的问题. 通过一些聪明的外在思维,我们可以使效果更加现实和愉快.
>
> 我在我的新博客文章中探讨了这个概念, [Next-level frosted glass with backdrop-filter](https://joshwcomeau.com/css/backdrop-filter?from=platform).
