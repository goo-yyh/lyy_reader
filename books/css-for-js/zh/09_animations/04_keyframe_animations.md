# 关键框架动画

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/03-keyframe-animations

CSS 键框动画使用 `@keyframes` 规则。 我们可以指定从一组 CSS 向另一个声明:

```css
@keyframes slide-in {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(0%);
  }
}
```

每个 `@keyframes` 语句需要名字 ! 这样的话,我们定了名字 `slide-in`。你可以把这当成一个全球变量。*

键框动画的本意是泛泛而可重复使用. 我们可以把它们应用到特定的选择者身上 `animation` 属性 :

(要重新运行动画,请点击图标刷新“Result”面板。 )

就像现在 `transition` 财产, `animation` 需要一段时间。 我们在这里说过,动画应该持续1秒(1000ms).

浏览器将 *interpolate* 我们内部的声明 `from` 和 `to` 块,在指定期限内。 一旦地产设定,这种情况立即发生.

在同一动画宣言中,我们可以将多个属性动画化. 以下是一个改变多个属性的更狂热的例子:

```html
<style>
  @keyframes drop-in {
    from {
      transform:
        rotate(-30deg) translateY(-100%);
      opacity: 0;
    }
    to {
      transform:
        rotate(0deg) translateY(0%);
      opacity: 1;
    }
  }

  .box {
    animation: drop-in 1000ms;
  }
</style>

<div class="box">
  Hello World
</div>
```

## 时间安排职能

一样 `transition`,键框动画默认为 `ease` 时间曲线,但可以被推翻。

我们能用这个 `animation-timing-function` 属性 :

```html
<style>
  @keyframes drop-in {
    from {
      transform: translateY(-100%);
    }
    to {
      transform: translateY(0%);
    }
  }

  .box {
    animation: drop-in 1000ms;
    animation-timing-function: linear;
  }
</style>

<div class="box">
  Hello World
</div>
```

## 循环动画

默认情况下,键框动画只能运行一次,但我们可以用 `animation-iteration-count` 属性 :

```html
<style>
  @keyframes slide-in {
    from {
      transform: translateX(-100%);
      opacity: 0.25;
    }
    to {
      transform: translateX(0%);
      opacity: 1;
    }
  }

  .box {
    animation: slide-in 1000ms;
    animation-iteration-count: 3;
  }
</style>

<div class="box">
  Hello World
</div>
```

如此指定整数是少见的,但有一个特殊值是有用的: `infinite`.

例如,我们可以用它来创建加载旋转器:

```html
<style>
  @keyframes spin {
    from {
      transform: rotate(0turn);
    }
    to {
      transform: rotate(1turn);
    }
  }
  
  .spinner {
    animation: spin 1000ms;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
  }
</style>

<img
  class="spinner"
  alt="Loading…"
  src="https://courses.joshwcomeau.com/cfj-mats/loader.svg"
/>
```

注意,对于旋转器,我们一般想使用 `linear` 时间的功能使运动是恒定的(虽然这有点主观——尝试改变它,看你的想法!).

## 多步动画

除此以外, `from` 和 `to` 关键词,我们也可以使用百分比。 这使得我们可以增加两个以上的步骤:

```html
<style>
  @keyframes fancy-spin {
    0% {
      transform: rotate(0turn) scale(1);
    }
    25% {
      transform: rotate(1turn) scale(1);
    }
    50% {
      transform: rotate(1turn) scale(1.5);
    }
    75% {
      transform: rotate(0turn) scale(1.5);
    }
    100% {
      transform: rotate(0turn) scale(1);
    }
  }
  
  .spinner {
    animation: fancy-spin 2000ms;
    animation-iteration-count: infinite;
  }
</style>

<img
  class="spinner"
  alt="Loading…"
  src="https://courses.joshwcomeau.com/cfj-mats/loader.svg"
/>
```

百分比是指通过动画取得的进展。 `from` 真的只是合成糖吗? (单位:千美元) `0%`. `to` 这是糖 `100%`.

重要的是, *the timing function applies to each step*。我们没有得到一个简单的 整个动画:

```html
<style>
  @keyframes spin {
    0% {
      transform: rotate(0turn);
    }
    100% {
      transform: rotate(1turn)
    }
  }
  @keyframes multi-step-spin {
    0% {
      transform: rotate(0turn);
    }
    25% {
      transform: rotate(0.25turn);
    }
    50% {
      transform: rotate(0.5turn);
    }
    75% {
      transform: rotate(0.75turn);
    }
    100% {
      transform: rotate(1turn);
    }
  }
  
  .spinner {
    animation: spin 2000ms;
    animation-iteration-count: infinite;
  }
  .multi-step-spinner {
    animation: multi-step-spin 2000ms;
    animation-iteration-count: infinite;
  }
</style>

<img
  class="spinner"
  alt="Loading…"
  src="https://courses.joshwcomeau.com/cfj-mats/loader.svg"
/>
<img
  class="multi-step-spinner"
  alt="Loading…"
  src="https://courses.joshwcomeau.com/cfj-mats/loader.svg"
/>
```

在这个游乐场,两个旋转者在2秒内完成1个全旋转. 不过 `multi-step-spin` 将它分为四个不同的步骤,每个步骤都应用了计时函数。

没有办法绕过它 CSS 键框动画,虽然 *is* 可以在网络动画 API 中配置此行为。 我们看看这个 [at the end of the module](https://courses.joshwcomeau.com/css-for-js/08-animations/16-ecosystem-world-tour#the-web-animations-api)

## 替换动画

假设我们想要一个元素来"呼吸",充气和减气.

我们可以把它设定为三步动画:

```html
<style>
  @keyframes grow-and-shrink {
    0% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.5);
    }
    100% {
      transform: scale(1);
    }
  }

  .box {
    animation: grow-and-shrink 4000ms;
    animation-iteration-count: infinite;
    animation-timing-function: ease-in-out;
  }
</style>

<div class="box"></div>
```

其使用期的前半部分增长为1.5x其默认大小. 一旦它达到这个峰值,它的下半部分会缩回1x.

这样做是可行的,但有一个更方便的方法来达到同样的效果. 我们可以使用 `animation-direction` 属性 :

```html
<style>
  @keyframes grow-and-shrink {
    0% {
      transform: scale(1);
    }
    100% {
      transform: scale(1.5);
    }
  }

  .box {
    animation: grow-and-shrink 2000ms;
    animation-timing-function: ease-in-out;
    animation-iteration-count: infinite;
    animation-direction: alternate;
  }
</style>

<div class="box"></div>
```

`animation-direction` 控制键框的顺序。 默认值是 `normal`在规定期限内从0%到100%。

我们也可以定下来 `reverse`。这个会向后播放动画,从100%到0%。

但有趣的是,我们可以把它设定为 `alternate`,这乒乓之间 `normal` 和 `reverse` 之后的重复。

与其有1个大动画增长和收缩,不如设定动画增长,然后在下一个迭代上倒置,导致其收缩.

> 半个期限
>
> 最初,我们的"呼吸"动画持续了4秒. 然而,当我们转向替代策略时,我们把持续时间缩短了一半,缩短到2秒。
>
> 这是因为 *each iteration only performs half the work*生长总需要2秒 收缩总需要2秒 之前,我们有单曲4秒长的动画. 现在,我们有一个2秒长的动画, 需要两个迭代来完成一个完整的周期。

## 直接值

我们从这个课中捡到了许多动画属性,打字也不少!

幸运的是 `transition`,我们可以使用 `animation` 将所有这些属性合并起来。

上述动画可以重写:

```css
.box {
  /*
  From this:
    animation: grow-and-shrink 2000ms;
    animation-timing-function: ease-in-out;
    animation-iteration-count: infinite;
    animation-direction: alternate;

  ...to this:
  */
  animation: grow-and-shrink 2000ms ease-in-out infinite alternate;
}
```

这也是个好消息: **the order doesn't matter.** 大部分情况下,你可以随意抛掷这些属性.

这样做是有效的,因为不同的属性接受不同的价值; `alternate`例如,这不是一个有效的计时功能或迭代计数,所以浏览器可以推断你的意思是指定它给 `animation-direction`.

```css
.box {
  /* This works: */
  animation: grow-and-shrink 2000ms ease-in-out infinite alternate;

  /* This also works! */
  animation: grow-and-shrink alternate infinite 2000ms ease-in-out;
}
```

有一个例外: `animation-delay`,一个我们很快会讨论的地产,需要在持续时间之后出现,因为两个地产都采用相同的值类型(毫秒/秒).

为此原因,我倾向于将拖延排除在简表之外:

```css
.box {
  animation: grow-and-shrink 2000ms ease-in-out infinite alternate;
  animation-delay: 500ms;
}
```
