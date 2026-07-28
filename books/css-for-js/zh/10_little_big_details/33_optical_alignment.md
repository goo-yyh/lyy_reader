# 光学对齐

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/09-optical-alignment

假设我们进入一个装有32px的容器:

这个盒子甚至有铺垫,每边32px. 但是,如果我们真的测量它,我们会发现 垫子远非对称:

![The results above showing the measurements](../../images/10_little_big_details_33_01_the_results_above_showing_the_measurements.png)

为什么上面有这么多多余的垫子?

因为我们不是从容器到人物本身的测量. 我们正在测量到 *text selection box*:

![The results above showing the measurements](../../images/10_little_big_details_33_02_the_results_above_showing_the_measurements.png)

这是不幸的,因为它意味着 如果我们使用对称的垫, 我们的元素会 *appear* 错联!

我们不应根据数学值调整事物,而应依据数学值调整事物。 *perceived symmetry*。这被称为 **optical alignment.**

我们在这个课程中已经触及到光学校正问题。 在这个教训中,我们要更深入地了解为什么这是个问题,看看如何解决.

## 翻译设计

为了理解为什么这是一个问题,我们需要考虑如何在像Figma这样的设计软件中进行打字.

下面是相同的文本,大小相同,在Figma中渲染:

![](../../images/10_little_big_details_33_03_figma_leading.png)

在设计软件中,文本节点将有一个 *tiny* 周围的空间(底部的空间较多的原因是 字母下降,比如 `j` 或 `p`).

所以即使我们使用 *exact same values* 我们可以看到在法格玛的列表。 这些数字不能被信任,因为打字在设计软件和网络之间处理不同.

我们将在此视频中探索:

> 视频跳过 。

用我的"宝藏之旅"条目 更多地了解测量屏幕上的距离 [“Measuring Pixels”](https://courses.joshwcomeau.com/css-for-js/treasure-trove/008-pixel-measurement).

## 调和光学对齐和设计符号

在现代设计系统中,常用的是与特定像素/rem值相对应的空间符号.

要使用 Tailwind 例如:您通常使用工具类,而不是应用像素值进行粘贴:

- 页:1
  
  : 0.25rem
- 页:1
  
  : 0.5rem
- 页:1
  
  : 0.75亿rem
- 第4页
  
  : 1rem
- 页:1
  
  : 1.25rem
- ...... 诸如此类

这些间距制度的目标是确保应用程序间距一致,以便从有限的尺度上选择一切可能的空间。 这将是伟大的 *if* 网络上的间隔在内部是一致的。 但正如我们所见,它不是。

具有讽刺意味的是,通过专门从这样的间隔系统中选择值,你正在确保你的应用会有不一致的间隔.

如果间距对您很重要,您唯一真正的选择是走出比额,并在必要时适用按声间隔。

> 今后的解决办法
>
> 这是一个已知的问题,目前正在研究中。
>
> 起草 `text-box-trim` 和 `text-box-edge` 属性将使我们能够去掉这个额外的垂直空间,更接近于设计软件中文本的设置方式(坦率地说,所有不是网络的地方)。
>
> 很不幸,现在还很早 [hasn't been implemented in any browsers](https://caniuse.com/css-text-box-trim).
>
> 现在,我们需要 解决这个问题艰难的方式。

## 工具组件

与通知徽章中的号码一样,我创建了一个通用组件:

```jsx
function ShiftBy({
  x = 0,
  y = 0,
  children,
  as = "div",
  style = {},
  ...delegated
}) {
  const Element = as;

  return (
    <Element
      style={{
        ...style,
        transform: `translate(${x}px, ${y}px)`,
      }}
      {...delegated}
    >
      {children}
    </Element>
  );
}
```

此组件像这样使用 :

```jsx
<Notifications>
  <ShiftBy y={1}>
    {numOfNotifications}
  </ShiftBy>
</Notifications>
```

拥有一个功用部件,很容易对光学校正进行快速调整。

在我们需要取消一些垫子的情况下,比如"Hello World"标题的例子,我们应该使用负差而不是 `transform: translate`。本部分可以更新,以支持变换或负边距,使其更加有用!*

## 像素完美

我发表一篇博客文章, 它以这一课中讨论的想法为基础。

此处阅读:“[Chasing the Pixel-Perfect Dream](https://www.joshwcomeau.com/css/pixel-perfection/)”.
