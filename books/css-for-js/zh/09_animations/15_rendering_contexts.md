# 渲染上下文

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/14-3d-rendering-contexts

到目前为止,我们已经看到 如何制造的东西 *appear* 3D,带 `perspective` 属性。

以下是一个实例,说明如何在3D变换的同时,利用这个地产来制造“titing”牌. **Hover/focus the cards** 看到它们倾斜:

这个演示结合了我们从这个模块学到的很多东西:

- 在悬浮/聚焦时,每张卡沿X轴旋转-35度. 我们正在用动画效果
  
  “过渡”财产
  
  .
- 我们想让卡片沿着它们的顶端旋转 所以我们已经设定了
  
  “变种原产地”
  
  以更改元素的来源。
- 我们希望所有的牌都一样
  
  视角预测
  
  因此,我们设置
  
  视图: 500px
  
  共享
  
  剪贴机
  
  父关系。 左右两侧的卡片会向中心倾斜.

**There are a number of problems with this demo, however.**

你可能已经注意到最大的问题: 右倾的牌 *in front* 其兄弟姐妹:

**Why does this happen?** 我们正在3D空间里旋转牌,但是它们仍然被堆放 [stacking context stuff](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/07-stacking-contexts) 我们在第二单元学到的 具体来说,因为我们没有用过 `z-index`,堆叠顺序由 DOM 顺序;五牌坐于四牌前,四牌坐于三牌前等.

所以说,嗯。 我们 *could* 手动调整 `z-index` 每张牌上,中间牌就放在前面... 也许是这样的?

![Screenshot of the above UI, showing the middle card with z-index 3, the cards on either side with z-index 2, and the cards at each end with z-index 1](../../images/09_animations_15_01_screenshot_of_the_above_ui_showing_the_middle_card_with_z_index_3_the_cards_on_either_side_with_z_index_2_and_the_cards_at_each_end_with_z_index_1.png)

这会起作用的, **but there's a better option.**

导言 `transform-style` 属性 :

```html
<style>
  .wrapper {
    transform-style: preserve-3d;
    perspective: 500px;
  }
</style>

<div class="wrapper">
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/chrome.svg"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/firefox.svg"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/safari.png"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/edge.svg"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/opera.svg"
      />
    </article>
  </a>
</div>
```

> Firefox 上的滑动
>
> 如果你使用Firefox, 你可能会注意到 悬浮事件触发不一致。 一点都不愉快!
>
> 下个课我们会讨论这个问题 [Gotchas](https://courses.joshwcomeau.com/css-for-js/08-animations/15-gotchas)

好点了!

当我们准备好 `transform-style: preserve-3d`我们选择了不同的堆叠算法。 而不是纯粹基于堆叠的背景和 `z-index` 层,我们 *position the elements in 3D space!*

与 `transform-style: preserve-3d`,则 `z-index` 属性仍然可用于设置默认位置,但当我们开始在3D空间中倾斜或移动某个项目时,优先。

**This is a big deal.** 它基本上给了我们一个合法3D引擎 与在 CSS我们可以做一些不可能的事 `z-index`:

```html
<style>
  @keyframes move-around {
    from {
      transform: translateZ(50px);
    }
    to {
      transform: translateZ(-50px);
    }
  }
  
  .wrapper {
    perspective: 500px;
    transform-style: preserve-3d;
  }
  .red-box {
    transform: rotateX(45deg);
  }
  .yellow-circle {
    animation:
      move-around 2000ms ease-in-out
      infinite alternate;
  }
</style>

<div class="wrapper">
  <div class="red-box"></div>
  <div class="yellow-circle"></div>
</div>
```

在这个例子中,一个黄色的圆圈正在3D空间中向前和向后移动. 一个红色的矩形已经向后倾斜,这样圆形就会以一个角度相交.

这是相同的动画,但旋转,这样我们就能更清楚地看到发生了什么:

很酷 对吧?

## 三维渲染语境

当我们申请时 `transform-style: preserve-3d`,我们创建一个 **3D rendering context**.

这有点像如何确定 CSS 属性 `position: fixed` 创建一个 *stacking* 上下文。 与 `transform-style: preserve-3d`,我们允许元素的孩子被重新定位到3D空间. 当一个元素移动得更近时,会在3D渲染语境中将其涂在兄弟姐妹之上.

我觉得这很容易得到 `perspective` 和 `transform-style` 混合在一起,但他们实现了不同的目标:

- 视角
  
  的图像。 默认 CSS 用途
  
  矫正投影
  
  ,就像“瓦尔多在哪里?”
  
  视角预测
  
  与
  
  视角
  
  属性。
- 变换风格
  
  创建一个3D渲染上下文,允许在3D空间中将项目左右移动,改变哪些元素显示在“前面”,并允许元素交叉。

我们已经看到 之后会发生什么 `perspective` 不设置 `transform-style`:元素会在3D空间中出现旋转和移动,但这纯粹是一种视觉效果. 层层/油漆顺序仍由诸如此类的东西决定 `z-index` 和 DOM 秩序。 秩序。

如果我们设定 `transform-style` 不设置 `perspective`,元素可以在3D空间中移动,但它们仍然显得平坦:

```html
<style>
  .wrapper {
    /* perspective: 500px; */
    transform-style: preserve-3d;
  }
</style>

<div class="wrapper">
  <div class="red-box"></div>
  <div class="yellow-circle"></div>
</div>
```

可惜的是,有相当一部分有3D渲染背景的Gotchas,3D一般变换. 下课再讨论
