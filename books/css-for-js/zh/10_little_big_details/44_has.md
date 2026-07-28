# : 已经

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/13-has

如果你花时间在前端开发者社区, `:has` 伪类.

我不确定这对我有什么用。 我大部分时间都和他一起工作 React,这意味着我倾向于不使用复杂的选择器; 我可以做所有复杂的东西在 JS毕竟 这似乎并不像是新的好处。 CSS 特写对我很重要

2024年夏天,我花了几个月的时间重建我的博客,我提出要尝试使用尽可能多的新博客。 CSS 特点,我可以。 **And my goodness, I was wrong about `:has`.** 这是个 *incredibly* 实用工具,即使是在 CSS-in-JS 语境!

这个课,我介绍给你 `:has` 分享我至今所发现的一些最有趣的真实世界案例,

## 基本知识

所有人 CSS 我们所见到的选手以“自上而下”的方式工作。

例如,通过用空间分隔多个选择器,我们可以有选择地样式 a *child* 根据《公约》 *parent*:

那个 `:has` 伪选手以“自下而上”的方式工作;它使我们能够塑造一种 *parent* 根据《公约》 *children:*

```html
<style>
  /*
    Style all <p> tags that contain
    at least 1 <a> tag:
  */
  p:has(a) {
    outline: 4px dashed hotpink;
    outline-offset: 4px;
    border-radius: 1px;
  }
</style>

<p>
  This paragraph includes <a href="/">an anchor
  tag, commonly known as a “link”</a>. As a
  result, it is given a dashed outline.
</p>

<p>
  By contrast, this paragraph does not contain
  a link, and so it does not receive an outline.
</p>
```

这似乎没什么大不了的,但是打开了 *so many interesting new doors.* 过去几个月来,我经历了一个又一个的觉悟, *“Woah, that means I can do **this??**”*

## 浏览器支持

在看完所有酷炫的演示之前,我们应该简要地谈谈浏览器的支持. `:has` 在所有4个主要浏览器中支持,起始于:

- Safari 15.4,2022年3月推出.
- Chrome/Edge 105,2022年8月推出.
- Firefox 121,于2023年12月推出.

当我在2024年12月写这封信时 `:has` 在~94%的浏览器支持。 你当然可以 [view current browser support data](https://caniuse.com/css-has) 吃大麻的时候

说实在的, 94%不是浏览器支持时的垃圾。 也就是说,大约16个人中有1人使用不支持的浏览器!

幸运的是,我发现的大多数使用案例 `:has` 所以如果不是每个人都能出现, 在其他情况下,我们可以使用 [feature queries](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/19-feature-queries) (在模块5中讨论)提供倒置 CSS.

## 基于各州的造型

在我的新博客上 [“About Josh” page](https://www.joshwcomeau.com/about-josh),我使用一个“本托盒子”的布局,里面有一堆小牌。 有些卡片有可点击的孩子:

但对于用键盘导航的人来说, 经验更怪异。 有些孩子的体型变化很大,

为了解决这个问题,我把焦点提纲移到了母容器. 现在看来是这样的:

这解决了我们的问题 我觉得也不错

让我们来研究一下如何运作。 大致来说, HTML 看起来像:

```html
<div class="bento-card">
  <p>
    I'm
    <button>188cm</button>
    tall.
  </p>
</div>
```

过去,我可能已经解决了这个问题, `.bento-card` 集装箱 a `<button>`但这不是个好主意。 将这么多内容压缩到按钮中会引入几个可用性和访问性问题;例如,用户无法点击和擦拭在按钮内选择文本!

幸运的是,我们可以保持 良好的语义标记 并实现我们的目标 `:has`:

```css
.bento-card:has(button:focus-visible) {
  outline: 2px solid var(--color-primary);
}

/* Remove the default button focus outline */
.bento-card button {
  outline: none;
}
```

何时 `.bento-card` 包含一个焦点按钮,我们添加一个大纲。 大纲适用于父母 `.bento-card`而不是按钮本身。

我从按钮中删除默认的焦点大纲,以防止双重焦点指标. **This is something we should be very cautious about.** 事实上, 我们的解决方案还没有完成, 因为我们还需要为使用旧浏览器的人提供回落经验。

情况如下:

```css
@supports selector(:has(*)) {
  .bento-card:has(button:focus-visible) {
    outline: 2px solid var(--color-primary);
  }

  .bento-card button {
    outline: none;
  }
}
```

在这个更新的版本中,大纲修改将只适用于使用现代浏览器访问的人. 如果有人在使用遗留浏览器, 虽然这有点古怪,

我还在走一条捷径: 而不是测试我使用的特定选择器(`.bento-card:has(button:focus-visible)`我用的是最小的有效 `:has` 选择器, `:has(*)`。浏览器不会尝试, *resolve* 因此选择哪些元素并不重要。 `@supports` 研究语法,确定语法是否有效。

> 为什么不使用 `:focus-within`?
>
> 我们最近得知 [the :focus-within pseudo-class](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/11.02-focus-within),让我们选择一个元素 包含一个集中的后代。 我们可以用它来解决这个问题:
>
> ```css
> .bento-card:focus-within {
>   outline: 2px solid var(--color-primary);
> }
> ```
>
> 那个 `:focus-within` 伪阶级已经超过 `:has`,所以它已经 [significantly better browser support](https://caniuse.com/?search=focus-within)似乎是一个更好的方法,不是吗?
>
> 我更喜欢两个原因 `:has` 在这种情况下:
>
> 1. : 聚焦于内
>
>   与
>
>   : 焦点
>
>   状态,
>
>   没有
>
>   联合国
>
>   : 焦点可见
>
>   状态。 这意味着大纲甚至会对使用鼠标点击按钮的用户显示. 没有
>
>   : 聚焦-可见-内
>
>   .
> 2. 我不想在什么时候显示焦点大纲
>
>   任何
>
>   子孙专注,我只希望当一个
>
>   按钮
>
>   专注。 部分卡片包含可聚焦链接:
>
> 如果我用过 `:focus-within`,用户不清楚 *which* 互动的孩子其实是焦点!
>
> 最终 `:focus-within` 但这是一个很粗糙的工具。 我们有更好的控制 `:has`.

### 另一个基于州的例子

CSS 有几十个伪阶级 `:focus-visible`,我们可以使用其中的任何一种应用 CSS 有条件使用 `:has`!

让我们看看我博客上的另一个例子。 我用在几个地方, 我称之为“X/Y Pad”:

十点:

0.00

Y:

0.00

(*This is an interactive element!* 您可以单击并拖动控点来改变 X/Y 值 。 对于键盘用户,可以将手柄聚焦,使用箭头键. )

注意,当你拖动/调整把手, *the container* 改变颜色! 代码看起来是这样的:

```html
<style>
  .xy-pad {
    --dot-color: gray;
  }
  .xy-pad:has(.handle:active),
  .xy-pad:has(.handle:focus-visible), {
    --dot-color: var(--color-primary);
  }
</style>

<div class="xy-pad">
  <svg>
    <!-- Dotted background here -->
  </svg>

  <button class="handle"></button>
</div>
```

那个 `:active` 当一个按钮被点击并按住时会应用伪类. 当用户拖动手柄时,我们 `:has` 选择器匹配,我们更改一个值 CSS 变量, `--dot-color`.

此外,我还增加了一个二级选手 `:focus-visible`,使键盘用户得到同样的处理。

那个 `--dot-color` CSS 变量用于多个位置,用于边框和线条及点。 点本身是动态生成的 作为一堆 SVG 圆 :

```jsx
<circle fill="var(--dot-color)">
```

## 全球探测

**This is maybe the coolest use-case I've found so far.** 我们可以用 `:has` 作为某种全球活动的听众。

例如,假设我们在构建一个模式/对话框组件。 当模式打开时, 我们要禁用页面滚动 。 我们可以应用一些 CSS 页:1 `<html>` 标签 :

```css
/* Scrolling disabled while this is set: */
html {
  overflow: hidden;
}
```

我过去会用这个方法解决问题, JS 类似框架 React:

```js
// Register a side-effect that runs whenever `isOpen` changes:
React.useEffect(() => {
  if (isOpen) {
    // Save the current value for `overflow`,
    // so that we can restore it later:
    const { overflow } =
      document.documentElement.getComputedStyle();

    // Apply the new value to disable scrolling:
    document.documentElement.style.overflow = "hidden";

    // Register a cleanup function that undoes this work,
    // when `isOpen` flips back to `false`:
    return () => {
      document.documentElement.style.overflow = overflow;
    };
  }
}, [isOpen]);
```

若您不熟悉, React 效应。 问题的关键是,这是解决这个难题的一个非常狡猾的方法!

我们可以用更好的方法解决这个问题 `:has`:

```css
html:has([data-disable-document-scroll="true"]) {
  overflow: hidden;
}
```

如果 HTML 包含一个设置此数据属性的元素, *no matter where it is in the DOM*,我们将申请 `overflow: hidden`.

在我们内部 `Modal` 数据属性:

```jsx
function Modal({ isOpen, children }) {
  return (
    <div
      data-disable-document-scroll={isOpen}
    >
      {/* Modal stuff here */}
    </div>
  );
}
```

*How friggin’ cool is that??* 一旦我们的模式打开,这个数据属性就会被翻转到 `"true"`这意味着我们 `:has` 选择器完成,滚动则禁用。 如果数据属性翻转回 `"false"`,或者如果元素本身从 DOM,滚动将自动恢复。

此示例使用 React但是我们可以在香草里利用同样的诡计 JavaScript 上下文。 以下是一个简短的草图:

```js
function toggleModal(isOpen) {
  const element = document.querySelector('...');
  element.dataset.disableDocumentScroll = isOpen;
}
```

> 表演怎么办?
>
> 你可能会想知道这个战略对业绩的影响。 与 `:has` 词根 HTML 标签,不意味着浏览器必须检查 *entire DOM* 想知道条件是否得到满足?
>
> 我决定用新的来测试这个 [“Selector Stats” feature](https://developer.chrome.com/docs/devtools/performance/selector-stats) 在Chrome devtools中, 我在一个博客上运行它使用 `:has`.
>
> 在那页,超过2500 DOM 节点,这个选择器平均需要0.1毫秒(0.01秒)才能解决. 我用我生命中最慢的电脑 一种100美元的英特尔·塞莱龙手提电脑 来测量这些东西 比如显示图像 我2021年的MacBook Pro比赛结果更快超过10x.
>
> 浏览器为 *really good* 进行样式重新计算。 这不是我们需要担心的事

### JavaScript- 免费黑暗模式

Jen Simmons发现 我们可以用这个把戏来创造 JavaScript- 自由“ 暗模式” 切换。 以下是一个例子:

```html
<style>
  /* Default (light mode) colors: */
  body {
    --color-text: black;
    --color-background: white;
  }

  /* Dark mode colors: */
  body:has(#dark-mode-toggle:checked) {
    --color-text: white;
    --color-background: black;
  }
</style>

<!-- Somewhere in the DOM: -->
<input id="dark-mode-toggle" type="checkbox">
<label for="dark-mode-toggle">
  Enable Dark Mode
</label>
```

当用户点击复选框时, `:checked` 假阶级被应用到它, 这导致我们 `:has` 要匹配的选择器 。 我们覆盖基线 CSS 带有新暗模式的变量,主题被有效交换 !

说清楚 黑暗模式是 [surprisingly complicated thing](https://www.joshwcomeau.com/react/dark-mode?from=platform),而这种方法实际上并不是一个完整的执行(例如,它不保存/恢复用户的首选选项,也不从操作系统中继承默认主题). 并且,我不希望一个核心功能依赖于一个 CSS 特性,只有~94%的支持。 但尽管如此,我们可以只用一个“暗模式”来加一个“暗模式”很酷。 CSS 规则和否 JS!

你可以读到更多关于这个方法, 看到很多其他很酷的例子,在 [Jen’s wonderful blog post](https://webkit.org/blog/13096/css-has-pseudo-class/).

## 缺少选择器

至今为止,我们所研究的所有例子都涉及到根据父母的后代之一来塑造父母。 但这只是冰山的一角。

看看这个:

```html
<style>
  p:has(+ figure) {
    font-weight: bold;
  }
</style>

<p>
  This is a regular paragraph, with no
  custom styles applied.
</p>

<p>
  This paragraph introduces this figure:
</p>

<figure>
  <img
    src="https://www.joshwcomeau.com/images/css-has/punk-cat.png"
    alt="Photo of a hairless cat with a doodled mohawk"
  >
</figure>

<p>
  See how the paragraph right before the
  <em>figure</em> was given bold text, while
  the other paragraphs like this one are
  untouched?
</p>
```

在这种情况下,我选择所有的段落 *right before* (单位:千美元) `<figure>` 标记。 不同之处在于没有亲子关系,

现在,说清楚,我们做到了 *similar* 里面的东西 CSS 相当长一段时间,使用“邻接器”, `+`。这个小家伙让我们选择一个元素 *after* 给定的选择器 :

```html
<style>
  figure + p {
    font-weight: bold;
  }
</style>

<p>
  This paragraph comes <i>before</i> the figure.
</p>

<figure>
  <img
    src="https://www.joshwcomeau.com/images/css-has/fancy-cat.png"
    alt="Photo of a gray cat with a doodled top hat and monocle"
  >
</figure>

<p>
  This paragraph comes <i>after</i> the figure.
</p>
```

独自一人 `+` 组合符只能用于选择到来的元素 *after* 指定选择器在 DOM它只有一个方向 与 `:has`,我们可以翻转顺序, 这意味着,一起,我们可以选择任一方向的元素!

```html
<style>
  p:has(+ figure),
  figure + p {
    font-weight: bold;
  }
</style>

<p>
  By combining the previous two selectors, we can
  select paragraphs on either side of the figure!
</p>

<figure>
  <img
    src="https://www.joshwcomeau.com/images/css-has/sparkly-cat.png"
    alt="Photo of an orange cat with doodled glasses and sparkles"
  >
</figure>

<p>
  See? This paragraph is bold too! ✨
</p>
<p>
  This paragraph is unselected, since it isn’t
  adjacent to a &lt;figure&gt;.
</p>
```

**We’re not limited to direct siblings, either.** 与 `:has`我们可以在一个完全不同的容器里 以另一个元素为基础来设计一个元素!

以下是一个疯狂的例子, [Ahmad’s comprehensive blog post on :has](https://ishadeed.com/article/css-has-guide/)。尝试在分类按钮和/或书本上徘徊:

```html
<style>
  html:has(
    [data-category="sci-fi"]:hover
  ) [data-category="sci-fi"],
  html:has(
    [data-category="fantasy"]:hover
  ) [data-category="fantasy"],
  html:has(
    [data-category="romance"]:hover
  ) [data-category="romance"] {
    background: var(--highlight-color);
  }
</style>

<header>
  Categories:
  <ul>
    <li>
      <button data-category="sci-fi">
        Sci-Fi
      </button>
    </li>
    <li>
      <button data-category="fantasy">
        Fantasy
      </button>
    </li>
    <li>
      <button data-category="romance">
        Romance
      </button>
    </li>
  </ul>
</header>

<!--
  These are 4 of my favourite books!
  If you like sci-fi/fantasy, check
  them out. 😄
-->
<div class="book-grid">
  <a data-category="sci-fi">
    <img
      alt="Book cover"
      src="https://www.joshwcomeau.com/images/css-has/psalm.jpg"
    />
    A Psalm For The Wild-Built
  </a>
  <a data-category="fantasy">
    <img
      alt="Book cover"
      src="https://www.joshwcomeau.com/images/css-has/season.jpg"
    />
    The Fifth Season
  </a>
  <a data-category="sci-fi">
    <img
      alt="Book cover"
      src="https://www.joshwcomeau.com/images/css-has/glory.jpg"
    />
    Some Desperate Glory
  </a>
  <a data-category="romance">
    <img
      alt="Book cover"
      src="https://www.joshwcomeau.com/images/css-has/winter.jpg"
    />
    Winter’s Orbit
  </a>
</div>
```

> 替代控制办法
>
> 如果你在移动/平板设备上读到这个, 并且没有鼠标与之徘徊, 你也可以点击分类按钮来触发同样的效果。 如果您是键盘用户, 您可以将分类按钮聚焦。
>
> 那个 CSS 关于这些替代控制办法,可在 `styles.css` 选项卡。

超过一个类别按钮 会给按钮本身增加一个徘徊状态, *as well as any books that match the selected category!* 同样,徘徊在其中一本书上,突出了匹配的类别.

很难解释 CSS 在游乐场的有限空间,所以这里的核心 CSS 更宽敞的框中的逻辑 :

```css
html:has([data-category="sci-fi"]:hover) [data-category="sci-fi"] {
  background: var(--highlight-color);
}
```

```css
html:has(
  [data-category="sci-fi"]:hover
) [data-category="sci-fi"] {
  background: var(--highlight-color);
}
```

这个选择器的第一部分采用了我们早些时候看到的同样的“全球探测”逻辑。 我们在检查是否 DOM 包含一个节点:

- 设定
  
  类别
  
  数据属性
  
  "科幻小说"
  
  ,以及
- 目前正在徘徊。

而不是将样式直接应用到 `<html>` 标签, *descendants* 拥有 `category` 数据属性集为 `"sci-fi"`.

为了解释逻辑,我基本上是说: *“If the HTML document contains at least 1 hovered element with `category` set to `"sci-fi"`, apply the following CSS to all elements with that category”*在这一特定情况下, CSS 我申请是丁香背景颜色,但可能什么也做不了!

这个例子的疯狂之处在于 DOM 结构并不重要。 分类按钮在完全不同的部分 DOM 从书的元素。 没有父母/孩子的关系,甚至没有兄弟关系。 他们唯一的共同点是 他们都是根的后代 `<html>` 标记,与文档中任何其他节点相同。

**It kinda feels like `:has` is the “missing selector” in CSS.** 从历史上看,我们有很多无法表达的关系 CSS与 `:has`中,我们可以根据任何元素的属性/状态选择任何元素。 *other* 键。 没有限制!

## 工作的最佳工具

正如我们所看到的, `:has` 选择器是 *incredibly* 强势。 以前需要的东西 JavaScript 现在可以完全使用 CSS!

但只是因为我们 *can* 解决这样的问题,是不是意味着我们 *should?*

我非常喜欢使用任何能用最少的复杂程度解决问题的工具. 当一个问题可以解决 要么用 CSS 或 JavaScript,则 CSS 解决办法往往简单得多。

与 `:has`然而,事情可能会变得相当复杂。 包括移动/键盘的替代控制:

```css
html:where(
  :has([data-category="sci-fi"]:hover),
  :has([data-category="sci-fi"]:focus-visible),
  :has([data-category="sci-fi"]:active),
) [data-category="sci-fi"],
html:where(
  :has([data-category="fantasy"]:hover),
  :has([data-category="fantasy"]:focus-visible),
  :has([data-category="fantasy"]:active),
) [data-category="fantasy"],
html:where(
  :has([data-category="romance"]:hover),
  :has([data-category="romance"]:focus-visible),
  :has([data-category="romance"]:active),
```
