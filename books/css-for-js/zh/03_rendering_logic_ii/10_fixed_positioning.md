# 固定定位

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/13-fixed

Fixed position 是 absolute positioning 的近亲。主要区别在于它更加叛逆：它*只能*由视口包含。它不关心 containing blocks。

固定定位元素的主要优势是，它们不受滚动影响。

例如，下面是一个 help 按钮，无论滚动位置如何，它都会固定在右下角：

```html
<style>
  .help-btn {
    position: fixed;
    right: 32px;
    bottom: 32px;
  }
</style>

<button class="help-btn">
  Help
</button>
```

当你在“Result”面板中滚动时，这个按钮不会移动。它像被水泥固定住了一样。

在很多方面，“fixed”可以被理解为*更带劲的 absolute*。它的原理非常相似——会被拿出 flow，并根据某种父级边界定位——但它使用的边界不同。它不会听最近的 non-static 祖先，而是听*“initial containing block”*，也就是与视口大小和位置相同的盒子。

我们为 absolute positioning 学到的很多技巧也适用于这里：例如，fixed 元素可以使用[同一个小技巧](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/03-centering-trick#absolute-centering)在屏幕上居中。这很适合 modal 这类 overlay：

```html
<style>
  .modal {
    /*
      For this party trick, we need:
      - Position absolute or fixed
      - All sides set to '0'
      - explicit dimensions
      - auto margins
    */
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    width: 85%;
    height: 200px;
    margin: auto;
  }
</style>

<div>
  <div class="modal-backdrop"></div>
  <div class="modal">Hello World</div>
</div>
<p>Background text</p>
```

试着把 `.modal` 从 `position: fixed` 改成 `position: absolute`，然后滚动页面看看区别！

> 没有锚点的 fixed？
>
> 给你一个问题：如果我们移除 fixed-position 元素的“锚点”（`top`、`left`、`right` 和 `bottom`），你觉得会发生什么？
>
> 好吧，我们来试试！下面的 playground 锚定在右下角。试着移除 `right` 和 `bottom` 属性：
>
> ```html
> <style>
>   .help-btn {
>     position: fixed;
>     /* 👇 Remove these two properties */
>     right: 32px;
>     bottom: 32px;
>   }
> </style>
>
> <div class="wrapper">
>   <button class="help-btn">
>     Help
>   </button>
> </div>
> ```
>
> 你应该会看到：
>
> 如果我们不设置锚点，**它们会停在自己的 in-flow 位置**。如果这个元素不是 `position: fixed`，它会位于父元素 `.wrapper` 的左上角。这个行为与绝对定位一致。
>
> 不过神奇的是，fixed positioning 仍然生效！当我们滚动“Result”面板时，这个盒子仍然锁定在原地！
>
> 这主要是一个有趣的细节，但在某些情况下也会有用：当我们希望“继承”一个 in-flow 位置，同时仍然保持 fixed 时。

## 与某些 CSS 属性不兼容

某些 CSS 属性应用到祖先元素时，会干扰固定定位。

例如，如果某个祖先（父级、祖父级……）使用了 `transform` 属性，它就不再锁定到视口：

```html
<style>
  .container {
    margin: 50px;
    border: solid hotpink;
    /*
      This property breaks
      fixed positioning on
      ALL descendants:
    */
    transform: translate(1px, 1px);
  }

  .fixed {
    position: fixed;
    top: 0;
  }

  /*
    Artificially boost the size of the
    "body", so that the frame can be
    scrolled.
  */
  html, body {
    height: 125%;
  }
</style>

<div class="container">
  <button class="fixed">
    ☹️ I'm not really fixed
  </button>
</div>
```

**这里发生的是：** 通过给 `.container` 应用 transform，它会成为这个 fixed-position 子元素的 containing block。结果是，它的行为像一个绝对定位子元素。

当我们使用 `filter` CSS 属性，以及 `will-change` 属性时，也会发生同样的事情：

```html
<style>
  .container {
    margin: 50px;
    border: solid hotpink;
    will-change: transform;
  }

  .fixed {
    position: fixed;
    top: 0;
  }

  html, body {
    height: 125%;
  }
</style>

<div class="container">
  <!-- Notice all the layers! -->
  <div>
    <div>
      <div>
        <button class="fixed">
          ☹️ I'm not really fixed
        </button>
      </div>
    </div>
  </div>
</div>
```

（我知道我们还没见过 `transform`、`filter` 或 `will-change`，但请放心，我们会在第 8 模块和第 9 模块深入讲它们！）

你可以在 [Eric Meyer 的博客](http://meyerweb.com/eric/thoughts/2011/09/12/un-fixing-fixed-elements-with-css-transforms/)上阅读更多关于这种奇特行为的内容。

### 诊断问题

让人沮丧的是，这个问题经常出现在大型复杂应用中。fixed-position 元素上方可能有 15-20 个祖先；我们难道必须*全部*检查一遍吗？

我创建了一个短代码片段，可以帮助我们自动找到罪魁祸首：

```js
// Replace “.the-fixed-child” for a CSS selector
// that matches the fixed-position element:
const selector = '.the-fixed-child';

function findCulprits(elem) {
  if (!elem) {
    throw new Error(
      'Could not find element with that selector'
    );
  }

  let parent = elem.parentElement;

  while (parent) {
    const {
      transform,
      willChange,
      filter,
    } = getComputedStyle(parent);

    if (
      transform !== 'none' ||
      willChange === 'transform' ||
      filter !== 'none'
    ) {
      console.warn(
        '🚨 Found a culprit! 🚨\n',
        parent,
        { transform, willChange, filter }
      );
    }
    parent = parent.parentElement;
  }
}

findCulprits(document.querySelector(selector));
```

要使用这个片段，把它复制/粘贴到浏览器控制台中。它会打印出所有设置了这些麻烦 CSS 属性之一的祖先元素。你会在下面的练习中有机会实践。

在 Chrome 中，你可以右键返回的元素，选择 “Open in Elements pane”，在上下文中查看该元素。要修复这个问题，有几个选项：

1. 你可以尝试移除或替换那个麻烦的 CSS 属性（例如，对于
  
  filter: drop-shadow
  
  ，可以改用
  
  box-shadow
  
  ）。
2. 如果你不能修改 CSS，可以
  
  使用 portal
  
  ，就像上一课看到的那样，或者用其他方式把 fixed 元素移动到另一个容器。

> 小心 iframes！
>
> 如果你试图在本课程平台的练习中，或者在 Codepen 这类工具上使用这个片段，可能会遇到 *“Could not find element with that selector”* 错误。
>
> 这是因为相关元素被渲染在 *iframe 内部*。playground 在其中嵌入了一个完全独立的 HTML 文档，它有自己的 DOM 和 JavaScript 环境。
>
> 要解决这个问题，我们需要在运行代码片段之前选择正确的环境。下面是在 Chrome 中的做法：
>
> 在 Firefox 中，可以点击这个图标进行切换：
>
> ![Screenshot of the Firefox devtools](../../images/03_rendering_logic_ii_10_01_screenshot_of_the_firefox_devtools.png)

