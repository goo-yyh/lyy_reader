# 激发值

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/12-clamping-values

假设我们有一栏文字,我们希望它占据65%的视图:

我们可以用一个百分率宽度来做, 和一些自动边距 中心:

```css
.column {
  width: 65%;
  margin-left: auto;
  margin-right: auto;
}
```

这对GIF中显示的大小很有用,但是其规模并没有远远超出这个范围. 在大屏幕上,线条太长,无法舒适地阅读:

![](../../images/06_responsive_css_12_01_clamping_values_65_percent_wide.png)

同时,在电话上,专栏太窄了:

![](../../images/06_responsive_css_12_02_clamping_values_65_percent_thin.png)

我们可以用我们的朋友来约束这个价值 `min-width` 和 `max-width`:

(取决于屏幕大小,你可能需要击打图标才能使操场全屏,给你空间来看到这个效果,因为你调整了"Result"的面板大小. )

真的很酷的东西 `min-width` 和 `max-width` 这是 **we can mix units**。我们可以设置列,以占用可用空间的65%,但将其限制在500px至800px之间:

不过有问题 当我们进一步缩小视野时,我们引起横向溢出:

为什么会这样? 好了,我们已经给了我们的元素 *minimum width* {\fn黑体\fs20\shad2\2aH82\3aH20\4aH33\fscx95\3cH592001\be1}500px! {\fn黑体\fs20\shad2\2aH82\3aH20\4aH33\fscx95\3cH592001\be1}500px! 电话屏幕比那更窄

在移动中,我们要我们的 `.column` 以填充全部可用的宽度,这是块级元素的默认行为。 因此,我们可以通过在媒体查询中移动我们的风格来解决:

```css
@media (min-width: 550px) {
  .column {
    width: 65%;
    min-width: 500px;
    max-width: 800px;
  }
}
```

我们把查询设定为550px,比我们最小宽度大50px. 我们需要增加一个50px的缓冲器,因为页面的内置垫/边距. 否则,我们仍会略微溢出 大约500px宽:

![A screenshot showing how a 500px column with 8px of padding on each side overflows a 500px viewport](../../images/06_responsive_css_12_03_a_screenshot_showing_how_a_500px_column_with_8px_of_padding_on_each_side_overflows_a_500px_viewport.png)

这感觉就像代号的味道 550px是一个"魔法数字",我们不应该假设它永远是正确的值;将来,我们可能会调整页面的粘贴,无意中打破这个UI!

幸运的是,我们还有另一个选择: `clamp`。这里看起来是这样的:

```html
<style>
  .column {
    width: clamp(500px, 65%, 800px);
    max-width: 100%;
    margin: 0 auto;
  }
</style>

<div class="column">
  <p>
    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
  </p>
  <p>
    It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
  </p>
</div>
```

`clamp` 需要3个值 :

1. 最小值
2. 理想价值
3. 最大值

有点像三重奏 `min-width`, `width`,以及 `max-width`,但它结合到 *a single property value*换句话说,这两项规则在功能上是相同的:

```css
/* Method 1 */
.column {
  min-width: 500px;
  width: 65%;
  max-width: 800px;
}

/* Method 2 */
.column {
  width: clamp(500px, 65%, 800px);
}
```

通过将我们的内在限制 `clamp` 价值,我们 *free up* `max-width`我们的解决办法结合了以下几点:

```css
.column {
  width: clamp(500px, 65%, 800px);
  max-width: 100%;
}
```

在这个片段里,我们基本上应用 *two* 最大宽度 : `800px` 和 `100%`我们 `.column` 元素永远不会大于800px *or* 100%的可用空间.

这很方便,但是它只是 很酷的事情的一个例子 `clamp` 说得没错

## 它和其他财产一起工作!

历史上,我们只能限制宽度和高度. 没有 `min-padding`/`max-padding` 或 `min-font-size`/`max-font-size`.

令人惊叹的事 `clamp` 这是 *it's a value*不是财产 这意味着它可以使用 仅仅与任何财产!

这里有一个愚蠢的例子:

```html
<style>
  .box {
    border: solid pink;
    border-width: clamp(4px, 4vw, 22px);
    background: navy;
    width: 100px;
    height: 100px;
    border-radius: 50%;
  }
</style>

<div class="box"></div>
```

我们看看怎么用这个把戏 来制作流体印刷 [an upcoming lesson](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/15-fluid-typography).

## 最小和最大值

`clamp` 允许我们指定下限 *and* 上关. 但如果我们只想限制一端呢?

还有 `min` 和 `max` 我们可以使用以下功能:

```css
.box {
  padding: min(32px, 5vw);
}
```

这工作就像 [`Math.min`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/min) 输入 JavaScript——按小于哪一个值进行估价.

在这个例子中,我们 `.box` 将会有动态的加载这个比例尺 与视图的宽度, 但直到它达到32px; 它不会变得更大。

> 浏览器支持
>
> `clamp` 已经 [very good browser support](https://caniuse.com/css-math-functions). 它在所有主要浏览器的最新版本中都得到了支持,尽管它明显在Internet Explorer中缺失.
>
> 有一段时间 `clamp` 支持率低于其兄弟职能 `min` 和 `max`因为萨法里 不过,从Safari 13.4开始,没有区别:所有浏览器都支持 `min`, `max`,以及 `clamp` 一样好。

## 练习

### 最大脚步英雄

一个流行的规律是有一个"英雄",这个"英雄"填补了大部分的视门:

![An example of a hero, with some text over a large space photo](../../images/06_responsive_css_12_04_an_example_of_a_hero_with_some_text_over_a_large_space_photo.png)

不幸的是,这些类型的用户界面通常有两个问题:

**1.** 如果字体大小被曲折和/或添加额外内容,它可能会溢出到后续内容上:

![A version of the exercise with very-large text, overflowing and making a big mess](../../images/06_responsive_css_12_05_a_version_of_the_exercise_with_very_large_text_overflowing_and_making_a_big_mess.png)

**2.** 在大屏幕上,看起来有点傻:

![A large desktop screen with a bunch of dead space around the heading](../../images/06_responsive_css_12_06_a_large_desktop_screen_with_a_bunch_of_dead_space_around_the_heading.png)

更新以下游乐场,使其符合这些限制:

- 默认高度
  
  80小时
- 最大高度500px, 防止它变得太大 在更高的视图端口:

- 如果内容不合适,英雄应该成长以防止溢出. 您可以通过复制一组内容来测试 :

```html
<style>
  .hero {
    /* Change me: */
    height: 80vh;
  }
</style>

<div class="hero">
  <h1>Words and Things</h1>
  <h2 class="subhead">A collection of letters and symbols.</h2>
</div>
<main>
  <div class="max-width-wrapper">
    <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.
    </p>
    <p>
      If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text.
    </p>
  </div>
</main>
```

**Solution:**

> 视频跳过 。

**Correction:** 6点15分左右 我说"500px就是 *bigger* 但是我想说 *smaller*.
