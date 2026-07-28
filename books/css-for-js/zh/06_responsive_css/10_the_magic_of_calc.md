# 卡尔克的魔法

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/10-calc

近十年来 CSS 有数学能力

```css
.something {
  width: calc(100px + 24px);
  height: calc(50px + 25px * 4);
}
```

表达式会被评价,最终结果将作为值使用. 上述例子相当于:

```css
.something {
  width: 124px;
  height: 150px;
}
```

我们可以使用四个数学运算符:

- +
  
  (增加数)
- -
  
  (减)
- *
  
  (乘数)
- /
  
  (单位:千美元)

**Why would we want to do this?** 首先,它有助于“展示你的工作”。 例如,这两个宣言中哪一个使你更明确地表明你想要: `.something` 占到七分之一的空间?

```css
.something {
  width: 14.286%;
  width: calc(100% / 7);
}
```

那个 *real* 魔术 `calc`虽然,是 **it allows us to mix units:**

```css
.spill-outside {
  margin-left: -16px;
  margin-right: -16px;
  width: calc(100% + 16px * 2);
}
```

我们说这个元素应该开始 `100%` 外加32像素。 不错吧?

`calc` 当我们更酷的时候 **combine it with CSS variables.** 我们再看看 [“stacked cards” exercise](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/08-css-variables#stacked-cards):

```html
<style>
  main {
    --spacing: 8px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--spacing);
    padding: var(--spacing);
  }
  article {
    border-radius: var(--spacing);
    padding: var(--spacing);
  }

  @media (min-width: 350px) {
    main {
      --spacing: 16px;
    }
  }

  @media (min-width: 500px) {
    main {
      --spacing: 32px;
    }
  }
</style>

<main>
  <article>Card 1</article>
  <article>Card 2</article>
  <article>Card 3</article>
</main>
```

为了刷新你的记忆,这里的设置是,我们有一叠的牌,我们希望它们能在较小的屏幕上更加“配合”:

在小屏幕上, `--spacing` 等于8px,我们用这个值来表示四个不同的属性. 但是,我们 *really* 要为它们使用完全相同的值吗 ?

我们可以用 `--spacing` 作为输入,并使用 `calc`:

```css
article {
  padding: var(--spacing);
  border-radius: calc(var(--spacing) / 2);
  /*
    8px -> 4px
    16px -> 8px
  */
}
```

如果我们想要调整这些值之间的关系,我们的方程式可能更加复杂:

```css
article {
  border-radius: calc(var(--spacing) / 2 + 2px);
  /*
    8px -> 6px
    16px -> 10px
  */
}
```

> 浏览器支持
>
> `calc` 感觉像一个现代的血尖功能,但实际上它已经绕了很长一段时间,并且有非凡的浏览器支持. 它在Chrome/Firefox/Edge/Safari已经有好几年了,它 **even has IE support**一路回九号公路!
>
> 但如果您需要支持 IE, 您应该知道一些执行错误 。 请检查date=中的日期值 (帮助) [caniuse “calc” support page](https://caniuse.com/calc).

## 单位改划

我们谈过了 `rem` 单位更适合设置字体大小,因为用户可以增加或减少字体大小。 但从rem的角度考虑可能比较难,因为它们通常是16而不是10的倍数.

我们可以使用钙将像素转换成rem斯.

让我们假设我们想要我们的 `h2` 改为 24px :

```css
h2 {
  font-size: 24px;
}
```

假设我们没有设置 `font-size` 我们 HTML 标记, 1rem 将等于 16px。 我们可以通过除以16来从像素转换成Rems:

```css
h2 {
  /* 24 / 16 = 1.5 */
  font-size: 1.5rem;
}
```

与其自己算,不如让 CSS 为了我们,利用 `calc`:

```css
h2 {
  font-size: calc(24 / 16 * 1rem);
}
```

第一个号码 `24`,是我们在像素中的价值。 我们可以在任何我们想负责的地方 使用这个模式 `rem` 不需要改变我们的心理模式

## 计算颜色和梯度

正如我们所了解到的,HSL的颜色模型是真棒,因为它给了我们一个直观的方法来解释颜色.

我们可以利用这种直觉来创建彩色调色板 CSS `calc`:

```html
<style>
  :root {
    --red-hue: 0deg;
    --intense: 100% 50%;
  
    --red: hsl(
      var(--red-hue) var(--intense)
    );
    --orange: hsl(
      calc(var(--red-hue) + 20deg)
      var(--intense)
    );
    --yellow: hsl(
      calc(var(--red-hue) + 40deg)
      var(--intense)
    );
    --pinkred: hsl(
      calc(var(--red-hue) - 20deg)
      var(--intense)
    );
    --pink: hsl(
      calc(var(--red-hue) - 40deg)
      var(--intense)
    );
  }
</style>

<div class="row">
  <div
    class="demo-box"
    style="background: var(--pink)"
  ></div>
  <div
    class="demo-box"
    style="background: var(--pinkred)"
  ></div>
  <div
    class="demo-box"
    style="background: var(--red)"
  ></div>
  <div
    class="demo-box"
    style="background: var(--orange)"
  ></div>
  <div
    class="demo-box"
    style="background: var(--yellow)"
  ></div>
</div>
```

来解释这是怎么回事: 我们有一个默认的呼声,0°. 彩轮上0°为"纯红色". 随着我们增加色调,颜色变得越来越橙色,然后是黄色。 如果我们把彩色轮子转过来 我们朝粉色 紫色 蓝色的方向转

上面的代码,我们使用 `calc` 为每种颜色提出新的颜色。 使用的5个值为-40°,-20°,0°,20°和40°.

> 负值?
>
> 当我们在HSL中谈论彩色花胡时,我们一般会考虑在0°到360°之间. 负值如何适应?
>
> 关键在于 *hue is a circular value*就像在圆圈里旋转 如果旋转360°,你就回到你开始的地方. 如果你旋转720°,这是同样的事情,你刚刚完成了两个圆圈而不是一个圆圈.
>
> 如果0°和360°是相同的数值,那么有理由认为-20°是340°. 幸好我们可以把这些值用在 CSS!

能够使用 `calc` 颜色片段是 *really* 说到这个,很方便 CSS 梯度。

我们将学习所有 梯度走向 [end of the course](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/05-gradients),但基本上,线性梯度有3个组成部分:

- 一个方向
- 开始颜色
- 结束颜色

(我们也可以指定2种以上的颜色,但目前我们坚持2种.

以下是一个例子:

```html
<style>
  .box {
    width: 150px;
    height: 150px;
    border-radius: 2px;
    background: linear-gradient(
      45deg,
      hsl(-30deg 100% 50%),
      hsl(30deg 100% 50%)
    );
  }
</style>

<div class="box" />
```

让我们看看如何 `calc` 给我们一些把手 我们可以转向这个梯度:

```html
<style>
  :root {
    /*
      Try changing these values,
      to create new gradients!
    */
    --root-hue: 0deg;
    --range: 30deg;
  }

  .box {
    --start-color: calc(
      var(--root-hue) - var(--range)
    );
    --end-color: calc(
      var(--root-hue) + var(--range)
    );
    
    width: 150px;
    height: 150px;
    border-radius: 2px;
    background: linear-gradient(
      45deg,
      hsl(var(--start-color) 100% 50%),
      hsl(var(--end-color) 100% 50%)
    );
  }
</style>

<div class="box" />
```

花点时间调整 `--root-hue` 和 `--range`这很有趣!

## 锻炼

### 艺术项目

让我们通过创造一些基因艺术来实践吧!

在下面的游乐场,一个400×400的容器里抽取了16个箱子. 你的工作就是用这个 CSS 变量, `calc`和线性梯度 来提出独特的艺术作品。

**There is no “right answer” for this exercise.** 目标就是实验和玩乐 同时也在使用 `calc` 和 CSS 变量 QQ

如果你想要灵感,我用这个模板做了一些事情:

**“Paintchip”**

![Generative art example](../../images/06_responsive_css_10_01_generative_art_example.png)

**“Windows”**

![Generative art example](../../images/06_responsive_css_10_02_generative_art_example.png)

**“Beach Day”**

![Generative art example](../../images/06_responsive_css_10_03_generative_art_example.png)

现在轮到你做实验了! 这里是游乐场。 你会发现一些指示 和快速的例子 CSS 注释 :

```html
:root {
  --box-size: 75px;
}

.box {
  width: var(--box-size);
  height: var(--box-size);
  /*
    Here's a quick example, to get you started!
    We use “--index”, a number from 1 to 16,
    to derive the “hue” for each square.
    
    If you're not sure where to start,
    try tweaking these numbers!
    
    One last tip: using a gradient instead
    of a solid color opens lots of exciting
    possibilities!
  */
  background: hsl(
    calc(var(--index) * -7deg) 100% 50%
  );
}

.row {
  display: flex;
  flex-wrap: wrap;
  width: calc(var(--box-size) * 4);
  height: calc(var(--box-size) * 4);
}

/*
  Attach a unique index to each box.
  Normally, we would do this in JS.
*/
.box:nth-of-type(1) {
  --index: 1;
}
.box:nth-of-type(2) {
  --index: 2;
}
.box:nth-of-type(3) {
  --index: 3;
}
.box:nth-of-type(4) {
  --index: 4;
}
.box:nth-of-type(5) {
  --index: 5;
}
.box:nth-of-type(6) {
  --index: 6;
}
.box:nth-of-type(7) {
  --index: 7;
}
.box:nth-of-type(8) {
  --index: 8;
}
.box:nth-of-type(9) {
  --index: 9;
}
.box:nth-of-type(10) {
  --index: 10;
}
.box:nth-of-type(11) {
  --index: 11;
}
.box:nth-of-type(12) {
  --index: 12;
}
.box:nth-of-type(13) {
  --index: 13;
}
.box:nth-of-type(14) {
  --index: 14;
}
.box:nth-of-type(15) {
  --index: 15;
}
.box:nth-of-type(16) {
  --index: 16;
}
* {
  box-sizing: border-box;
}
```

**“Solution”:**

如前所述,对这项工作没有正确的答案——目标是使事情变得独特! 不过,我会分享一个可能的创作, 因为我认为它很有价值 看看我是如何去使用 CSS 变量和 `calc`:

> 视频跳过 。

**Warning:** 稍后的这段视频中出现了一些可能晕眩的动作,涉及多个旋转箱.

[View the code](https://courses.joshwcomeau.com/playground/css-variables/solution) 在此视频中创建 。

您也可以查看上述图像的代码 :

- 画片
- 窗口
- 海滩日

> 遗传艺术工具
>
> 基因艺术虽然很有趣,但也可以是超级手动的! generative插图可以使一个登陆页面产生,或者在应用程序中添加视觉繁荣.
>
> 有几个工具出现 让你可以轻松地为自己的项目创造基因艺术
>
> 我在宝藏之旅里分享了我最喜欢的作品:
>
> - 基因艺术工具
