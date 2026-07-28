# 水平 Overflow

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/14.2-horizontal-overflow

到目前为止，我们看到的所有例子都涉及*垂直* overflow。但如果我们希望数据朝另一个方向溢出呢？

例如：假设我们有一组图片，并且希望用户能够水平滚动：

![](../../images/03_rendering_logic_ii_13_01_horizontal_overflow.gif)

图片默认是 inline 的。就像段落里的单词一样，当它们不能全部放下时，会自动换行。单独的 `overflow` 属性帮不上忙：

```html
<style>
  .wrapper {
    border: 3px solid;
  }

  .wrapper img {
    width: 32%;
  }
</style>

<div class="wrapper">
  <img
    alt="Cat licking itself"
    src="https://courses.joshwcomeau.com/cfj-mats/cat-300px.jpg"
  />
  <img
    alt="Curious cat with bright blue background"
    src="https://courses.joshwcomeau.com/cfj-mats/cat-two-300px.jpg"
  />
  <img
    alt="Majestic white cat with piercing blue eyes"
    src="https://courses.joshwcomeau.com/cfj-mats/cat-three-300px.jpg"
  />
  <img
    alt="The grumpiest cat you've ever seen"
    src="https://courses.joshwcomeau.com/cfj-mats/cat-four-300px.jpg"
  />
</div>
```

我们如何告诉容器*不要*换行，而是把内容留在一整行里？`white-space` 属性可以帮忙：

```html
<style>
  .wrapper {
    overflow: auto;
    border: 3px solid;
    /* The secret ingredient: */
    white-space: nowrap;
  }

  .wrapper img {
    width: 32%;
  }
</style>

<div class="wrapper">
  <img
    alt="Cat licking itself"
    src="https://courses.joshwcomeau.com/cfj-mats/cat-300px.jpg"
  />
  <img
    alt="Curious cat with bright blue background"
    src="https://courses.joshwcomeau.com/cfj-mats/cat-two-300px.jpg"
  />
  <img
    alt="Majestic white cat with piercing blue eyes"
    src="https://courses.joshwcomeau.com/cfj-mats/cat-three-300px.jpg"
  />
  <img
    alt="The grumpiest cat you've ever seen"
    src="https://courses.joshwcomeau.com/cfj-mats/cat-four-300px.jpg"
  />
</div>
```

`white-space` 是一个属性，让我们可以调整单词以及其他 inline/inline-block 元素如何换行。把它设置为 `nowrap`，就是告诉容器永远不要断行。它与 `overflow: auto` 配合，就能实现一个可水平滚动的元素。

我们会在第 6 模块讨论[文本换行](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/03-text-overflow)时，进一步学习 `white-space` 属性。

> white-space: nonsense
>
> 你可能会想：为什么 `nowrap` 要挤在一起？为什么不像其他多词 CSS 关键字一样写成 `no-wrap`？
>
> 没有好理由。CSSWG? 已经[把它标记为语言中的一个错误](https://wiki.csswg.org/ideas/mistakes)。
>
> 记住这个奇怪之处的简单方式是：它就像单词 “nonsense”。毕竟它不是 “non-sense”。

