# Grid 基尔克

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/17-grid-quirks

这个课收集了一些好奇/反直觉的东西 我偶然碰到了 CSS Grid

## 行限制

在Chrome,网格限制为1000行. 如果给1002名儿童一个隐形网格,最后3名儿童将占用同一个牢房。 你当然可以 [see an example of this behaviour](https://codepen.io/joshwcomeau/pen/VwbvNOr).

> 更新:限制已经增加!
>
> 从2021年11月发布的Chrome 96开始,网格排行限制已经达到10万列!
>
> 这么说,我们不应该 *actually* 尝试并渲染许多物品; 谷歌建议不超过1500 DOM 节点,整个页面! 如果您有您想要渲染的大量数据集, 您可以使用 **virtualization.**
>
> 虚拟化是一种使用 JS 要删除 DOM 目前未在屏幕上显示节点 。 超出本课程范围. 对于 React 德夫斯,我建议 [react-window](https://github.com/bvaughn/react-window) 布莱恩・沃恩。

## 边际崩溃

如是说 Flexbox电网儿童的空间不会崩溃 无论是哪一个方向:

边际崩溃是流程布局的一个特征,这些段落是按照 Grid 设置。

## Z指数与电网儿童合作

内 [Module 2](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/07-stacking-contexts#z-index)我们学会了如何 `z-index` 可用于在同一堆叠上下文中控制元素的堆叠顺序。

通常情况下 `z-index` 仅工作在 *positioned layout*: 需要设置元素 `position` 改为: `relative`/`absolute`/`fixed`/`sticky`但有一个例外被设计出来 CSS Grid: 网格子可以使用 `z-index` 即使它没有改变 `position` 属性。

```html
<style>
  .wrapper {
    display: grid;
  }
  
  .box.grid {
    /*
      Change me to '1' to see
      the difference!
    */
    z-index: 1;
  }
  
  .box.absolute {
    position: absolute;
    z-index: 2;
    top: 20px;
    left: 20px;
  }
</style>

<div class="wrapper">
  <div class="box grid"></div>
  <div class="box absolute"></div>
</div>
```

通过设置 `z-index` 在网格子上,它会创建堆叠上下文。

## 排着“ fr” 的怪异性

那个 `fr` 单位允许我们在网格容器中腾出更多空间。

当我们在柱子上使用它的时候,这是有道理的, 当我们在指定高度的容器内排行使用它的时候,它也是有道理的, 但是在其它情况下,事情变得有点奇怪:

```html
<style>
  .grid {
    display: grid;
    grid-template-rows: 1fr 1fr 2fr;
    gap: 16px;

    height: 300px;
  }
  
  .box {
    border: 2px solid;
  }
  /* .box.one {
    height: 100px;
  } */
</style>
<div class="grid">
  <div class="box one"></div>
  <div class="box two"></div>
  <div class="box three"></div>
</div>
```

我们给一个电网孩子一个特定的高度... 和某些原因, 影响所有行的高度?

这怪怪的学术性比实际的要强 因为我不记得曾经想用过 `fr` 单位以这种方式... 但是它可以教我们很多 关于电网算法如何工作!

录像档案馆的录像深入探讨了这个问题。 [“Grid Row ‘fr’ Weirdness”](https://courses.joshwcomeau.com/css-for-js/video-archive/010-fr-in-depth).
