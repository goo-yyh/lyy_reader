# 有效使用 Margin

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/14-best-practices

现在你已经看到 margin collapse 会变得多么棘手，也许会想：既然 margin 有这么多坑，为什么还要用它？？

事实上，在 JavaScript 开发者中，一个越来越流行的趋势是完全放弃 margin，转而使用 padding 和布局组件的组合。styled-components 的共同创建者 Max Stoiber 写过一篇文章，谈到 [margin 是有害的](https://mxstbr.com/thoughts/margin/)。

我个人非常喜欢这个想法，但也想承认：对大多数人来说，这并不可行。除非你正在启动一个全新项目，而且整个团队都完全认同，否则你都会被 margin 绑定。你需要学习如何有效使用它，因为前端世界的大部分都依赖它。

![Cute illustration of a gluestick](../../images/02_rendering_logic_i_14_01_cute_illustration_of_a_gluestick.png)

## Margin 就像胶水

我非常喜欢 Heydon Pickering 的这句话：

> Margin is like putting glue on something before you’ve decided what to stick it to, or if it should be stuck to anything.

我会尽量避免在组件边界上添加 margin。举个例子，假设我们有一个 `VideoClip` 组件：

```jsx
function VideoClip({ src }) {
  return (
    <video
      src={src}
      style={{ margin: 32 }}
    />
  );
}
```

你可能想象的是把这个视频嵌入一篇博客文章里，并且知道自己希望它周围有一些空间……但以这种方式应用 margin，就等于还不知道要把组件粘到哪里之前，就先给它涂上了胶水。

你可能会说：“但不是啊，我知道要把它粘到哪里！就是博客文章里！”。对定制的、一次性的组件来说，这没问题……但 `VideoClip` 听起来是通用且可复用的。我可能想在很多不同地方使用它，而这些地方可能有不同的间距需求。

对于可复用组件，我们希望它们尽可能*不带主观布局假设*。因为下周你可能想创建一个 `VideoStrip` 组件，把多个视频片段无间隙地排成一排。现在问题来了：同一个组件在不同情况下需要不同数量的 margin。

**有几种解决办法。** 一种做法是让 `VideoClip` 这类组件接收 `className` prop，这样我们就可以在每次使用组件时提供合适的 `margin`。我们会在[第 3 模块](https://courses.joshwcomeau.com/css-for-js/03-components/14-escape-hatches)进一步讨论这个策略。

另一种选择是使用*布局组件*。这类组件的目的就是包裹一组元素，并提供某种共享布局。例如，[Braid design system](https://seek-oss.github.io/braid-design-system/components/Stack) 有一个 `Stack` 组件，可以在其子元素之间应用垂直间距：

```jsx
function BlogPost() {
  return (
    <Stack>
      <p>Hello world!</p>
      <VideoClip />
      <p>Yadda yadda yadda</p>
      <SomeEmbeddedThing />
    </Stack>
  )
}
```

