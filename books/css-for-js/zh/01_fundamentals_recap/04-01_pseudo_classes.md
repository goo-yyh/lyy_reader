# 伪类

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

CSS 定义了[许多伪类](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes)。下面用几个例子分别说明焦点、选择状态以及元素在兄弟节点中的位置。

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
> 按 “Tab” 可在可聚焦控件之间向前移动，按 “Shift” + “Tab” 可向后移动。浏览器和操作系统偏好可能改变哪些控件参与顺序焦点导航。Safari 也会按设计在点击按钮时不把焦点移给它；因此键盘焦点行为需要与指针行为分开测试。更多细节可参考 MDN 的[按钮焦点说明](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#clicking_and_focus)。

> **为什么焦点样式很重要？**
>
> 你可能会疑惑：为什么需要焦点样式？知道哪个元素被聚焦到底有什么帮助？
>
> 焦点样式对不使用指针导航的人至关重要，包括键盘、开关设备和语音控制用户。可见指示器会说明下一次键盘操作由哪个元素接收。除非提供同样清晰的替代样式，否则不要移除浏览器默认轮廓。
>
> 浏览器会提供默认焦点指示器，具体外观因浏览器而异。自定义焦点样式应当始终清晰可见，在所有交互状态下都与相邻颜色形成足够对比。
>
> 请不要用 `outline: none` 去移除焦点轮廓（除非你用一组更明显的样式替代它）。
>
> 可访问的焦点行为是组件功能的一部分，因此需要分别使用键盘和指针输入进行验证。

## checked

`:checked` 伪类会匹配已选中的单选按钮和复选框，也会匹配被选中的 `<option>` 元素。可以根据这个状态应用额外样式：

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

原生复选框和单选按钮只接受有限的视觉属性。只需改强调色时应优先使用 `accent-color`；如果要完全自定义控件，则必须保留其语义、焦点指示器和键盘行为。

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
    margin-bottom: 0;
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

**它的工作方式是：** 只有当某个 `<p>` 同时也是父元素的最后一个子元素时，`p:last-child` 才会匹配它。把底部外边距重置为 0，就能移除最后一个段落之后的多余空间。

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
