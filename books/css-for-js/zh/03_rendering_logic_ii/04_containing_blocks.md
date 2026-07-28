# Containing Blocks

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/04-containing-blocks

在 CSS 中，每个 HTML 元素都有一个“containing block”。Containing block 是一个矩形，它构成元素容器的边界。

在 Flow layout 中，元素由父元素包含。例如，这个段落由它的父级 `<section>` 包含：

```html
<style>
  .container {
    width: 200px;
    border: 5px solid;
    padding: 16px;
  }
</style>

<section class="container">
  <p>Hello World!</p>
</section>
```

准确地说：这个段落由一个“containing block”包含，其大小和形状等于父元素的*内容盒子*：

![diagram showing the containing block](../../images/03_rendering_logic_ii_04_01_diagram_showing_the_containing_block.svg)

Flow layout 使用 containing block 来确定元素应该放在屏幕上的什么位置。

不过说到绝对定位时，containing block 的工作方式会稍有不同。

当我们使用 `top` / `left` / `right` / `bottom` 设置元素位置时，我们是在**基于元素的 containing block** 来定位元素。如果元素设置了 `top: 0; left: 0`，它就会贴在 containing block 的左上角。

关键问题是：*绝对定位元素的 containing block 是如何计算的？*

和 Flow layout 不同，绝对定位元素并不一定由它的直接父元素包含。在这方面，它们有点像**叛逆的青少年**。它们不一定会理会自己的父母。

下面是一个 absolute 元素忽略父元素的例子：

```html
<style>
  .parent {
    width: 200px;
    height: 150px;
    border: 5px solid;
  }

  .rebellious-teenager {
    position: absolute;
    bottom: 0px;
    left: 0px;
    background: deeppink;
    width: 50px;
    height: 50px;
    border-radius: 50%;
  }
</style>

<div class="parent">
  <div class="rebellious-teenager"></div>
</div>
```

这里发生的事情是：**Absolute 元素只能由使用 Positioned layout 的*其他*元素包含。** 这是一个非常重要的点，也是非常常见的困惑来源。

如果我们给 `.parent` 类添加 `position: relative`，它就会切换子元素的 containing block。现在子元素会由父元素包含：

```html
<style>
  .parent {
    /* The magic property: */
    position: relative;

    width: 200px;
    height: 150px;
    border: 5px solid;
  }

  .rebellious-teenager {
    position: absolute;
    bottom: 0px;
    left: 0px;
    background: deeppink;
    width: 50px;
    height: 50px;
    border-radius: 50%;
  }
</style>

<div class="parent">
  <div class="rebellious-teenager"></div>
</div>
```

算法是这样工作的：在决定把一个绝对定位元素放在哪里时，它会沿着树向上爬，寻找一个 Positioned 祖先。它找到的第一个祖先会提供 containing block。

**如果找不到怎么办？** 到目前为止，我们见过的许多例子都没有任何 Positioned 祖先。

在这种情况下，元素会根据**“initial containing block”** 来定位。这是一个和视口一样大的盒子，位于文档的最顶部。

再看另一个例子。我们的盒子被放在一组俄罗斯套娃式的盒子中。它只会关注最近的 `relative` 祖先：

```html
<style>
  .block {
    padding: 16px;
    border: 2px solid silver;
  }

  .relative.block {
    position: relative;
    border-color: black;
  }

  .pink-box {
    position: absolute;
    top: 0px;
    right: 0px;
    background: deeppink;
    width: 50px;
    height: 50px;
  }
</style>

<div class="block">
  <div class="relative block">
    <div class="block">
      <div class="block">
        <div class="pink-box"></div>
      </div>
    </div>
  </div>
</div>
```

不管有多少父元素包住这个子元素，它都会忽略它们，直到找到一个 `position`。它不一定非要是 `relative`，如这里所示，但必须使用 Positioned layout。`absolute`、`fixed` 和 `sticky` 也都可以。

最后再补充一点：**粉色盒子会忽略 containing block 的 padding。** 它紧贴着边框，尽管每个盒子都有 `16px` 的 padding。可以这样理解：padding 用在 Flow layout 的计算中，而 absolute 元素已经被拿出了 flow。这些规则并不适用。

