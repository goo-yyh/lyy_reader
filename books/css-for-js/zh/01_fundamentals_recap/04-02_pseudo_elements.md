# 伪元素

Source: https://courses.joshwcomeau.com/css-for-js/00-recap/04.02-pseudo-elements

伪元素和伪类有点像，但它们并不是选中某个特定状态。相反，它们会选中元素内部的“子元素”。

例如，我们可以用 `::placeholder` 来设置表单输入框中的占位文本样式：

```html
<style>
  input {
    font-size: 1rem;
  }
  input::placeholder {
    color: goldenrod;
  }
</style>

<label>
  Postal Code:
  <input
    type="text"
    placeholder="A1A 1A1"
  />
</label>
```

从语法上看，伪元素使用两个冒号而不是一个冒号（`::`），不过有些伪元素也支持单冒号写法。

停下来想想，这里其实发生了一件很有意思的事。我们并没有显式创建一个 `<placeholder>` 元素，但只要给 `<input>` 标签添加 `placeholder` 属性，就会产生一个伪元素。

这也是它们被称为伪 *元素* 的原因：这些选择器选中的，是 DOM 中那些我们没有用 HTML 标签显式创建出来的元素。

> **占位符与可访问性**
>
> 你可能听说过，占位符对可访问性不友好，因此不应该使用。
>
> 我的个人看法是：*只要使用得当*，占位符是可以用的。问题在于，很多开发者使用方式不正确。

## before 和 after

最常见的两个伪元素是 `::before` 和 `::after`。

看一个例子：

```html
<style>
  p::before {
    content: '→ ';
    color: deeppink;
  }
  
  p::after {
    content: ' ←';
    color: deeppink;
  }
</style>

<p>
  This paragraph has little arrows!
</p>
```

这些伪元素会被添加到 **元素内部**，分别位于元素内容的正前方和正后方。上面的例子可以改写成这样：

```html
<style>
  .pseudo-pseudo {
    color: deeppink;
  }
</style>

<p>
  <span class="pseudo-pseudo">→ </span>
  This paragraph has little arrows!
  <span class="pseudo-pseudo"> ←</span>
</p>
```

从性能角度看，这两个例子没有显著区别。`::before` 和 `::after` 本质上只是隐藏的 span，仅此而已。它们是一种语法糖。

一般来说，**我们大概不应该使用这两个伪元素。** 在纯 HTML/CSS 的世界里，把内容和 CSS 选择器“打包”在一起可能会有帮助。但在组件时代，我们有更好的方式来组织内容。

`::before` 和 `::after` 也存在一些可访问性方面的顾虑。有些辅助技术会尝试读出 `content`，另一些则会完全忽略它们。这种不一致会带来问题。

话虽如此，如果效果完全是装饰性的（例如彩色形状），我认为可以用空的 `content` 字符串来创建：

```html
<style>
  p::before {
    content: '';
    display: block;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background-color: peachpuff;
    margin: 8px;
  }
</style>

<p>
  This paragraph has a decorative circle.
</p>
```
