# 练习

## 支持屏幕阅读器

我们已经使用 JavaScript 运算符，在在线用户的名字旁有条件地渲染绿色圆点。但这里存在一个问题：使用屏幕阅读器的用户访问应用时，会得到什么信息？

> 什么是屏幕阅读器？
>
> 屏幕阅读器是一种解析 DOM 并使用合成语音朗读其内容的软件。对于视力较弱或完全失明的人来说，它是至关重要的工具；此外，阅读障碍患者等许多其他人群也会使用屏幕阅读器。

先看看下面的 DOM 结构：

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

问题在于，`<div class="green-dot">` 没有任何语义，因此屏幕阅读器会忽略它。无法看到屏幕的用户不会知道，这个 `div` 表示某人当前在线。

怎样才能把这条信息传达给屏幕阅读器用户？有效方案有很多，这里推荐使用 CSS **从视觉上隐藏一段文本**。

下面通过自定义的 `VisuallyHidden` 组件演示其用法：

```jsx
<p>
  This text is shown normally.
  <VisuallyHidden>
    This text isn't on the screen, but is announced by screen readers.
  </VisuallyHidden>
</p>
```

你的任务是使用这个组件，在在线用户的名字后添加后缀 “(Online)”。

**验收标准：**

- 在线用户的名字后应添加文本 “(Online)”。
- 使用 `VisuallyHidden` 组件，确保这段文本不会显示在屏幕上。
- 离线用户不应受到影响。

**解答：**

> 解答代码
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

> VisuallyHidden 与 aria-label
>
> 你可能会想：能否改用 `aria-label` 属性解决这个问题？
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
> `aria-label` 属性可以为标记添加额外的语义信息。它完全不会改变视觉呈现，但屏幕阅读器等辅助工具会朗读它的值。
>
> **不过，在这个具体场景中不能使用 `aria-label`。** `aria-label` 只适用于按钮和图像等特定类型的元素；屏幕阅读器会忽略 `div` 这类非语义元素上的 `aria-label`。
>
> 视觉隐藏文本还[更适合自动翻译工具](https://adrianroselli.com/2019/11/aria-label-does-not-translate.html)：这些工具总会翻译页面中的文本，无论它是否被 CSS 隐藏，却不一定会翻译 `aria-label` 的值。
>
> 据作者了解，无障碍专家并不会在任何场景中优先推荐 `aria-label`，而不是视觉隐藏文本。作者已经很久没有使用 `aria-label`，也建议你尽量避免使用它。
