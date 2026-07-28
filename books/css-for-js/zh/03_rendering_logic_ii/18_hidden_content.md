# 隐藏内容

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/18-hidden-content

在结束本模块之前，我们还有最后一件事要讲：*不可见的东西*。

隐藏内容这件事有出人意料多的细节——在 CSS 中隐藏元素有很多方式，每种方式都有不同取舍。如果不小心，可能会引入可访问性问题，或者伤害搜索引擎排名！

我们来看一些最常见的方法。

## display: none

这种方法可能是 CSS 中最广为人知的隐藏内容方式，而且非常有效。使用 `display: none` 隐藏的元素不会被绘制，也完全不会参与布局，就好像它们根本不存在。

遗憾的是，这种行为是通过 `display` 属性触发的——它已经承担了太多职责！同一个属性既用于控制元素是 block 还是 inline，也用于启用 Flexbox 和 CSS Grid。

设置为 `display: none` 的按钮无法被点击或聚焦。注意，你无法通过 Tab 遍历现有按钮来选中 “Two” 按钮：

```html
<style>
  .hidden {
    display: none;
  }
</style>

<button>One</button>
<button class="hidden">Two</button>
<button>Three</button>
<button>Four</button>
```

当它与 media queries 结合，用来在某个元素的移动端和桌面端变体之间切换时，这个属性会非常有用：

```css
.desktop-header {
  display: none;
}

@media (min-width: 1024px) {
  .desktop-header {
    display: block;
  }

  .mobile-header {
    display: none;
  }
}
```

在这个片段中可以看到，默认情况下，我们的 `.desktop-header` 是隐藏的。不过如果用户视口至少 1024px 宽，我们就通过设置 `display: block` 显示这个 header，并隐藏 *mobile* header，从一个切换到另一个。始终只会有 1 个可见：不会是 0 个，也不会两个都可见。

> 与渲染对比
>
> 如果你使用 React 这样的框架，可能会想：到底应该在 CSS 中使用 `display: none`，还是完全在 React 中管理？
>
> ```jsx
> function Widget({ showButton }) {
>   return (
>     <div>
>       {showButton && <Button>Hello</Button>}
>     </div>
>   )
> }
> ```
>
> 在很多情况下，两种选择都可以；用户体验不会受到选择影响。但有一些细节需要注意。
>

>
> 首先，如果元素可见性依赖于视口，比如上面的 `desktop-header` 示例，你绝对应该在 CSS 中用 `display: none` 来做。React 确实有一些第三方方案可以模拟 media queries，但这些方案无法很好地配合服务端渲染（预先生成 HTML 的技术）。
>
> 其次，这里有一些有趣的性能取舍。浏览器通过 `display: none` 显示或隐藏元素，明显快于 React（或类似工具）进行 reconcile，并由浏览器创建和追加一段 HTML。反过来说，使用 `display: none` 隐藏的元素仍然会占用内存，就像完全可见的元素一样。未渲染的元素真正不存在，因此不消耗内存。
>
> 如果你有非常多项目，而一次只需要显示其中一个（例如可展开的 “Frequently Asked Questions” 组件），可能会希望节省内存，一次只渲染一个。反过来，如果你计划在显示元素后立即对它做动画（例如 fade-in），如果元素已经存在于 DOM 中，过渡可能会更顺滑。
>
> 思考这些东西很有趣，但归根结底，不值得为它失眠；大多数情况下，两种选择都可以。与其提前为性能做优化，不如等到看清应用中的瓶颈在哪里，再去解决它们。

## Visibility: hidden

`visibility` 属性允许你隐藏元素，但方式略有不同。它像一件隐形斗篷；这个项目看不见，但它仍然在那里，占据空间。

这个属性不那么常用，因为通常你不希望 UI 中出现一个大洞！但有时，能够为一个即将变得可见的元素“预留空间”会很有帮助。

```html
<style>
  .answer {
    visibility: hidden;
  }
  
  /*
    Show the answer when hovered or focused
  */
  .answer-wrapper:hover .answer,
  .answer-wrapper:focus .answer {
    visibility: visible;
  }
</style>

<h2>Question: What was the first feature-length animated film ever released?</h2>
<p>Answer:
  <button class="answer-wrapper">
    <span class="answer">
      Snow White and the Seven Dwarfs
    </span>
  </button>
</p>
```

在这个例子中，你可以把鼠标移到答案区域上来显示答案。它通过把 `visibility` 从 `hidden` 切换到 `visible`（默认值）来实现。

它和 `display: none` 相比如何？试着替换一下，看看发生了什么变化。

另外，当你修改答案时会发生什么？试着把它改成只有 “Snow White”。

有时候，让一个元素在不可见时仍然控制父元素布局，会很有用！

`visibility: hidden` 还有另一个非常酷的点。**它可以被子元素选择性撤销。**

```html
<style>
  section {
    visibility: hidden;
  }

  .button.two {
    visibility: visible;
  }
</style>

<section>
  <button class="button one">
    First Button
  </button>
  <button class="button two">
    Second Button
  </button>
  <button class="button three">
    Third Button
  </button>
</section>
```

在这个例子中，我们隐藏了父级 `section`，但选择显示一个特定子元素，也就是第二个按钮。这很*不寻常*；本页其他任何方法都做不到同样的事情。通常，当父元素被隐藏时，它的所有子元素也会被隐藏，没有办法绕过。

## Opacity

最后，还有 opacity！

和其他选项不同，*opacity 不是二元的*。我们可以把它从 1 切到 0 来完全隐藏一个元素，也可以使用小数值让它半透明。

```html
<style>
  .flourish {
    opacity: 0.5;
  }
</style>

<section>
  <div class="flourish"></div>
  <div class="flourish two"></div>
</section>
```

不出所料，用 opacity 隐藏元素不会把它从 flow 中移除。事实上，使用 opacity 隐藏的项目并不*真正*隐藏：

- 按钮仍然可以被点击
- 文本仍然可以被选中
- 表单元素仍然可以被聚焦

如果不小心，我们可能会引入可访问性问题：想象我们隐藏了一组按钮，但键盘用户仍然能通过 Tab 遍历它们，却不知道焦点在哪里！单独使用 opacity 并不是一种从视图中隐藏内容的好方法。

Opacity 适合在这些情况下使用：

- 项目需要半可见
- 项目的可见性需要做动画，比如淡入淡出

我们会在[第 8 模块](https://courses.joshwcomeau.com/css-for-js/08-animations/02-transitions)学习更多关于动画的内容。

## 可访问性

我们已经看到如何使用几种不同方法在视觉上隐藏元素。但不是所有使用 Web 的人都会在屏幕上查看它。我们还需要考虑如何为使用屏幕阅读器的人提供尽可能好的体验。

### 对屏幕隐藏

来看看如何把元素从屏幕上隐藏，但仍然让使用屏幕阅读器的人能够发现它。

> 视频已跳过。

下面是视频中的 playground：

```html
import { Settings, HelpCircle } from 'react-feather';

const visuallyHidden = {
  position: 'absolute',
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  height: '1px',
  width: '1px',
  margin: '-1px',
  padding: 0,
  border: 0,
}

const App = () => (
  <>
    <button>
      <span style={visuallyHidden}>
        Contact support
      </span>
      <HelpCircle />
    </button>
    <button>
      <span style={visuallyHidden}>
        Access settings
      </span>
      <Settings />
    </button>
  </>
);

export default App;
```

下面是纯 CSS 片段：

```css
.visually-hidden {
  position: absolute;
  overflow: hidden;
  clip: rect(0 0 0 0);
  height: 1px;
  width: 1px;
  margin: -1px;
  padding: 0;
  border: 0;
}
```

`clip` 属性是 `clip-path` 的旧别名。`clip-path` 允许我们从元素中裁切形状；我们会在[第 9 模块](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/08-clip-path)进一步探索它。

最后，可以[查看我的自定义 `VisuallyHidden` 组件](https://www.joshwcomeau.com/snippets/react-components/visually-hidden/)。

> aria-label?
>
> 还有另一种常见方式可以为屏幕阅读器添加注释：通过 `aria-label` HTML 属性：
>
> ```jsx
> <button aria-label="Contact support">
>   <HelpCircle />
> </button>
> ```
>
> 这个方案可行，但不如 Visually Hidden 方法好。
>
> 我不是可访问性专家，所以不知道所有潜在问题，但其中一个例子是：[自动翻译服务](https://adrianroselli.com/2019/11/aria-label-does-not-translate.html)会忽略 `aria-label`，但会捕获并翻译 visually-hidden 的子元素。
>
> 有时 ARIA 属性是必要的，但作为一般规则，如果我们*可以*使用 visually hidden 方法，就应该使用。体验会更可访问。

### 对屏幕阅读器隐藏

`.visually-hidden` 片段让我们可以向有视力用户隐藏内容，同时让使用屏幕阅读器的人仍然能访问它。但如果我们想做相反的事情呢？

有时，一个 DOM 节点服务于某种视觉目的，但我们不希望使用屏幕阅读器的人访问它的内容。我们偶尔需要告诉屏幕阅读器忽略某些 markup。

例如：课程后面我们会学习如何创建这个[上升链接效果](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/08.04-exercises#rising-nav-link)：

为了让这个效果工作，我们需要复制文本内容，类似这样：

```html
<a href="/">
  Go Home
  <span class="revealed">
    Go Home
  </span>
</a>
```

屏幕阅读器会把它读作 “Go home go home”，这并不理想！

我们可以使用 `aria-hidden` 属性告诉屏幕阅读器忽略某个元素：

```html
<a href="/">
  Go Home
  <span class="revealed" aria-hidden="true">
    Go Home
  </span>
</a>
```

这个属性对布局/视觉呈现没有影响。它只由屏幕阅读器软件使用。

> 涉及可聚焦元素时要小心！
>
> `aria-hidden` 指令会阻止其中的文本被朗读，但不会把任何后代从 tab 顺序中移除。
>
> 例如：
>
> ```html
> <p aria-hidden="true">
>   This paragraph contains <a href="/">a link</a>.
> </p>
> ```
>
> 当屏幕阅读器用户通过 Tab 遍历页面上的元素时，仍然能够访问这个段落里的链接。
>
> 好在新的 "inert" 属性允许我们指示屏幕阅读器忽略交互内容：
>
> ```html
> <p inert aria-hidden="true">
>   This paragraph contains <a href="/">a link</a>.
> </p>
> ```
>
> 这个属性拥有广泛浏览器支持，自 [2023 年初以来所有现代浏览器](https://caniuse.com/mdn-api_htmlelement_inert)都支持它。如果你需要 100% 浏览器支持，也可以使用 [WICG polyfill](https://github.com/WICG/inert)。

