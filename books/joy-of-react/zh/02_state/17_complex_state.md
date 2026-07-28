# 复杂状态

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/06-complex-state

目前为止,我们已经看到 如何储存数字和弦 React 状态。 然而,在许多现实世界中,我们所处的状态将更为复杂,如物体或阵列。

例如: 不久前,我建造了一个 [gradient generator tool](https://www.joshwcomeau.com/gradient-generator/)。用户可以选择2至5种颜色,我们将利用这种状态生成梯度。

你会如何追踪州里的颜色?

就我而言,我创造了一个 `colors` 状态变量。 它拥有一系列字符串:

```jsx
const [colors, setColors] = React.useState(['#FFD500', '#FF0040']);
```

React 不管我们国家是什么类型 我们可以存储数字或字符串或数组或对象. 我们甚至可以储存 *functions* 如果我们愿意的话,在状态下!

**But there's a catch:** React 状态变化必须是 *immutable*。当我们呼叫 `setColors`我们需要提供 *brand new* 数组。 我们不应该改变 阵列或物体的状态。

不可改变性是一个大话题 JavaScript一个我们会在前面的课上 和整个课程中

> 任务与变异
>
> 在上这些课之前,必须了解“任务”和“任务”之间的区别。 有个关于这个话题的教训 JavaScript 初标. 如果你已经不太舒服 JavaScript我建议在继续之前先看看:
>
> - 任务V. 变异
>
>   👀
