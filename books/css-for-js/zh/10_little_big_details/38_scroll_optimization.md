# 滚动优化

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/10.04-scroll-optimization

我们可以增加一些方便的优化, 来改进滚动的经验。

## 滚动边距

正如我们所见 [the Smooth Scrolling lesson](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/10.01-smooth-scrolling),单击链接将滚动页面,使匹配的标题坐落在视图的顶端。

但如果你有一个固定或粘糊糊的页眉呢? 在这种情况下,标题将隐藏在该要素后面:

这曾经是一个相当烦人的问题 要解决, 但幸运的是,它变得相当容易: `scroll-margin-top` 财产!

```css
h2 {
  scroll-margin-top: 6rem;
}
```

我们正在定义一个元素在被卷进视野时应该从景点顶部坐的距离! 你可以用不同的值进行实验,直到找到一个感觉正确的值.

这是它的效果:

> 浏览器支持
>
> 很高兴 `scroll-margin-top` 这是 [very well supported](https://caniuse.com/?search=scroll-margin-top),在所有现代浏览器中工作。

## 避免基于滚动的布局变化

您是否听说过 CLS( 模拟布局 Shift) 的衡量标准 ?

由Google创建,CLS是衡量页面上有多少移动的尺度,一般是在页面加载时的头几秒钟.

我已经更新了 [Module 7 Workshop](https://courses.joshwcomeau.com/css-for-js/07-css-grid/18-workshop) 以同步加载数据,并创建一些不可取的布局变化 :

优化CLS很重要有两个原因:

1. 布局轮班很不愉快! 他们又吵又乱,还会让你误点击错东西
2. 从2021年开始,Google已经将CLS纳入其搜索排名算法,这意味着专注于CLS可以帮助改进SEO.

CLS的度量衡有两件事:移动了多少项,转变有多重要. 一个小像素移动的小图标不会被评价为一个大元素弹射到视野中,将所有内容推向下.

优化CLS是一个巨大的话题, 但是有一个快速的胜利 我们可以完全解决 CSS 边 :

```css
body {
  overflow-y: scroll;
}
```

这个 CSS 属性确保页面将 *always* 拥有一个可见的卷轴条,即使页面不够高,不足以证明一个。

为什么这是好事? 当滚动条弹出到视图中时, *it causes a layout shift*。页面上的每个元素向左移几个像素,为滚动条* 腾出空间。

注意每件事物在页面太高无法适应时是如何变化的:

虽然听起来很疯狂,但我们可以大幅提高我们的CLS分数,确保页面以滚动条开头,而不是等待数据加载后出现. 推特用户Tim Vereecke看到 [massive CLS improvement](https://twitter.com/TimVereecke/status/1239454788116533248) 通过做出这一改变。

取决于您是否想要在该网站进行这项工作,或者仅在您知道的所有数据加载后需要滚动条的页面上进行这项工作。

> 一个现代的解决办法!
>
> 我们需要考虑这个问题,这有点令人烦恼;一个卷条出现不应该造成问题!
>
> 自从我创造了这个教训,一个固定的到来。 新的计划 `scrollbar-gutter` 属性让我们为滚动条保留100%的时间空间,无论是否有滚动条。 我们这样使用它:
>
> ```css
> html {
>   scrollbar-gutter: stable;
> }
> ```
>
> 当我在2026年5月写这封信时, 所有主要浏览器都可以使用这个属性, [browser support is up to 93%](https://caniuse.com/mdn-css_properties_scrollbar-gutter).
>
> 大部分情况下这些地产都很有效, 但我注意到有些怪癖, `position: fixed` 元素。 也不可能在默认情况下继承, 因此您想要将声明添加到任何关键的滚动容器中。
>
> 学多一点 [detailed blog post by Bramus](https://www.bram.us/2021/07/23/prevent-unwanted-layout-shifts-caused-by-scrollbars-with-the-scrollbar-gutter-css-property/)!

> 滚动容器副作用
>
> 当我们加入 `overflow-y: scroll` 页:1 `body` 标签,我们把它变成一个 [scroll container](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/14-overflow#scroll-containers)。这意味着,与其有一个基于文档的页面卷轴,不如在身体元素中滚动。
>
> 这会导致一些奇怪的虫子. 例如,在全屏视频时,会导致用户的滚动位置丢失. 当他们关闭视频时,会发现他们已被卷到顶部. 我并不完全清楚为什么会发生这种情况,但我怀疑这与全面筛选"折叠"页面,浏览器无法准确恢复卷轴容器中的卷轴位置有关.
>
> 这招还是值得的 至少直到 `scrollbar-gutter` 陆地! 如果全屏视频是您产品的核心部分,请务必仔细测试,也许可以避免.

### 其他 CLS 赢

我学到了一些关于优化CLS的其他技巧:

### 固定图像大小

除非给图像一个宽度和高度,否则在图像完成加载之前浏览器不会知道它们的尺寸. 因此,图像默认为0px宽和0px高,当图像负载时会出现大布局变化!

为了防止这种情况,我们需要具体说明以下两项措施: CSS 属性 :

- 宽度
- 高度
- 边角

`aspect-ratio` 意思是即使图像是流畅的 / 用容器缩放,我们也能解决这个问题!

这确实意味着在图像负载之前,你需要知道图像的内在维度. 如果图像是动态的,这可能很棘手,但您可以通过将图像维度存储在您的数据模型中来解决这个问题(例如,如果博客文章有图像,请务必存储图像) `width` 和 `height` 在数据库中,不只是 `src`!).

如果全部失败, 您总是可以指定一个固定大小, 并使用 `object-fit: cover` 保证它不会被压扁!

### 分组装入

在新时代 Grid 上面的时代例子,我们经历了许多布局的转变,因为我们有多个独立的区块,每个区块都有各自独立的数据要求.

我们可以通过"组合"事物来改善经验. 比如,也许我们可以等到 *all* 主网格中的故事在显示前已装入完成 *any* 其中:

```js
function App() {
  const [mainStory, setMainStory] = React.useState(null);
  const [secondaryStories, setSecondaryStories] =
    React.useState(null);
  const [opinionStories, setOpinionStories] = React.useState(null);

  const areAllStoriesLoaded =
    !!mainStory &&
    !!secondaryStories &&
    !!opinionStories;

  if (!areAllStoriesLoaded) {
    return <Spinner />
  }

  return (
    /* Regular app here */
  );
}
```

这是一个取舍;我们减少布局变化的次数,但也意味着用户不会看到任何故事,直到他们看到 *all* 装入;在缓慢的连接上,这可以产生很大的影响!

在未来,工具如 React 悬疑会帮助解决这个问题。 现在,你需要 提出正确的取舍 对于你的具体使用案件。
