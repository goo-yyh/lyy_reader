# 组合器

Source: https://courses.joshwcomeau.com/css-for-js/00-recap/04.03-combinators

仔细想想，普通的 `<a>` 标签其实承担着很多不同角色。同一个元素既要处理页头里的导航链接，也要处理文章中的行内链接。

如果我们 *只想* 给导航链接设置样式呢？可以使用 **组合器（combinator）** 来做到：

```html
<style>
  nav a {
    color: red;
    font-weight: bold;
  }
</style>

<nav>
  <a href="">Home</a>
  -
  <a href="">Shop</a>
</nav>

<p>
  Hello world! You might be interested in reading <a href="">an article</a>!
</p>
```

在 `nav` 和 `a` 之间放一个空格，就是以一种非常具体的方式把两个选择器组合起来：这些样式只会应用到 *嵌套在* `nav` 标签内部的 `a` 标签。代码片段里的前两个链接符合条件，最后一个不符合。

“组合器”这个术语指的是用来组合多个选择器的字符。在这个例子中，空格字符把 `nav` 和 `a` 组合起来，创建了一个 **后代选择器（descendant selector）**。

后代选择器会作用于所有后代，不管嵌套得有多深。例如，即使锚点标签位于列表内部，它们仍然会被选中：

```html
<style>
  nav a {
    color: red;
    font-weight: bold;
  }
</style>

<nav>
  <ul>
    <li>
      <a href="">Home</a>
    </li>
    <li>
      <a href="">Shop</a>
    </li>
  </ul>
</nav>
```

在 CSS 中，我们可以区分 *子元素（children）* 和 *后代元素（descendants）*。可以把它想象成族谱：子元素只比父元素低一层；后代元素可能低 1 层（子元素）、2 层（孙元素）、3 层……

如果我们只想选中子元素，而不想选中更深层的后代呢？

下面这个例子使用了另一个组合器。花一分钟改一改、试一试。下面的视频会解释发生了什么。

```html
<style>
  li {
    margin-bottom: 8px;
  }
  
  .main-list > li {
    border: 2px dotted;
  }
</style>

<ul class="main-list">
  <li>Salt</li>
  <li>Pepper</li>
  <li>
    Fruits & Veg:
    <ul>
      <li>Apple</li>
      <li>Banana</li>
      <li>Carrots</li>
    </ul>
  </li>
</ul>
```

> 视频已跳过。

**注意：** 这段视频使用的是旧版 code playground 录制的。代码相同，只是视觉样式有些差异。
