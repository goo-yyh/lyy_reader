# 伪类

Source: https://courses.joshwcomeau.com/css-for-js/00-recap/04.01-pseudo-classes

假设我们有一个按钮，希望鼠标悬停在它上面时改变文字颜色。

可以使用 `:hover` 伪类来实现：

```html
<style>
  button:hover {
    color: blue;
  }
</style>

<button>Hover over me!</button>
```

伪类允许我们根据元素当前的状态来应用一段 CSS。在这个例子里，当元素处于 hover 状态时，我们给它加上蓝色文字。

这有点像 JavaScript 里的 `onMouseEnter` / `onMouseLeave` 事件，但 CSS 内置了状态管理。如果用 JS 实现，我们不仅要注册事件监听器，还得自己管理状态，判断元素 *当前* 是否正在被悬停。

因此，这类事情用 CSS 会简单得多！

伪类有[非常多种](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes)，在这门课程中我们会陆续学习其中不少。现在，先挑几个常见的来看。

## focus

HTML 提供了按钮、链接、表单输入框等交互元素。当我们与这些元素交互时（比如点击它，或者用 Tab 键切换到它），它就会获得焦点。获得焦点后，它会捕获键盘输入，所以我们可以在表单字段里输入内容，也可以按 “Enter” 打开链接。

`:focus` 伪类允许我们只在交互元素拥有焦点时应用样式：

```html
<style>
  button:focus {
    border: 2px solid royalblue;
    background: royalblue;
    color: white;
  }
</style>

<button>Hello</button>
<button>world</button>
<button>!</button>
```

试着逐个聚焦这些按钮，观察 `:focus` 样式如何生效。

> **如何使用键盘导航**
>
> 对大多数用户来说，点击按钮就能让它获得焦点。之后可以按 “Tab” 将焦点向前移动，或按 “Shift” + “Tab” 向后移动。
>
> 在 macOS 上，不同浏览器的行为会有些差异：
>
> - 在 Safari 中，点击按钮不会让它获得焦点。这是一个已知 bug。
> - 在 macOS 的某些 Firefox 版本中，“Tab” 会跳过链接，只在按钮和表单字段之间移动。
> - 在 Safari 中，“Tab” 会跳过按钮和链接。你需要使用 “Option” + “Tab”（以及 “Option” + “Shift” + “Tab”）在按钮之间切换焦点。
>
> 可以阅读 MDN 上关于[按钮聚焦](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#clicking_and_focus)的更多说明。你也可以[配置 Firefox 和 Safari，让它们使用常见的 Tab 行为](https://www.scottohara.me/blog/2014/10/03/link-tabbing-firefox-osx.html)。

> **为什么焦点样式很重要？**
>
> 你可能会疑惑：为什么需要焦点样式？知道哪个元素被聚焦到底有什么帮助？
>
> 焦点样式主要服务于那些不使用“指针式”输入设备的人，比如不使用鼠标、触控板或触摸屏的人。举个例子，因为重复性劳损，我在搭建这套课程平台的基础部分时没有使用键盘/鼠标；一开始，我完全靠语音导航，对着麦克风说 “tab” 来在可聚焦元素之间移动。焦点样式能告诉你当前位于页面的哪个位置，哪个元素正被选中。
>
> 好在浏览器本身带有默认焦点样式。不同浏览器略有差异，但通常是蓝色轮廓或虚线轮廓。课程后面会继续讨论[焦点轮廓](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/11.03-focus-outlines)。
>
> 请不要用 `outline: none` 去移除焦点轮廓（除非你用一组更明显的样式替代它）。
>
> 这门课程会不断穿插可访问性相关内容。如果你想更深入学习可访问性，我推荐 [a11y.coffee](https://a11y.coffee/)。

## checked

`:checked` 伪类只适用于被“选中”的复选框和单选按钮。你可以应用额外样式，表示这个输入项处于激活状态：

```html
<style>
  input:checked {
    width: 24px;
    height: 24px;
  }
</style>

<h1>Pizza Toppings</h1>
<br />
<label>
  <input type="checkbox" />
  Avocado
</label>
<br />
<label>
  <input type="checkbox" />
  Broccoli
</label>
<br />
<label>
  <input type="checkbox" />
  Carrots
</label>
```

浏览器在复选框和单选按钮上的样式灵活性不算高，但这个小技巧能让你根据它们的状态应用某些 CSS 属性。

## first/last child

伪类并不只适用于 hover/focus/checked 这类状态！它们也能帮助我们写一些 *条件逻辑*。

例如，假设我们在一个 `<section>` 里有一组段落：

```html
<style>
  body {
    background-color: silver;
  }
  section {
    padding: 24px;
    background-color: white;
  }
  p {
    margin-bottom: 1em;
  }
</style>

<section>
  <p>This is a paragraph!</p>
  <p>This is another paragraph!</p>
  <p>
    What do you know, it's a third
    paragraph!
  </p>
</section>
```

最后一个段落下面有一大块空间……为什么上下看起来不对称？

问题出在这条规则上：

```css
p {
  margin-bottom: 1em;
}
```

这条规则本意是在每个段落之间加间距，但它 *同样作用在了最后一个段落上*。我们可以在 DevTools 里看到这一点：

![Screenshot showing the margin on the final paragraph](../../images/01_fundamentals_recap_04_margin_on_last_paragraph.png)

正如我们会在下一个模块学到的，那块橙色矩形代表 *margin（外边距）*。而我们并不希望最后一个段落底部也有这段外边距！

可以这样修复：

```html
<style>
  p {
    margin-bottom: 1em;
  }
  p:last-child {
    margin-bottom: 40px;
  }
</style>

<section>
  <p>This is a paragraph!</p>
  <p>This is another paragraph!</p>
  <p>
    What do you know, it's a third
    paragraph!
  </p>
</section>
```

**它的工作方式是：** `:last-child` 伪类只会选择那些 *在其容器中位于最后一个位置* 的 `<p>` 标签。也就是说，它必须是父元素里的最后一个子元素。

类似地，`:first-child` 伪类会匹配父容器中的第一个子元素。例如：

```html
<style>
  li:first-child {
    color: red;
  }
</style>

<ul>
  <li>Apple</li>
  <li>Banana</li>
  <li>Carrot</li>
  <li>Durian</li>
</ul>
```

> **`:first-of-type` 和 `:last-of-type` 呢？**
>
> 除了 `:first-child` 和 `:last-child`，还有 `:first-of-type` 和 `:last-of-type`。它们 *几乎* 一样，但有一个关键差别。
>
> `:first-of-type` 取决于 HTML 标签的 *类型*。
>
> 例如，假设我们有下面这段结构：
>
> ```html
> <style>
>   p:first-child {
>     color: red;
>   }
> </style>
>
> <section>
>   <h1>Hello world!</h1>
>   <p>This is a paragraph!</p>
>   <p>This is another paragraph!</p>
> </section>
> ```
>
> 父元素 `<section>` 里的第一个子元素是 `<h1>`。而 `p:first-child` 查找的是“某个段落正好是父容器第一个子元素”的情况，所以这里不会生效。
>
> 但如果把选择器换成 `p:first-of-type`，它就 *会* 生效：
>
> ```html
> <style>
>   p:first-of-type {
>     color: red;
>   }
> </style>
>
> <section>
>   <h1>Hello world!</h1>
>   <p>This is a paragraph!</p>
>   <p>This is another paragraph!</p>
> </section>
> ```
>
> `:first-of-type` 伪类会忽略所有类型不同的兄弟元素。在这个例子中，`p:first-of-type` 会选择容器里的第一个 *段落*，不管它是不是第一个 *子元素*。
