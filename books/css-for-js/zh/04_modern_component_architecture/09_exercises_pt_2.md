# 锻炼(第2款)

Source: https://courses.joshwcomeau.com/css-for-js/03-components/09-exercises-pt2

现在,我们已经覆盖全球风格和插图,让我们得到一些更多的练习!

这些练习与最后一组相同: 转换一些香草...CSS 要使用的片断 styled-components 完全没有。

## 框架艺术

*Note:* 你需要用起来 [`createGlobalStyle`](https://styled-components.com/docs/api#createglobalstyle) 在这项工作中。 此方法已经导入给您, 在顶端 `/App.js` 文档。

**Solution:**

> 视频跳过 。

> 碎片?
>
> 在这个解析视频中,我用一个“碎片”将多个顶级元素从我的 `App` 组件。 我从一些困惑的学生那里听说,他们指出我根本没有介绍或解释碎片!
>
> 如果你对碎片不熟悉, 你愿意学习一点 React,可以读到:
>

>
> 是这样的 我们无法返回多个顶级元素 React。它产生语法错误:
>
> ```jsx
> function App() {
>   // 🚫 Syntax error:
>   return (
>     <p>Hello</p>
>     <p>World</p>
>   )
> }
> ```
>
> 这不是真的 React 限制,这是一个 JavaScript 一个! 这相当于我们试图做这样的事情:
>
> ```jsx
> function someFunction() {
>   // 🚫 Syntax error:
>   return (
>     "hello"
>     "world"
>   )
> }
> ```
>
> 过去,我们通过包扎我们 React a 中的要素 `<div>`:
>
> ```jsx
> function App() {
>   // ✅ Problem solved!
>   return (
>     <div>
>       <p>Hello</p>
>       <p>World</p>
>     </div>
>   )
> }
> ```
>
> 这很有效 但我们污染了 DOM 带额外 `<div>`,只是为了让 React/JavaScript 快乐!
>
> 碎片是这个问题的解决办法。 他们让我们返回多个元素 *without* 将其它内容添加到 DOM:
>
> ```jsx
> function App() {
>   return (
>     <>
>       <p>Hello</p>
>       <p>World</p>
>     </>
>   )
> }
> ```
>
> 碎片是有用的,如果你是一个 React 开发商,他们绝对是一个工具 你应该保存在你的后口袋。 你可以多了解一下这些碎片 [official docs](https://react.dev/reference/react/Fragment).
>
> 对不起,任何混乱! 我也许应该早点提到这个

## 图标按钮

在此过程中,你的任务是再次转换香草 CSS 用于 styled-components.

**Solution:**

> 视频跳过 。
