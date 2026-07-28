# 进度栏

Source: https://courses.joshwcomeau.com/css-for-js/03-components/18-workshop-progress

让我们建立一个 `ProgressBar`!

> 视频跳过 。

[View the solution code on Github](https://github.com/css-for-js/mini-component-library/blob/solution/src/components/ProgressBar/ProgressBar.js)

## 土著与习俗

HTML 带着一个 `<progress>` 键。 在某些情况下,您可能希望使用该元素,而不是从零开始构建某种习惯。

[Progress elements can be styled](https://css-tricks.com/html5-progress-element/)但只在Chrome和Safari上出现 即使这样,对动画的支持也很有限,而且可能有许多设计是不可能使用原生的 `<progress>`.

如果我们选择建立我们自己的要素,就像我们在本研讨会上所做的那样,我们需要确保我们的替代品与本土要素一样有用和方便。 [This MDN doc](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/progressbar_role) 解释如何正确使用这个角色.

## 弯曲角

我们可以用包裹元素来修剪所有孩子的角落 `overflow: hidden`.

```jsx
const Trimmer = styled.div`
  border-radius: 16px;
  overflow: hidden;
`;
```

这对我们的进步酒吧很有用,因为它让我们可以绕过 `<Bar />` 完全正确,因为它接近100%。

## 同心圆

当我们筑巢使用元素 `border-radius`,我们需要调整外在元素 *more curved* 比内者.

我们深入讨论这个策略 [in Module 9](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/02-radius).

## 替代办法

一些学生建议使用线性升级法来创建进步棒美学. 这可以消除对 `BarWrapper`因为我们不需要修剪孩子的角落

我之所以选择不使用这种方法有两个原因:

1. 如果我们想激活这个进步栏,基于变换的解决方案将更具流畅性和性能.
2. 用梯度来创造尖锐的边缘是有点棘手的, 它超出了我们目前所看到的。 我们会多了解这个方法
  
  模块9
  
  .

除了这些警告,用梯度来创建进步栏是完全合理的! 如果你这样做了, 你不必改变任何事情。
