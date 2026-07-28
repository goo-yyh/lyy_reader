# 规则

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/12-rules-of-margin-collapse

要真正理解 margin collapse，我们需要考虑许多不同情况。下面逐条来看，看看不同情境会如何产生不同结果。

**一次吸收这些内容可能会有点多。** 下一课就是一个用来测试这些概念的游戏；你可能会想在两课之间来回切换。看几条规则，试试游戏，再回来继续，如此反复。

## 只有垂直 margin 会折叠

下面是“经典”的 margin collapse 示例：多个连续段落：

```html
<style>
  p {
    margin-top: 24px;
    margin-bottom: 24px;
  }
</style>

<p>Paragraph One</p>
<p>Paragraph Two</p>
```

每个段落都有 `24px` 的垂直 margin（`margin-top` 和 `margin-bottom`），而这些 margin 会折叠。两个段落之间会相隔 24px，而不是 48px。

*把鼠标悬停到这个可视化上（或让它获得焦点）。* 这一页充满了这类*交互式插图*，用来展示 margin 如何重叠（或不重叠）。

Paragraph Onemargin-bottom: 24px![](../../images/02_rendering_logic_i_12_01_stem.png)Paragraph Twomargin-top: 24px![](../../images/02_rendering_logic_i_12_02_stem.png)

当 margin collapse 被加入 CSS 规范时，语言设计者做了一个有点奇特的选择：水平 margin（`margin-left` 和 `margin-right`）不应该折叠。

在早期，CSS 并不是为了布局而设计的。编写规范的人想象的是标题和段落，而不是列和侧边栏。

所以这是我们的第一条规则：*只有垂直 margin 会折叠。*

FirstSecond

下面是一个可实时编辑的示例。**打开开发者工具**，亲自检查这些 margin：

```html
<style>
  p {
    display: inline-block;
    margin-left: 24px;
    margin-right: 24px;
  }
</style>

<p>Paragraph 1</p>
<p>Paragraph 2</p>
```

> 书写模式
>
> CSS 让我们可以切换 writing mode，让块级元素水平堆叠，而不是垂直堆叠。你觉得这会对 margin collapse 产生什么影响？
>

>
> 当块元素水平堆叠时，这条规则会翻转：现在，水平 margin 会折叠，而垂直 margin 不会。
>
> ```html
> <style>
>   html {
>     writing-mode: vertical-lr;
>   }
>
>   p {
>     display: block;
>     margin-inline-start: 24px;
>     margin-block-start: 24px;
>     margin-block-end: 24px;
>   }
> </style>
>
> <p>Paragraph 1</p>
> <p>Paragraph 2</p>
> ```
>
> 所以我们的第一条规则其实有点名不副实；更准确的说法是，只有*块方向上的 margin 会折叠*。
>
> Web 上的竖排文字相对少见，即使是在历史上自上而下书写的汉字系语言网站中也是如此。
>
> 重要的是要认识到，英语不是 Web 的通用语言，但几乎所有 Web 语言都是从左到右或从右到左书写的。

## Margin 只会在 Flow layout 中折叠

Web 有多种布局模式，比如 positioned layout、flexbox layout 和 grid layout。

Margin collapse 是 [Flow layout](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/09-flow-layout)*独有*的。如果你的子元素位于 `display: flex` 的父元素内部，这些子元素的 margin 永远不会折叠。

## 只有相邻元素会折叠

使用 `<br />` 标签（换行符）来增加块级元素之间的空间，是一种比较常见的做法。

```html
<style>
  p {
    margin-top: 32px;
    margin-bottom: 32px;
  }
</style>

<p>Paragraph One</p>
<br />
<p>Paragraph Two</p>
```

遗憾的是，这会对我们的 margin 产生不利影响：

Paragraph One<br>Paragraph Two

`<br />` 标签是不可见且为空的，但两个元素之间的*任何*元素都会阻止 margin 折叠。一般来说，元素需要在 DOM 中相邻，它们的 margin 才会折叠。

## 更大的 margin 获胜

如果 margin 不对称怎么办？比如，上方元素希望下面有 72px 的空间，而下方元素只需要 24px？

Paragraph Onemargin-bottom: 72px![](../../images/02_rendering_logic_i_12_03_stem.png)Paragraph Twomargin-top: 24px![](../../images/02_rendering_logic_i_12_04_stem.png)

更大的数字会获胜。

如果你把 margin 理解为“个人空间”，这一点会很直观。如果一个人需要 6 英尺个人空间，另一个人需要 8 英尺，那么两个人会保持 8 英尺的距离。

## 嵌套不会阻止折叠

好，接下来开始变得奇怪了。考虑下面这段代码：

```html
<style>
  p {
    margin-top: 48px;
    margin-bottom: 48px;
  }
</style>

<div>
  <p>Paragraph One</p>
</div>
<p>Paragraph Two</p>
```

我们把第一个段落放进了一个包含它的 `<div>`，但 margin 仍然会折叠！

Paragraph One<div>Paragraph Two

事实证明，我们很多人都**误解了 margin 的工作方式。**

Margin 的目的是增加兄弟元素之间的距离。它*不是*用来在元素顶部和父元素之间添加空间的；那是 padding 的职责。

Margin 总是会尝试增加兄弟元素之间的距离，**即使这意味着要把 margin *转移*给父元素！** 在这个例子中，效果就像我们把 margin 应用到了父级 `<div>` 上，而不是子级 `<p>` 上。

“但这不可能！”我仿佛能听到你这么说。“我以前就用过 margin 来增加父元素和第一个子元素之间的距离！”

只有当 margin *接触*时，它们才会折叠。下面是一些不会折叠的嵌套 margin 示例。

### 被 padding 或 border 阻挡

你可以把 padding/border 想成一堵墙；如果它位于两个 margin 之间，它们就无法折叠，因为中间有障碍物。

Paragraph Onepadding-bottom: 24px![](../../images/02_rendering_logic_i_12_05_stem.png)Paragraph Two

这个可视化展示的是 padding，但 border 也会产生同样效果。

哪怕只有 1px 的 padding 或 border，也会让 margin 不再折叠。

### 被间隙阻挡

正如我们在[高度算法](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/11-height)中看到的，父元素会围着子元素“真空封装”起来。一个 150px 高的单个子元素会拥有一个 150px 高的父元素，两侧没有任何多余像素。

但如果我们显式给父元素一个高度呢？那就会在子元素下方产生一个间隙：

height: 300px![](../../images/02_rendering_logic_i_12_06_stem.png)

两个 margin 之间的空白空间会阻止它们折叠，就像一条满是食人鱼的护城河。

注意，这是*按边计算*的。在这个例子中，子元素的*顶部* margin 仍然可能折叠。但由于子元素下方有一些空白，它的底部 margin 永远不会折叠。

### 被滚动容器阻挡

在本课程后面，我们会学习 `overflow` 属性如何[创建滚动容器](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/14-overflow)。如果父元素通过 `overflow: auto` 或 `overflow: hidden` 这类声明创建了滚动容器，那么当 margin 位于滚动容器任一侧时，它会禁用 margin collapse。

这三种场景的结论是：**Margin 必须相互接触，才会折叠。**

## 同方向的 margin 也可以折叠

到目前为止，我们看到的所有示例都涉及相邻的相反方向 margin：一个元素的底部和下一个元素的顶部重叠。

令人意外的是，即使方向相同，margin 也可以折叠。

Parentmargin-top: 72px![](../../images/02_rendering_logic_i_12_07_stem.png)Childmargin-top: 24px![](../../images/02_rendering_logic_i_12_08_stem.png)

对应代码如下：

```html
<style>
  .parent {
    margin-top: 72px;
  }

  .child {
    margin-top: 24px;
  }
</style>

<div class="parent">
  <p class="child">Paragraph One</p>
</div>
```

这是前一条规则的延伸。子元素的 margin 被“吸收”进了父元素的 margin。两者会合并，并遵循我们目前见过的同一套 margin-collapse 规则（例如更大的那个获胜）。

这可能造成很大的意外。例如，看看这个常见困扰：

```html
<style>
  .blue {
    background-color: lightblue;
  }
  .pink {
    background-color: lightpink;
  }

  p {
    margin-top: 32px;
  }
</style>

<section class="blue">
  <p>Paragraph One</p>
</section>
<section class="pink">
  <p>Paragraph Two</p>
</section>
```

在这个场景中，你可能会预期两个 section 彼此贴在一起，而 margin 被应用在各个容器内部：

Paragraph One

Paragraph Two

这个假设看起来很合理，因为这些 `<section>` 完全没有 margin！意图似乎是增加每个盒子顶部内部的空间，让段落有一点呼吸感。

问题在于，**0px margin 仍然是可折叠的 margin。** 每个 section 都有 0px 的 top margin，它会和段落上的 32px top margin 合并。由于 32px 是两者中更大的那个，它会获胜。

## 超过两个 margin 也可以折叠

Margin collapse 并不局限于两个 margin！在这个例子中，4 个不同的 margin 占据了同一片空间：

很难看清发生了什么，但本质上这是前面几条规则的组合：

- 兄弟元素可以合并相邻 margin（如果第一个元素有 margin-bottom，第二个元素有 margin-top）
- 父元素和子元素可以合并同方向 margin

每个兄弟元素都有一个子元素，而子元素贡献了同方向的 margin。

代码如下。使用开发者工具单独查看每个 margin：

```html
<style>
  header {
    margin-bottom: 10px;
  }

  header h1 {
    margin-bottom: 20px;
  }

  section {
    margin-top: 30px;
  }

  section p {
    margin-top: 40px;
  }
</style>

<header>
  <h1>My Project</h1>
</header>
<section>
  <p>Hello World</p>
</section>
```

我们的 `<header>` 和 `<section>` 之间的空间里，有 4 个不同的 margin 在竞争占位！

- 
  
  header
  
  希望自己下方有空间
- 
  
  header
  
  中的
  
  h1
  
  有 bottom margin，它会与父元素折叠
- 
  
  header
  
  下方的
  
  section
  
  希望自己上方有空间
- 
  
  section
  
  中的
  
  p
  
  有 top margin，它会与父元素折叠

最终，段落拥有最大的累计 margin，因此它获胜，`header` 和 `section` 之间会相隔 40px。

## 负 margin

最后，还有一个因素需要考虑：负 margin。

正如我们在[学习 Margin](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/07-margin) 时看到的，负 margin 会把元素往相反方向拉。一个带有负 `margin-top` 的兄弟元素可能会与相邻元素重叠：

margin-top: -40px![](../../images/02_rendering_logic_i_12_09_stem.png)

负 margin 如何折叠？实际上，它和正 margin 非常相似！负 margin 会共享一片空间，而这片空间的大小由绝对值最大的负 margin 决定。在这个例子中，元素会重叠 75px，因为更负的 margin（-75px）比另一个（-25px）更有影响力。

margin-bottom: -75px![](../../images/02_rendering_logic_i_12_10_stem.png)margin-top: -25px![](../../images/02_rendering_logic_i_12_11_stem.png)

如果负 margin 和正 margin 混在一起呢？这种情况下，数字会被*相加*。在这个例子中，-25px 的负 margin 和 25px 的正 margin 会互相抵消并没有效果，因为 -25px + 25px 等于 0。

margin-bottom: -25px![](../../images/02_rendering_logic_i_12_12_stem.png)margin-top: 25px![](../../images/02_rendering_logic_i_12_13_stem.png)

No Margins

Margins

为什么我们要应用没有效果的 margin？！有时你并不能控制两个 margin 中的其中一个。也许它来自遗留样式，或者被紧紧封装在某个组件里。通过给父元素应用一个相反的负 margin，你可以“抵消”某个 margin。

当然，这并不理想。与其添加更多 margin，不如移除不想要的 margin！但在某些情况下，这种 hacky 修复能救命。

## 多个正负 margin

我们已经深入到相当细的细节里了，还剩最后一件事要看。它是这个主题的“最终 Boss”，是目前所有规则的集大成。

如果有多个 margin 在竞争同一片空间，而且其中一些是负数，会发生什么？

如果涉及超过 2 个 margin，算法如下：

- 所有正 margin 一起折叠（例如 10px 和 50px 折叠成单个 50px margin）。
- 所有负 margin 一起折叠（例如 -20px 和 -30px 折叠成单个 -30px margin）。
- 把这两个数字相加（50px + -30px = 20px）。

下面是代码示例。打开开发者工具看看最终是如何计算出来的：

```html
<style>
  header {
    margin-bottom: -20px;
  }

  header h1 {
    margin-bottom: 10px;
  }

  section {
    margin-top: -10px;
  }

  section p {
    margin-top: 30px;
  }
</style>

<header>
  <h1>My Project</h1>
</header>
<section>
  <p>Hello World</p>
</section>
```

在这个例子中，我们最大的正 margin 是 30px，最大的负 margin 是 -20px。因此，我们最终得到 10px 的实际 margin，因为正值和负值相加了。

（这个例子没有 3D 插图——老实说，它太拥挤太混乱了，很难带来更多清晰度 😅）

你现在大概能理解为什么 margin collapse 名声这么糟糕了！这东西确实很棘手，一点也不夸张。

如前所述，下一课包含一个游戏，可以让你测试对 collapse 的理解。玩完之后不要害怕回到这一课复习；可能要试几次，所有东西才会真正串起来。

