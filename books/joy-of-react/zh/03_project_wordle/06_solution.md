# 解决方案

Source: https://courses.joshwcomeau.com/joy-of-react/project-wordle/06-solution

## 作业1:猜测输入

> 提示
>
> 这项工作需要我们把文字输入和表格连接起来。 检查一下 [Data Binding](https://courses.joshwcomeau.com/joy-of-react/02-state/04.01-data-binding) 和 [Form Submission](https://courses.joshwcomeau.com/joy-of-react/02-state/04.02-on-click-parable) 复习课!

> 视频跳过 。

- 查看解决方案代码 Github

你可以更多地了解 `npm run new-component` 图标 [“Getting Started” video](https://courses.joshwcomeau.com/joy-of-react/project-wordle/04-overview).

> 从“minLength”切换为“模式”
>
> 在以上视频中,我提到 `minLength` 属性有时似乎不起作用。 其他几个学生也遇到了这个问题。 事实证明,令人困惑的是, `.toUpperCase()` 是责备!
>
> 我之所以没有在录像中遇到问题, 问题发生在 `.toUpperCase()` 方法实际更改输入的字符。
>
> 这不是一个问题 React 具体地说,我用香草复制了同样的问题 JavaScript 和 HTML由于某种原因,改变 `value` 输入导致 `minLength` 属性为失败。
>
> 为了解决这个问题,我更新了解决方案,以便使用 `pattern` 验证属性 :
>
> ```jsx
> <input
>   required
>   minLength={5}
>   maxLength={5}
>   pattern="[a-zA-Z]{5}"
>   title="5 letter word"
> />
> ```
>
> 那个 `pattern` 属性用途 [Regular Expression syntax](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions)。具体地说,我们在这里说的是,可接受的字符是字母(`[a-zA-Z]`)),并且应该有确切的5个. `{5}`.
>
> 我们还加上: `title` 用于澄清的属性; 如果用户试图提交表单, 而验证未满足, 他们将被显示这样的消息 :
>
> ![An input with the text “HIYA”. The tooltip says “Please match the requested format: 5 letter word”](../../images/03_project_wordle_06_01_an_input_with_the_text_hiya_the_tooltip_says_please_match_the_requested_format_5.png)
>
> 我决定留下来 `minLength` 和 `maxLength` 虽然他们被推翻了 `pattern`希望浏览器有一天能解决这个问题 我们可以删除 `pattern` 和 `title`.
>
> 我也取消了条件 `window.alert` 也从解决方案, 因为这种验证是可靠的。

> 缺少帮助圈?
>
> 在以上视频中,页面右上角出现了一个帮助圈. 你可能想知道为什么你的项目不包括这个图标.
>
> 当我录制这段视频时,我创造了一个帮助组件,提供了游戏内容的背景,但游戏的代码却结束了非三角,我担心会分散你对手头任务的注意力. 所以我把它从你正在研究的项目中移除了。
>
> 抱歉弄错了!

## 演习2:跟踪猜测

> 提示
>
> 在我们 `Game` 组件,我们可能想要在状态下保存的数组中跟踪用户的猜测。
>
> 你不妨重新审视一下 [Iteration lessons](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/06-iteration).

> 视频跳过 。

- 查看解决方案代码 Github

我们看到一些现代的 JS 这其中的诡计,包括 [spread syntax 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/12-rest-spread), [array destructuring 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/06-array-destructuring),以及 [object destructuring 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/05-object-destructuring)中的相关经验教训。 JavaScript 初等奖单元,如果你不知道他们是怎么工作的!

## 练习3: 猜测槽

> 提示
>
> 你需要为每个猜想生成一堆方块. 可用提供的 [`range` utility](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/08-range-util).

> 视频跳过 。

- 查看解决方案代码 Github

## 动作4:游戏逻辑

> 提示
>
> 在此过程中,我们需要有条件地适用 CSS 课程。 我们从中看到一些这方面的例子。 [Styling exercises](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/09.02-styling-exercises).

> 视频跳过 。

- 查看解决方案代码 Github

> 不同的结构?
>
> 几位学生对此采取了不同的做法: *before* 添加到州,像这样:
>
> ```jsx
> function Game() {
>   const [guesses, setGuesses] = React.useState([]);
>
>   function handleSubmitGuess(tentativeGuess) {
>     const checkedGuess = checkGuess(tentativeGuess, answer);
>     setGuesses([...guesses, checkedGuess]);
>   }
>
>   return (
>     <>
>       <GuessResults guesses={guesses} />
>       <GuessInput handleSubmitGuess={handleSubmitGuess} />
>     </>
>   );
> }
> ```
>
> 在目前这个阶段,我们仍然在对基本原理感到舒适,任何一种解决方案都是100%有效的. 你绝对可以这样解决的!
>
> 这么说来,我的一个“快乐的做法”就是储存 *minimum amount* 在状态下,并尽可能地得到一些东西。
>
> [Later in the course](https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/03-deriving-state)我同意为什么我宁愿将“粗略”猜想储存在状态中。 你现在不必担心了

> 进口而不是传递道具?
>
> 在我的解决办法中,我通过了 `answer` 通过应用程序,以便我们 `Guess` 组件可以判断该猜测是否正确。
>
> 有些学生则通过输出正确答案并输入到 `Guess.js` ,并想知道这是否是一个可以接受的方法。
>
> **This is totally valid.** 老实说,它使代码更简单!
>
> **So why didn't I do it this way?** 好吧,这是捕捉: 它只工作于 *immutable data.* 我们不能更新或更改进口品
>
> 这个项目的拉伸目标之一是实施"重新开始"的功能,用户可以再次从全新的单词开始. 这样的话 `answer` 因此我们不能依赖进出口。
>
> 同样,在现实世界的项目中, 我们经常处理从数据库中提取的数据, 然后通过网络发送。 在这种情况下,我们也不能依赖进出口,因为数据不是 *known* 一开始。
>
> 因此,对于这次演习, **either approach is acceptable.** 如果你想给拉伸球一个机会,你总能晚点再重构!

## 第5次演习:输赢

> 提示
>
> 为了追踪游戏的状态,我建议创建一个 `status` 可持有3个可能值的变量: `running`, `won`,以及 `lost`.
>
> 然后,我们可以有条件地根据这一地位制作一个旗帜。 没有横幅 `running`,为 `won`,并有一个丢失的横幅 `lost`.
>
> 你不妨回顾一下 [Conditional Rendering with &&](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/07.02-and-and).

> 视频跳过 。

- 查看解决方案代码 Github

您可以查看所有最终代码 [on the “solution” branch](https://github.com/joy-of-react/project-wordle/compare/solution) 打开 Github.

## 扩展目标

- 查看解决方案代码 Github

这个解决方案解决了所提供的两个拉伸目标实例:

1. 添加可见的键盘 。
2. 在游戏结束时添加“ 重新开始” 按钮 。
