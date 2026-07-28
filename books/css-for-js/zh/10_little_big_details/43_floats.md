# 浮点

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/12-floats

正如我们所见 [Module 6](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/04-print-style-text#floats),则 `float` 属性允许我们环绕图像和其他媒体, Microsoft-Word-tyle 的文字。

在我们之前 Flexbox,浮点数是构建布局的关键工具,尽管它的设计从未考虑到布局*. 我们不再需要用浮标来布局,但这并不意味着它已经过时了!

国家安全委员会? 当然没有忘记浮标 他们继续使用API,甚至增加了一些有趣的新功能!

在这个课上,我们会看到 如何漂浮在现代 CSS 工具包。

## 快速提醒

我们用这个 `float` 属性,将文字围绕图像 :

我们可以把漂浮的元素放在两边, 指定其中之一 `float: left` 或 `float: right`我们可以使用逻辑属性, `inline-start` 和 `inline-end`虽然他们有 [slightly worse browser support](https://caniuse.com/mdn-css_properties_float_inline-start) (2024年年中我写这个时 大约90%)

## 形状

历史上,漂浮的元素会"挡住"一个矩形. 文字会绕着矩形

最近,浮体获得了额外的超能力:它们现在可以指定一个形状,让文本环绕!

看看这个:

```html
<style>
  .floated {
    float: left;
    shape-outside: circle();
    margin-right: 24px;
  
    /* Cosmetic tweaks: */
    width: 125px;
  }
</style>

<div>
  <p>
    <img class="floated" src="https://courses.joshwcomeau.com/cfj-mats/cat-avatar-250px.jpg" alt="Yawning kitten" />
    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
  </p>
</div>
```

以另一个很少使用的价值, `text-align: justify`,我们可以创建杂志风格的布局:

```html
<style>
  .floated {
    float: right;
    shape-outside: circle();
    margin-left: 24px;
    width: 125px;
  }
  
  p {
    text-align: justify;
    hyphens: auto;
  }
</style>

<div>
  <p>
    <img class="floated" src="https://courses.joshwcomeau.com/cfj-mats/cat-avatar-250px.jpg" alt="Yawning kitten" />
    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
  </p>
</div>
```

`shape-outside` 让我们指定一个文本围起来的形状。 `circle` 这是最直接的数值,但它接受许多不同的形状:

- 剪辑路径
  
  - 风格多边形
- SVG- 样式路径,用于定义复杂的直线和曲线形状
- 自动检测, 将 URL 传递到透明图像

这真神奇 请检查date=中的日期值 (帮助) 页面存档备份,存于互联网档案馆

```html
<div class="wrapper">
  <p>
    <img class="floated" src="https://courses.joshwcomeau.com/cfj-mats/me-light.png" alt="3D avatar" />
    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
  </p>
</div>
```

为了实现这一目的,我们补充: `shape-margin`,一个特殊属性,在图像形状的不透明像素和周围内容之间增加了间隙.

我们还需要补充 `margin-right`从 `shape-margin` 不能将内容推到图像内容大小( 尝试删除) `margin-right` 来了解我的意思。

`shape-outside` 是一个隐藏的宝石。 大部分开发者都认为浮标已经不再相关,因此忽略了一些相当酷的功能! 因为这种效果很少使用,所以对用户来说非常突出.

> 浏览器支持
>
> `shape-outside` 和 `shape-margin` 支持在 [all major browsers](https://caniuse.com/css-shapes),但不包括Internet Explorer。

## 清除

浮船有一个臭名昭著的缺点——如果你不小心,它们可以打破你的布局。

当一个图像漂浮时,

```html
<div class="wrapper">
  <p>
    <img class="floated" src="https://courses.joshwcomeau.com/cfj-mats/me-light.png" alt="3D avatar" />
    Lorem Ipsum is simply dummy text.
  </p>
</div>
```

父母亲 `<div class="wrapper">` 无法控制这个画面! 故外溢于下.

当我们浮上一个图像,我们把它 **out of flow.** 当父母 `.wrapper` 试图确定它应该有多高, 它忽略了漂浮的元素 就像它忽略了一个绝对位置的元素一样。

为了解决这个问题,我们需要依靠另一个遗产 CSS 财产 - `clear`.

那个 `clear` 属性允许我们将更多内容放置在浮动元素下方,以防我们不想将其包起来:

```html
<style>
  .clear {
    clear: left;
  }
</style>

<div class="wrapper">
    <img class="floated" src="https://courses.joshwcomeau.com/cfj-mats/me-light.png" alt="3D avatar" />
  <p>
    Lorem Ipsum is simply dummy text.
  </p>
  <p class="clear">
    This paragraph appears below the image.
  </p>
</div>
```

即使我们没有其他段落的文字,我们也可以利用这个机械师来达到我们的优势. 清除浮标的空元素会让母体生长来抑制它!

这通常叫做 **clearfix**它通常被这样抽象化:

```html
<style>
  .clearfix::after {
    content: '';
    display: block;
    clear: both;
  }
</style>

<div class="wrapper">
  <div class="clearfix">
    <img
      class="floated clearfix"
      src="https://courses.joshwcomeau.com/cfj-mats/me-light.png"
      alt="3D avatar"
    />
    <p>Lorem Ipsum is simply dummy text.</p>
  </div>
</div>
```

我们的父母 `.wrapper` 元素现在使一个可适用的伪元素 `clear: both` 在内容之后的右边。 实际上,这个元素是否是空的并不重要;它的存在这一事实使得母体生长到包括整个浮的元素,下面是0px-tall的元素.
