# 无障碍

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/04.01-color-accessibility

在我们的用户界面中使用颜色时,我们需要问自己两个问题:

1. 文本/UI与背景之间是否有足够的对比?
2. 色盲的人能理解这个UI吗?

依次各观.

## 颜色对比

为了使文本可以辨别,它需要在其与背景之间有相当的对比.

例如,我们当中很少有人能够轻松阅读这一案文:

密文! 密文! 密文! 密文! 密文! 密文! 密文!

这是一个文本的明显例子 对比不够, 但如何这个呢?

不是秘密短信吗?

根据你的视力和颜色感知,你可能或无法清楚地阅读. 但有足够的人为此而挣扎,认为这是对无障碍环境的侵犯。

有标准化的检查对比水平的方法: **WCAG contrast ratios.**

这个数学公式接受两种颜色,吐出一个数字. 数字越大,对比越大:

报告a

1.21

报告a

2.21

报告a

2.99

报告a

5.89

报告a

14.87

报告a

21.00

比例尺从1(零对比)到21(最大对比)不等.

最低可接受数字是多少? 有两个因素需要考虑:

1. 短信有多少钱? 允许大文本(如标题)的对比率低于正常文本(如段落)。
2. 你的目标是什么程度的支持? 有AA和AAA准则. AAA比较严格. 公司一般都以AA结算,尽管这应被视为一个最低限度。

以下是可接受的最低对比比率:

|  | 普通文本 | 大文本 |
| --- | --- | --- |
| AA 对 | 4.5 | 3 |
| AAA 亚军 | 7 | 4.5 |

您可以使用此工具检查任意两种颜色的颜色对比 : [Color Review](https://color.review/):

如果选中的颜色对比度不足, 此工具通过在色标上绘制线条来显示阈值的位置, 这样您就可以选择一个具有更高对比度的新值 。

Chrome在使用元素选择器徘徊时也会暴露这个数字 :

根据我的经验,这个工具提示 大约75%的时间。 有时,它无法解析背景颜色是什么. 当它失败,你可以使用 [Contrast Checker](https://webaim.org/resources/contrastchecker/) 工具替换为工具。

### 选择颜色

一旦有了文字和背景颜色,就可以插入一个计算器. 但如果不清楚颜色呢?

例如,如果文本位于图像前:

![vibrant red strawberries in baskets](../../images/10_little_big_details_16_01_vibrant_red_strawberries_in_baskets.jpg)

新鲜的草莓现在可用!

什么螺旋码代表草莓的照片?

我们需要采样一些颜色 看看对比是什么样子的 你们可以找到 [color picker browser extensions](https://chrome.google.com/webstore/detail/colorpick-eyedropper/ohcpnigalekghcmgcdcenkpelffpdolg?hl=en) 可以推断页面上任何像素的颜色:

![Strawberry photo with a color picker overlay](../../images/10_little_big_details_16_02_strawberry_photo_with_a_color_picker_overlay.png)

尝试找到照片中的“ 低孔径” 部分来检查 。 我最关心的就是草莓上的光亮 就像这样

![Strawberry photo with a color picker overlay](../../images/10_little_big_details_16_03_strawberry_photo_with_a_color_picker_overlay.png)

把它插进计算器,我看到 `#78717C` 与白文本的对比率为4.71。 这相当接近4.5的极限,考虑到背景的"繁忙"程度,我可能会尝试至少拍摄6或7. 像这样:

![vibrant red strawberries in baskets](../../images/10_little_big_details_16_04_vibrant_red_strawberries_in_baskets.jpg)

新鲜的草莓现在可用!

> 一个不完美的公式
>
> WCAG对比-ratio公式相当精密;它不仅看的是原始的数学数据,还考虑人类的视觉.
>
> 每一种颜色都是红,绿,蓝的结合. 每个渠道都有相对的“发光”。 例如,我们往往认为纯绿色比纯蓝色更亮,因此这种区分被用在计算中.
>
> 不幸的是,人类的愿景还有另一个奇怪的方面,那就是公式 *doesn't* 考虑:色彩感知是非线性。
>
> 我们倾向于看到更亮的颜色之间的对比比更暗的颜色之间的对比。 根据WCAG公式,这两个例子各有相同的颜色对比比:
>
> 报告a
>
> 4.5
>
> 报告a
>
> 4.5
>
> 我们认为右侧的那一个是高调的,因为 *both colors are brighter*.
>
> 好消息是,WCAG Org意识到这一点,正在研究更新的公式。 新标准称为APCA(高级概念对比算法).
>
> 你可以多了解这个新标准 [fantastic Twitter thread](https://twitter.com/danhollick/status/1468958644364402702) 从丹霍利克。

## 颜色盲

色彩盲是无法看到某些颜色. 据估计,5-10%左右的人有一定量的色盲.

颜色盲有几类

- 红色/绿色色盲(protanopia, deuteranopia)
- 蓝色/黄色色盲(三角形)
- 完全色盲( 单色)

最常见的色盲形式是红色/绿色. 我的搭档有红绿盲 对他来说,红色和绿色都看起来棕褐色。

除非你是色盲,否则不可能真正知道这种经历是什么样子,但我们可以通过数字化的改变图像来得到一个提示来模拟:

![Color wheel with simulated colors](../../images/10_little_big_details_16_05_color_wheel_with_simulated_colors.png)

模拟

典型视觉

红色/ 绿色色盲

蓝色/黄色色盲

单色

典型视觉

在我们的工作中,我们需要注意不要依赖颜色来交流意义. 鉴于某些肤色协会是如何文化化的,这是一个令人惊讶的容易犯的错误。 例如,大多数人把绿色与成功联系起来,把红色与失败联系起来,但这两种颜色对大多数色盲人士来说是相同的!

(我们仍然可以使用颜色作为某种渐进增强!) 但它需要是一个次要指标,而不是唯一的指标。 )

浏览器devtools允许我们模拟色盲. 以下是Chrome的快速预览:

我们将在下文的解决方案视频中深入探讨这一特点。 你也可以在 [Chrome documentation](https://developer.chrome.com/blog/new-in-devtools-83/#vision-deficiencies),并学习如何模拟视觉缺陷 [in Firefox instead](https://developer.mozilla.org/en-US/docs/Tools/Accessibility_inspector/Simulation).

> 普罗塔诺皮亚诉德乌塔诺皮亚
>
> 早些时候,我提到红绿色的色盲有两种味道:蛋白质色盲(protanopia)和狄氏色盲(deuteranopia). 有什么区别?
>

>
> 我们的眼睛有三种不同的颜色受体(“锥”):一种是红光,一种是绿光,一种是蓝光。 就像电脑监视器一样!
>
> 据我所知, 蛋白质素是由一个问题 感知到红光产生的; 也许这个人没有任何红光锥, 或者他们在某种程度上有缺陷。 同时,Deuteranopia也会影响绿灯锥.
>
> 也有原发性与脱氧核糖核酸——基本上,这些是同物的较温和的版本,人们可以感觉到. *some* 红灯或绿灯。
>
> Deuteranopia是最常见的,但两种形式的红绿色盲都相对常见,相比于Tritanopia(蓝色/黄色盲)或单色(完全没有颜色).
>
> 由于红色和绿色在波长频谱中相距如此近,对视觉的功能效果非常相似. 尽管如此,在使用突出/重要颜色(如数据可视化)的界面工作时,还是值得同时检查,以确保在两种情况下一切都可以区分.
