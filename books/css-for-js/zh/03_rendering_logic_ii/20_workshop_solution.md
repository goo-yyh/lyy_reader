# Workshop Solution

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/20-character-workshop-solution

> 将 workshops 现代化
>
> 2024 年 12 月，我把许多 workshops 更新为使用 Vite，这是一个面向 React 应用的现代构建工具。之前它们使用的是 *create-react-app*，而这个工具已经不再积极维护。此页的讲解视频仍然是使用这个 workshop 的旧版本录制的。
>
> Solution 代码本身没有变化，但你可能会注意到本地仓库和视频里展示的仓库之间有一些差异。例如，有些文件扩展名从 `.js` 改成了 `.jsx`，因为 Vite 不支持在 `.js` 文件中使用 JSX。
>
> 每个 solution 视频下方，你都会找到一个指向 Github 上 solution 代码的链接。这份代码*已经*更新为使用 Vite，所以请把它当成所有练习答案的“事实来源”，而不是视频中看到的内容。
>
> 如果这些差异造成困惑，先提前说声抱歉！如果你发现任何错误，或者有任何问题，请在[我们的社区 Discord](https://courses.joshwcomeau.com/css-for-js/00-introduction/03-community) 告诉我。

## Exercise 1：Footer link color

> 视频已跳过。

- 在 Github 上查看代码

## Exercise 2：Layout

> 视频已跳过。

> SVG 折叠了？
>
> 如果你跟着这个视频一起写代码，会注意到一件有趣的事。大约到视频中段时，你的 SVG 高度会变成 0px，并且完全不可见。
>
> **到视频结束时，一切都会是正确的。** 但是，如果你正在视频中段，疑惑为什么没有得到视频里看到的结果，可以继续读下面的解释：
>

>
> 在视频中段左右，我应用了下面这段代码：
>
> ```html
> <style>
>   .characterWrapper {
>     position: fixed;
>     top: 15%;
>     left: 60%;
>     min-height: 500px;
>   }
>
>   .character {
>     height: 100%;
>   }
> </style>
>
> <div class="characterWrapper">
>   <svg class="character">
>     <!-- SVG stuff here -->
>   </svg>
> </div>
> ```
>
> 如果你今天在浏览器中尝试这段代码，SVG 会变成 0px 高并且不可见。它不会像视频里那样显示成大约 250px 高。
>
> **为什么它是 0px 高？** 这其实完全说得通！正如我们在[上一个模块](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/11-height)学到的，基于百分比的高度可能会很古怪。
>
> 来想一想。SVG，也就是 `.character`，有 `height: 100%`。这意味着它应该占满父元素的完整高度。但是，**只有当父元素高度已知时，这才会生效。**
>
> 父元素 `.characterWrapper` 没有设置高度。它设置的是 `min-height: 500px`。乍一看，我们很容易觉得这已经足够了，但其实不是。一个子元素是“至少 500px”的 100%，这到底意味着什么？
>
> 记住，在 CSS 的大多数布局模式中，height 会“向树下方看”。我们需要知道子元素有多大，才能计算父元素的尺寸，因为父元素会按需增长和收缩，以容纳它的子元素。
>
> 我们知道 `.characterWrapper` 不会小于 500px，但它仍然可能是从 500px 到无限大的任意高度。这不是一个“已知”值。因为它不是已知值，我们就落入了无限循环陷阱：子元素说“我想成为你高度的 100%！”，父元素说“我想变成你需要的大小！”。
>
> 当遇到这样的无限循环时，`height: 100%` 不会产生效果。它相当于不存在。这里看到的正是这个情况：父元素 `.characterWrapper` 的高度是 500px。子元素完全没有高度，因为 `height: 100%` 不是有效的。
>
> **该怎么修复？** 我们需要让 `.characterWrapper` 拥有一个已知高度。可以给它设置显式的 `height`，而不是 `min-height`。
>
> 在视频中，我们用另一种方式解决了这个问题。我们添加了 `bottom: 5%`。因为父元素同时有 `top` 和 `bottom`，高度就可以被计算出来！如果我们知道元素距离屏幕上下两条边分别有多远，就能算出它的高度。既然高度已知，子元素的 `height: 100%` 就会重新生效。
>
> 所以：到视频结束时，我们得到的是一个能在所有主流浏览器中工作的方案。这个奇怪行为只影响视频中间“半完成”的状态。
>
> **为什么它在视频里对我有效？** 我的猜测是，当时 fixed-position 父元素里的 SVG 存在一个边界情况 bug，而这个 bug 后来已经被修复了。

- 在 Github 上查看代码

## Exercise 3：Overflow

> 视频已跳过。

- 在 Github 上查看代码

> 改进可访问性
>
> 为了让这个应用对依赖键盘或屏幕阅读器的人可访问，我选择把每个选项都做成 `<button>`，并使用 `aria-pressed` 表示当前选中的选项：
>
> ```jsx
> <button
>   {...delegated}
>   aria-pressed={isSelected}
>   className={styles.toggleButton}
>   style={{ backgroundColor: color }}
> >
>   <span className="visually-hidden">{label}</span>
>   {children}
> </button>
> ```
>
> 这种实现的一个副作用是：对键盘用户来说，它有点繁琐。每个选项都是自己的 `<button>`，这意味着用户必须逐个 Tab 遍历每一个选项。合计超过 50 个选项时，要一路 Tab 过整个页面会非常多！
>
> 更好的方案是使用 *radio buttons*。当一个 radio button 获得焦点时，可以用左右方向键在选项之间移动，而 Tab 键会在不同的 radio button *组*之间跳转。
>
> 下面是这种替代方案的一个简单草图：
>
> ```html
> <style>
>   input[type="radio"] {
>     /*
>       Stretch the radio button
>       to cover the entire button:
>     */
>     position: absolute;
>     inset: 0;
>
>     /*
>       Remove all built-in styling
>       so that it doesn't look like
>       a radio button:
>     */
>     appearance: none;
>     -webkit-appearance: none;
>   }
>
>   /*
>     Add styling to make clear which
>     option is currently selected:
>   */
>   input:checked + label {
>     background: green;
>   }
> </style>
>
> <h2>Bodies</h2>
> <div class="button-row">
>   <div class="button-wrapper">
>     <input
>       type="radio"
>       name="body"
>       id="body-01"
>       value="01"
>     />
>     <label for="body-01">
>       <span class="visually-hidden">
>         body
>       </span>
>       01
>     </label>
>   </div>
>   <div class="button-wrapper">
>     <input
>       type="radio"
>       name="body"
>       id="body-02"
>       value="02"
>     />
>     <label for="body-02">
>       <span class="visually-hidden">
>         body
>       </span>
>       02
>     </label>
>   </div>
>   <div class="button-wrapper">
>     <input
>       type="radio"
>       name="body"
>       id="body-03"
>       value="03"
>     />
>     <label for="body-03">
>       <span class="visually-hidden">
>         body
>       </span>
>       03
>     </label>
>   </div>
> </div>
> <h2>Faces</h2>
> <div class="button-row">
>   <div class="button-wrapper">
>     <input
>       type="radio"
>       name="face"
>       id="face-01"
>       value="01"
>     />
>     <label for="face-01">
>       <span class="visually-hidden">
>         face
>       </span>
>       01
>     </label>
>   </div>
>   <div class="button-wrapper">
>     <input
>       type="radio"
>       name="face"
>       id="face-02"
>       value="02"
>     />
>     <label for="face-02">
>       <span class="visually-hidden">
>         face
>       </span>
>       02
>     </label>
>   </div>
>   <div class="button-wrapper">
>     <input
>       type="radio"
>       name="face"
>       id="face-03"
>       value="03"
>     />
>     <label for="face-03">
>       <span class="visually-hidden">
>         face
>       </span>
>       03
>     </label>
>   </div>
> </div>
> ```
>
> 使用键盘，试着选择不同选项。你应该会注意到，Tab 键会在*分组*之间移动，而左右方向键允许你选择具体选项。
>
> （如果你在 macOS 上使用 Safari，可能需要[调整一个全局设置](https://www.scottohara.me/blog/2014/10/03/link-tabbing-firefox-osx.html)，才能通过 Tab 遍历 radio buttons。）

## Exercise 4：Perspective

> 视频已跳过。

- 在 Github 上查看代码

你也可以在 Github 上[查看 solution 的全部改动](https://github.com/css-for-js/character-creator-v2/compare/solution)，覆盖所有练习。

## Stretch goal quirk

遗憾的是，我没有 stretch goal 的 solution，但我*确实*想提一下 Discord 成员 bjrmatos 发现的一个有点古怪的问题：在移动端，会出现一个神秘的水平滚动条！

我们会在[第 5 模块](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/13-scrollburglars)更深入讨论奇怪的水平滚动条，不过如果你尝试了 stretch goal，并被这个奇怪现象卡住，我觉得值得快速绕一下路。

我在这个 Video Archive 视频中解释了发生了什么：

- Video Archive video：Mysterious Workshop Scrollburglar

## 进入新模块！

恭喜你完成了 Module 2！这个模块处理的是这门语言里一些最复杂的机制。

如果你在 stacking contexts 和新的布局模式上仍然感觉有点不稳，**这没关系！** 在这门课程后面，我们还有大量机会练习这些想法 😄

如果还有任何概念让你觉得模糊，*请在 Discord 上提出来！* 我们的社区存在的目的，就是帮助像你这样的学生穿过这些复杂部分，并发展出对 CSS 更深入的理解。
