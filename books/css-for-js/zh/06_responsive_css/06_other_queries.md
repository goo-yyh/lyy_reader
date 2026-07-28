# 其他查询

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/06-other-queries

当我们谈论“媒体查询”时,我们一般是在谈论调整我们的“媒体查询”。 CSS 基于客户端的屏幕/窗口大小。 但是,这只是其中的一个诡计 媒体询问有他们的袖子!

## 恋情

只有在使用指针设备时,如鼠标或音轨板时,才可能进行疏导. 在移动设备上,我们通常使用手指,手指无法徘徊.

当苹果公司创建iOS Safari时,他们决定,对交互式元素(如链接或按钮)的点击应触发悬浮状态. 现在这个决定有问题, *assumed* 因为智能手机还不算什么 例如,工具提示通常只在悬浮上显示,所以苹果公司正在确保这些UI元素仍然在触摸屏上工作.

Android设备同样起作用. 绘制交互元素将显示“ hover”状态 。

这个问题有两个原因:

1. 悬浮状态会持续到用户拍到别的东西。
2. Hover状态在滚动时会意外触发,因为在触摸屏上滚动需要用手指擦擦. 如果它们的手指碰巧降落在互动元素上,悬浮状态会无意中触发.

我们看看媒体的询问如何帮助我们解决这个问题。

> 继续双塔
>
> 如果你曾经是iPhone用户几年,你可能会遇到一些好奇的行为:有时,点击链接或按钮会触发悬浮状态,但别无其他. 这需要 *second* 点击链接/按钮。
>
> 如果有关元素的悬浮样式改变了某个元素的能见度(如显示/隐藏一个儿童元素),这种情况就曾经发生.
>
> 幸运的是,iOS Safari不再有这样的行为. 从2019年开始,无论徘徊状态如何,链接/按钮都会在水龙头上触发点击事件.

那么,我们如何避免在移动设备上设置徘徊样式? 你的第一个本能可能是只在更大的屏幕上应用悬浮风格:

```css
@media (min-width: 1100px) {
  button:hover {
    text-decoration: underline;
  }
}
```

这不太对,尽管使用键盘/mouse,但桌面上许多人会把窗口缩小到这个尺寸以下。 外面有巨大的触摸屏。 我们不应该把徘徊事件视为“大屏幕”的事情,我们应该把这些事件视为“摩斯/履带板”的事情。

还有一个媒体查询,我们可以使用:

```css
@media (hover: hover) and (pointer: fine) {
  button:hover {
    text-decoration: underline;
  }
}
```

提出这些查询的有: [“Interaction Media Features”](https://drafts.csswg.org/mediaqueries-4/#mf-interaction) 数年前. 它们允许我们应用用户使用的输入机制所依据的样式。

"over"与"点子"有何区别?. 它们实际上是指两种不同的能力。 `hover` 是一个设备能够移动光标,而不同时在下面的元素上触发点击/调图;一个鼠标可以做到这一点,但是你的手指或型号不能这样做。 `pointer` 指用户在光标位置上的控制级别。

本表应有助于明确这一区别:

|  | 缓冲 | 指针 |
| --- | --- | --- |
| 鼠标/ 跟踪板 | 盘旋 | 精细 |
| 触摸屏(智能手机、平板电脑) | 无 | 粗细 |
| 键盘(焦点导航) | 无 | 无 |
| 眼睛跟踪 | 无 | 精细 |
| 基本型号数字化器 | 无 | 精细 |
| 吸管开关 | 无 | 无 |
| 微软 Kinect / Wii 远程 | 盘旋 | 粗细 |

鼠标或音轨板等"fine"指针意味着用户可以非常精确的点击. 用手指在触摸屏上是"粗糙的":我们不能接近任何精确的地方.

一些神奇的浏览器可以推断你使用的输入设备! 这是一个动态查询:如果您从使用鼠标切换到使用键盘(用于导航,而非打字),则该值的值为: `hover` 和 `pointer` 将动态更新。

虽然媒体互动功能较新, [broadly supported in all major browsers](https://caniuse.com/css-media-interaction),尽管互联网探索器被忽略。

### 媒体查询中的布尔逻辑

在上文的悬浮/指针媒体查询中,我们还介绍了一些新的关键词:“和”关键词。

```css
@media (hover: hover) and (pointer: fine) {
  /* styles */
}
```

“和”基本上与 `&&` 输入 JavaScript。为了应用样式, **all** 必须满足这些询问。

这里还有一个你可能见过的例子:

```css
@media screen and (min-width: 600px) {
  /* styles */
}
```

`screen` 是一种“媒介类型”。 在这种情况下,我们说,样式只应在屏幕上显示网站/应用程序时适用. 我们还可以具体说明 `print` 当页面被打印到纸张上或保存为PDF时适用的样式。

(具体说明 `screen` 由于浏览器在打印时选择了更灵敏的默认值,近年来越来越少见. ).

> 其他布尔运算符
>
> 除了“和”以外,还可能具体说明“或”(或)`||`也一样。
>
> 诚然,“或”并非十分有用。 它更多的是一个学术好奇心 比什么你会使用 在日常生活。
>

>
> 如果我们想说明 *any* 我们可以使用逗号:
>
> ```css
> @media (max-width: 600px), (min-width: 800px) {
>   /* styles */
> }
> ```
>
> 这实际上与创建两个完全独立的媒体查询相同:
>
> ```css
> @media (max-width: 600px) {
>   /* styles */
> }
>
> @media (min-width: 800px) {
>   /* Repeated styles */
> }
> ```
>
> Chris Coyier 分享了一组有趣的逻辑操作符 [CSS Tricks article](https://css-tricks.com/logic-in-css-media-queries/)这是一个有趣的小兔子洞, 但归根结底,这些工具 并不是绝对必要的。

## 以优待为基础的媒体查询

媒体查询的另一个特点是可以"hook in"并访问用户偏好. 这使得我们能根据用户的个人喜好和需求来调整我们的风格.

例如,我们可以通过此媒体查询来检测用户是否喜欢光模式或暗模式:

```css
@media (prefers-color-scheme: dark) {
  /* Dark-mode styles here */
}
```

这不仅仅是"偏爱",虽然。 这些查询使我们能够创造更安全、更容易获得的经验。

例如,有些人对运动很敏感. 我们的滑动动画可能会给他们带来偏头痛 或者让他们觉得恶心 他们需要躺一个小时 我们可以通过将我们的动画风格包装在媒体查询中来避免这种情况:

```css
@media (prefers-reduced-motion: no-preference) {
  /* Animations here */
}
```

**We'll learn much more about these queries in the lessons and modules ahead.** 现在,重要的外卖是 媒体询问不是 *just* 关于屏幕大小。

> 方向
>
> 除此之外 `min-width` / `max-width`,还有其他方法可以瞄准特定窗口比例。 其中一个最有趣的是 `orientation`:
>
> ```css
> @media (orientation: portrait) {
>   /* Styles for windows that are taller than they are wide */
> }
>
> @media (orientation: landscape) {
>   /* Styles for windows that are wider than they are tall */
> }
> ```
>
> 我做了一些相当广泛的实验 通过这个媒体查询, 发现这是 **not usually worth using.** 没那么灵活 `min-width` / `max-width`,并导致两种查询之间的冲突混淆。
>
> 不过,在极少数情况下,工具箱中可以有一个有用的工具。
