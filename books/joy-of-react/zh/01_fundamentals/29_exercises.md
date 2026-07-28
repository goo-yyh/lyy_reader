# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/07.05-conditional-exercises

## 支持屏幕阅读器

我们用过 JavaScript 操作员可以有条件地将一个绿色圆圈变成在线用户名旁边,但有一个问题:当有人使用屏幕阅读器访问我们的应用程序时会发生什么?

> 什么是屏幕阅读器?
>
> 屏幕读取器是一款描述 DOM 用合成声音大声读出里面的内容 它是视力不佳或没有视力的人使用的重要工具(尽管屏幕阅读器被各类人更广泛使用,包括有阅读障碍或其他阅读障碍的人).

我们考虑一下 DOM 结构 :

```html
<ul class="friends-list">
  <li class="friend">
    Andrew
  </li>
  <li class="friend">
    <div class="green-dot"></div>
    Beatrice
  </li>
  <li class="friend">
    <div class="green-dot"></div>
    Chen
  </li>
</ul>
```

问题在于 `<div class="green-dot">` 所以屏幕读者会忽略它。 如果有人看不到屏幕,他们就不会知道这个随机的地盘是用来表示有人在线!

我们如何向使用屏幕阅读器的人们提供这些信息? 嗯,有很多有效的方法, 但我个人最喜欢的是使用一些 CSS 改为: **visually hide a chunk of text**.

这就是这个样子,用一种习惯 `VisuallyHidden` 组件 :

```jsx
<p>
  This text is shown normally.
  <VisuallyHidden>
    This text isn't on the screen, but is announced by screen readers.
  </VisuallyHidden>
</p>
```

您的任务是使用此组件在在线用户名称后添加后缀“ 在线 ” 。

**Acceptance Criteria:**

- 在线用户应在其名字后添加“在线”字样。
- 那个
  
  视觉隐藏
  
  应当使用组件来确保此文本不显示在视觉上。
- 离线用户不应受到影响。

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```jsx
> function Friend({ name, isOnline }) {
>   return (
>     <li className="friend">
>       {isOnline && <div className="green-dot" />}
>       {name}
>       {isOnline && (
>         <VisuallyHidden> (Online)</VisuallyHidden>
>       )}
>     </li>
>   );
> }
> ```

如果您想更多地了解这个组件, 并看到一个“ 适应” 版本, 能够切换开发模式中的可见度, 请检查 [the VisuallyHidden snippet](https://www.joshwcomeau.com/snippets/react-components/visually-hidden/) 在我的博客上。

> 视觉隐藏对 aria- label
>
> 你可能会在想:我们能否使用 `aria-label` 属性?
>
> ```jsx
> function Friend({ name, isOnline }) {
>   return (
>     <li className="friend">
>       {isOnline && (
>         <div
>           className="green-dot"
>           aria-label="(Online)"
>         />
>       )}
>       {name}
>     </li>
>   );
> }
> ```
>
> 那个 `aria-label` 属性是将额外的语义数据添加到我们的标记中的一种方法。 完全不影响视觉呈现,但屏幕阅读器等辅助工具会大声读取.
>
> **In this particular case, however, we can't use `aria-label`.** 这是因为 `aria-label` 只对某些类型的元素起作用,如按钮和图像. 屏幕阅读器会忽略 `aria-label` 非语义元素如 `div`.
>
> 也使用隐形文字 [works better with auto-translation tools](https://adrianroselli.com/2019/11/aria-label-does-not-translate.html);这些工具将永远翻译页面上的文本(无论它是否与 CSS 但并非总能翻译, `aria-label` 数值。
>
> 据我所知,没有发生 `aria-label` 优于无障碍专家的隐形文字。 我很久没有使用过 `aria-label`我鼓励你们也不要这样!
