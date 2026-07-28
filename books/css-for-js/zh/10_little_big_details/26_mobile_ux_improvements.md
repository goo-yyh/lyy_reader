# 移动 UX 改进

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/06-mobile-ux

移动浏览器与台式电脑相似, 但我们需要意识到一些分歧。

在此课中,我们将研究一些特定的移动设备可用性改进.

## 磁带矩形和文本选择

在移动设备上点击交互元素时,浏览器会短暂地闪出一个"tap矩形".

例如,这里是当我们点击3D按钮探索时会发生什么 [earlier in the course](https://courses.joshwcomeau.com/css-for-js/08-animations/10-action-driven-animation#pushable-button):

注意灰色的矩形会迅速闪现吗? 颜色在iOS和Android之间有所不同,但效果是恒定的.

为什么会这样? 这个盒子可以作为有用的反馈 来证实你成功地挖掘了互动元素 但是,我们的按钮提供了大量的反馈 as -is, 所以我们不需要它在这种情况下。

我们可以用这个声明删除:

```css
.pushable {
  -webkit-tap-highlight-color: transparent;
}
```

还有一件事:在iOS上,如果按下按钮一秒钟,电话会尝试在按钮内选择文本:

那个 `user-select` 属性允许我们设置不可选择的元素 :

```css
.pushable {
  user-select: none;
}
```

**With great power comes great responsibility.** 我们应当非常谨慎地对待旨在改进可用性的失效浏览器功能! 在这种情况下,我觉得我们很有信心 *improving* 经验,而不是贬低它, 但这些属性应该非常保守地使用。

## 增加目标规模

就像我们谈到的 [Module 5](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/06-other-queries),输入设备有几类:

- “精细”指针,如鼠标或跟踪盘
- “粗”指针,如触摸屏上的手指或Kinect前的手势
- 非指针设备, 如键盘

粗尖指针难以精确. 鉴于移动用户通常使用带有手指的触摸屏,我们需要确保我们的互动要素具有大面积的可挖掘区域。

苹果公司推荐44像素的最低水龙头目标尺寸为44像素. 这是最起码的,不过,它最好能射过这个目标。

这里有个小商业秘密: **this doesn't mean that we have to make everything visually bigger.**

举个例子:

我们的按钮有一个伪元素 向外延伸8px 在每个方向。 我们的按钮可能只有32px高,但水龙头目标尺寸是48px:

![Highlighted button showing tap target](../../images/10_little_big_details_26_01_highlighted_button_showing_tap_target.png)

是这样的:

1. 通过设置确保链接/按钮是定位元素的包含块
  
  职位:相对
  
  (假设它还没有被设定).
2. 加入儿童伪元素,使其绝对定位.
3. 设定
  
  顶端
  
  /
  
  左边
  
  /
  
  对
  
  /
  
  下边
  
  到负值,使其向外延伸。

这个伎俩使我们能够在不影响设计的情况下增加水龙头目标的规模,这在某些情况下可能是不可或缺的.

> 自动计算水龙头目标
>
> 有没有办法去抽象这种计算,让我们的伪元素被44px自动变成至少44px?
>
> Discord 用户 Kevin (@ third774)想出了一个相当聪明的方法, `calc`:
>

>
> 简直是一团糟 `calc` 方程式游戏! 让我们通过一个例子来解释它。
>
> 假设我们的按钮是60px乘24px。
>
> 对于 `left`宽度是60px,所以 `calc` 等式变为 `(60px - 44px) / 2`,相当于8px。 然后把那个值插进 `min` 函数, `min(0px, 8px)`并被夹在0。 我们离开了 `left: 0px`.
>
> 对于 `top`不过,高度只有24px,所以, `calc` 等式像这样填充 : `(24px - 44px) / 2`,决心 `-10px`编辑 `min` 函数选择 -10px,因为它小于0. 最终值是 `top: -10px`.
>
> 基本上,我们正在找出我们最小的体积(44px)与元素实际体积的区别. 如果该数值为负值,则将这一数额的一半用于两侧(上下方,或左右方)。
>
> 这个解决方案非常聪明。 也许有一点 *too* 聪明,看你的球队有多自在 CSS来啊! 它将显示 多么强大的现代 CSS 可能会是。
>
> [Check out Kevin's original Codepen](https://codepen.io/third774/pen/XWgXZRY)
