# 变换

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/01-transforms

在过去的8个模块中,我们遇到了 `transform` 财产有几次。 当我们开始谈论动画时,我们需要 适当熟悉这家伙。

正如这个名字的意思, `transform` 允许我们以某种方式改变指定的元素。 它带来一个不同变换功能的抓包,使我们能够以许多不同的方式移动和调节我们的元素。

## 转换函数

### 翻译

翻译允许我们围绕一个项目移动:

转换: 翻译( T)

0

ưμ㼯A

,

0

ưμ㼯A

);

页:1

区域

我们可以用 `translate` 将项目沿任一轴移动: `x` 移动到一边, `y` 上下移动. 正值向下移动,向右移动。 负值向上移动,向左移动。

关键是, *the item's in-flow position doesn't change*。就我们的布局算法而言,从流程到 Flexbox 改为: Grid,该财产没有效果。

例如:在这个可视化中,我们有3个孩子通过 Flexbox当我们对中产子进行转换时, Flexbox 算法不注意, 并保持其他的孩子在同一地方:

转换: 翻译( T)

0

ưμ㼯A

,

0

ưμ㼯A

);

页:1

区域

这类似于 `top` / `left` / `right` / `bottom` 工作采用定位布局,具有相对定位的元素.

当我们想要将一个元素沿着一个轴移动时, 我们可以使用 `translateX` 和 `translateY`:

```css
.box {
  transform: translateY(20px);

  /* It's equivalent to: */
  transform: translate(0px, 20px);
}
```

还有一件事 `translate` 简直太厉害了 东西 *totally unique* 输入 CSS 语言。

使用百分比值时 `translate`该百分比是指 *the element's own size*,而不是母容器中可用的空间。

例如:

转换: 翻译( T)

0

%

,

0

%

);

页:1

区域

框宽/高

设置 `transform: translateY(-100%)` 将盒子按其精确高度向上移动,无论高度是多少,到像素.

下面是代码中的另一个例子, 显示百分比在变换和其他变换之间如何变化 CSS 属性 `left`:

```html
<style>
  .relative.box {
    position: relative;
    left: 50%;
  }
  .transform.box {
    transform: translateX(50%);
  }
</style>

<div class="wrapper">
  <div class="relative box"></div>
  <div class="transform box"></div>
</div>
```

以下是正在使用的两种比例表:

![The playground above, with annotated scales](../../images/09_animations_02_01_the_playground_above_with_annotated_scales.png)

在下面的锻炼中,我们会明白为什么这是这么巧妙的超能力!

与魔法一样 `calc`,我们甚至可以混合 相对和绝对单位:

变换 :

翻译 X( calc (0% + 0px))

;

百分比

像素

这样我们就可以增加一个“缓冲器”, 这样我们就可以翻译出它自己的大小 *plus* 几个额外的像素。

### 缩放

好吧,让我们看看另一个转换功能!

`scale` 允许我们生长或缩小元素:

转换: 缩放( S)

1

);

比率

缩放使用代表一个 *multiple*,类似于 `line-height`. `scale(2)` 表示元素应该像通常那样大2x.

我们也可以通过多个值,以放大 `x` 和 `y` 独立轴 :

转换: 缩放( S)

1, 1

);

页:1

区域

乍一看,这似乎相当于设定 `width` 和 `height`但有一个很大的区别

请检查access-date=中的日期值 (帮助)

哈罗世界

转换: 缩放( S)

1, 1

);

页:1

区域

文本随元素上下缩放. 我们不只是在改变盒子的大小和形状 我们在改变 *entire element* 及其后裔。

> 更简单的计算
>
> 这揭示了转变的重要真相: **elements are flattened into a texture**。所有这些变换基本上都像在Photoshop一样,把我们的元素当作一个平坦的图像、扭曲和曲折。
>
> 顺便说一句,这就是为什么它们对于动画如此重要!
>
> 想想我们改变事情需要多少工作 `width`。所有布局算法都需要重新运行,找出这个元素及其所有兄弟姐妹的准确位置。 如果元素内部有文本,则线条分隔算法需要弄清楚这一新宽度是否影响线条断裂. 然后,油漆算法运行, 找出每个像素需要的颜色, 并填充它。
>
> 但当我们动起来的时候 我们需要做所有这些计算 *many many times a second*有了改造,我们可以跳过一堆台阶。 这意味着计算运行得更快,导致更平滑的运动.
>
> 我们很快会更多地了解动画表演.

似乎很无聊 `scale` 将拉伸/平整元素的内容, 但我们实际上可以利用这个效果 对我们有利。 例如,看看这个古老的电视动力动画:

![Old-timey black-and-white video, showing people walking in a city](../../images/09_animations_02_02_old_timey_black_and_white_video_showing_people_walking_in_a_city.gif)

变换 :

比例(1,1)

;

过滤器 :

亮度( 100%)

;

电源状态

打开

关闭

对于这部动画,粉碎效果实际上可以提高效果!

而且,如果我们 *really* 不想让我们的文字粉碎, 我们可以应用一个 *inverse transform* 给孩子

这是一个先进的技术, 远远超出了这个课程的范围, 但知道这是可能的使用 `scale` 以增加元素大小 *without* 扭曲其子孙. 图书馆 [Motion](https://motion.dev/) 利用这个事实打造高性能的动画,而不用拉伸或挤压.

### 旋转

你猜对了: `rotate` 将旋转我们的元素:

转换: 旋转( T)

0

(单位:千美元)

);

旋转

我们通常使用 `deg` 用于旋转的单位,用于学位。 但是还有另一套方便的装置 我们可以使用, 它可能更容易解释:

转换: 旋转( T)

0

转弯

);

旋转

那个 `turn` 单位表示元素应进行多少转弯。 1转等于360度.

这很模糊,但支持得很好; `turn` 单位一路回IE9!

### 扭曲

终于 `skew` 这是一种很少使用但相当微弱的转变:

哈罗世界

变换 :

skew( 0deg)

;

扭曲

一样 `translate`,我们可以沿任一轴线旋转:

哈罗世界

变换 :

skewX( 0deg)

;

扭曲

轴

页:1

Y

Skew 可用于创建对角装饰元素( à la) [Stripe](https://stripe.com/)). 在帮助下 `calc` 和一些三角测量法,它也可以在元素上使用而不扭曲文本! 在Nils Binder的令人惊叹的博客文章中,[Create Diagonal Layouts Like It's 2020](https://9elements.com/blog/create-diagonal-layouts-like-it-s-2020/)”.

## 变形源

每个元素都有 *origin*,转换函数执行的锁定。

检查旋转在调整变换源时会怎样变化 :

变换 :

旋转( 0deg)

;

变换原产地 :

中间

;

旋转

变形源

中间( 默认)

左顶

25px 底盘

0% 150%

中间( 默认)

变形原产地是支点!

也不仅限于旋转,

变换 :

比额表(1)

;

变换原产地 :

中间

;

缩放

变形源

中间( 默认)

左顶

25px 底盘

0% 150%

中间( 默认)

这对某些类型的效应(例如,一个“从”另一个效应中成长出来的元素)是有用的.

## 合并多个业务

我们可以通过空间分离来串联多个变换功能:

变换 :

翻译 X( 0px) 旋转( 0deg)

;

翻译 X

旋转

**The order is important:** 转换功能将依次应用。 看看我们会怎样 *reverse* 命令:

变换 :

旋转( 0deg) 翻译 X( 0px)

;

翻译 X

旋转

转换功能从右到左应用,如功能编程中的构成.

在第一个演示中,我们按其自然位置旋转元素,然后沿X轴翻译.

然而,在这个第二次演示中,我们首先翻译这个元素。 当我们进行旋转时,它会旋转 *around its origin*也没有改变。

下面是同样的演示,但随着来源的显示:

变换 :

旋转( 0deg) 翻译 X( 0px)

;

变换原产地 :

中间

;

旋转

翻译 X

变形源

中间( 默认)

左顶

25px 底盘

0% 150%

中间( 默认)

我们可以利用这个优势:

```html
<style>
  @keyframes orbit {
    from {
      transform:
        rotate(0deg)
        translateX(80px);
    }
    to {
      transform:
        rotate(360deg)
        translateX(80px);
    }
  }
  
  @media (prefers-reduced-motion: no-preference) {
    .moon {
      animation: orbit 6000ms linear infinite;
    }
  }
</style>

<div class="wrapper">
  <div class="planet"></div>
  <div class="moon"></div>
</div>
```

在这个例子中,我们首先将月球定位在地球的死亡中心. 我们的动画会将其80px转至右侧,然后使其旋转成圆形. 由于月球的起源仍然位于行星的中心,它绕着一个距离环绕.

我们很快会了解更多关于键框动画的信息.

## 内在元素

一个常见的有变换的Gotcha是它们在Flow布局中不与内线元素配合.

```html
<style>
  .inline-fella {
    /* Doesn't work :( */
    transform: rotate(-10deg);
  }
</style>

<p>
  Why
  <span class="inline-fella">Hello</span>
  there!
</p>
```

记住,内线元素随流而去. 他们的目标是尽可能少打乱一些内容。 变形不是他们的茶

最简单的是切换到使用 `display: inline-block`,或者使用不同的布局模式(例如: Flexbox 或 Grid).
