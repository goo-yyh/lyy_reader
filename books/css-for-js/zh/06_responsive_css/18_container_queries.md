# 集装箱查询

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/18-container-queries

在这个单元中,我们实施响应性设计的主要工具是媒体查询。 媒体的询问让我们有条件地应用一些 CSS 基于当前全局值, 例如视图宽度, 或用户的运动偏好 。

有时,我们不希望我们的布局根据 *viewport’s* 大小,我们希望它根据 *element’s* 大小。

我们之前学到的流体设计东西有时能帮助这些情形, 明显差距 CSS 能够提供大量 CSS 如果某一元素高于或低于一定大小,则将适用。

**Well, this capability has finally arrived.** 集装箱查询与媒体查询类似,但是它们不是测量视点,而是测量一个元素的容器。 自2022年以来,所有主要浏览器都支持这一功能. 我们的祷告得到回应了!

语法是这样的:

```css
@container (min-width: 40rem) {
  .some-elem {
    font-size: 1.5rem;
  }
}
```

在此代码片断中, CSS 如果 `.some-elem`容器为40rem或更大。 很酷,对吧?

然而,与媒体查询不同的是,在集装箱查询方面有些“值得注意的”。 他们看起来比预期的要复杂。

我数月来一直在用容器查询, 这些东西都由我们整理出来,

> 检测到不支持的浏览器
>
> 似乎您正在使用一个不支持容器查询的浏览器。 如此一来,
>
> 你可能仍能理解这篇文章, [supported browser](https://caniuse.com/css-container-queries).

## 实用案例

假设我们有一个 `ProfileCard` 组件,用于显示用户配置文件的关键信息:

![](../../images/06_responsive_css_18_01_005.png)

安东尼·哈里斯@ boxmodel

- 美国旧金山
- 工作人员UI/UX设计师
- 2012年2月11日,纽约
- 2055个员额

跟着

消息

![](../../images/06_responsive_css_18_02_012.png)

凯·贝希斯坦博士@pianofingers

- 柏林,德意志
- 物理学家
- 2015年5月22日.
- 595个员额

跟着

消息

![](../../images/06_responsive_css_18_03_013.png)

法贾勒·辛格@法贾勒31

- 加利福尼亚温哥华
- 首席工程师
- 2013年5月18日.
- 2268个员额

跟着

消息

在这一特殊情况下, `ProfileCard` 相当狭小,所以信息堆积在1高的柱子上。

在其他情况下,我们可能会有更多的呼吸空间。 如果我们的配置卡能够根据可用的空间在布局上自动转换,那会不会很酷?

也许这样的事情:

![](../../images/06_responsive_css_18_04_007.png)

威廉·戈麦斯@威廉49

- 开罗,埃及
- 销售经理
- 2021年10月16日.
- 261个员额

跟着

消息

内 *some* 案件,我们可以使用媒体查询 如果,我们 `ProfileCard` 带有视图大小的缩放... 但情况并非总是如此。

例如,也许我们用这样的弹性网格来安排这些牌:

配置文件数量

![](../../images/06_responsive_css_18_05_003.png)

阿卜杜勒·威尔逊@阿布杜勒91

- 伊斯坦布尔,TR
- 自由连线器
- 2023年6月5日.
- 407个员额

跟着

消息

![](../../images/06_responsive_css_18_06_007.png)

让·冈萨雷斯@让42

- 香港,香港,中国
- 工程副总裁
- 2022年6月17日.
- 员额

跟着

消息

![](../../images/06_responsive_css_18_07_008.png)

罗莎·艾哈迈德@罗萨81

- 非洲联盟,悉尼
- 纹身艺术家
- 2013年1月11日.
- 员额

跟着

消息

![Grid of 5 cards. The first row has 3 cards, and each card uses the narrow layout. The second row only has 2 cards, and so each card in that row uses the wide layout.](../../images/06_responsive_css_18_08_grid_of_5_cards_the_first_row_has_3_cards_and_each_card_uses_the_narrow_layout_the_second_row_only_has_2_cards_and_so_each_card_in_that_row_uses_the_wide_layout.png)

这样的动态布局,每个 `ProfileCard` 考虑到可用的空间,将使用最合理的布局。 与观景台的大小无关!.

媒体查询显然不是这项工作的正确工具。 相反,我们可以使用 *container queries* 来解决这个问题。 情况如下:

```css
.child-wrapper {
  container-type: inline-size;
}

.child {
  /* Narrow layout stuff here */
}

@container (min-width: 15rem) {
  .child {
    /* Wide layout stuff here */
  }
}
```

我们定义我们的狭义布局风格 `.child` 块,如果容器是 `15rem` 或更大一点。

**But wait, what’s the deal with `.child-wrapper`?** 这是什么 `container-type` 财产做?

这就是事情变得有点棘手的地方 为了使用集装箱查询,我们首先需要明确界定集装箱。 这可能产生一些意想不到的后果。

**It’s worth spending a few minutes digging into this.** 了解这个核心机制将拯救我们 *hours* 沮丧的一线。 让我们谈谈集装箱查询的“不可能的问题”。

## 解决一个不可能的问题

自从“反应设计”成为一件事情以来, 那么,为什么我们只是现在被介绍?

20年来 CSS 工作组一直在说同样的话: *It’s impossible to implement container queries. It can’t be done.*

**This’ll be much easier to understand with an example.** 考虑这一设想:

```html
<style>
  p {
    width: fit-content;
    outline-style: solid;
  }
</style>
<p>
  <strong>Hello World!</strong>
</p>
```

如果你不熟悉的话 `fit-content` 关键词,这是一个基于元素内容的动态值。 如果您在段落中添加/删除一些词语, 您会注意到段落更改大小 :

字符数

5.9rem语

哈罗世界!

现在,让我们假设我们想撞上 `font-size` 视容器大小而定。 我们可以想象做这样的事情:

```css
p {
  width: fit-content;
}

@container (max-width: 10rem) {
  p strong {
    font-size: 3rem;
  }
}
```

这似乎有道理... 当我们的父母 `<p>` 标记为 10rem 或较小, 我们应用 `font-size: 3rem` 页:1 `<strong>` 标记在内。

**But let’s really think about this.** 当我们改变元素时 `font-size`这不仅仅影响人物的身高。 这也影响了元素 *width*:

字体大小

6点

哈罗,世界!

当我们的容器是10rem或更小的时候,我们就会采用导致容器生长的样式 *beyond* 10点 那个 CSS 我们有条件地应用 使得条件不再得到满足!

**This next demo shows what would happen if this sort of thing were allowed.** 减少字符数直到容器小于10rem,并注意会发生什么:

> 闪烁的警告
>
> 与这个演示交互会让UI闪烁. 闪烁的速度约为每秒2x(因此相对缓慢).

字符数

32.1rem语

哈罗世界!

这句话包含了几个不同的词.

我花了一分钟才真正明白问题所在。

当我们 `<section>` 不到10rem宽, 我们的条件得到满足, 所以我们应用一些 CSS,凸起字体大小。 但这会导致我们 `<p>` 要扩展的标签, 这会导致父目录 `<section>` 成长于 `10rem` 门槛! 那个 CSS 我们写 *inside* 容器查询可以影响容器本身,导致这些无限的闪烁UI循环。

这是核心问题,这是 CSS 工作组说无法解决。 这就是为什么我们直到现在才进行集装箱查询。

我们不会遇到这样的问题。 *media* 因为他们的条件基于不可改变的全球国家。 CSS 并不赋予我们改变诸如景点宽度或用户动作偏好等事物的权力。 因此,我们不可能让媒体的询问无效。

我在用这个 `fit-content` 这里要说明这个问题的关键词,但问题比这个特殊财产要广泛得多。 里面有很多东西 CSS 以这种方式工作,父母对子女作出积极的反应。

这个无法解决的问题的解决方案突然出现,引入了一个完全无关的API.

### 包含的 API

那个 *Containment* API,几年前发布, 允许我们指定某些片段 DOM 并且不会漏出并影响其他部分 DOM.

我并不想继续这样,

图像宽度

包含

无( 默认)

大小

![an axolotl in an aquarium](../../images/06_responsive_css_18_09_an_axolotl_in_an_aquarium.png)

轴olo属(学名:Axolotl)是水产科下的一个属,为滑稽植物. 照片来自Pokémon, 这是我最喜欢的动物之一

默认,我们的红盒会成长和收缩 以控制它的孩子。 这正是引起集装箱查询问题的动态行为。

**By setting `contain: size` on the parent, we sever this connection.** 因此,集装箱的高度不再取决于其内容. 如果我们不指定一个明确的 `height`,容器会倒塌到0px(加垫)。

封装API的设计考虑到了性能优化. CSS 是一种非常活跃的语言,这意味着浏览器经常必须这样做 *a lot* 当事情变了,工作。 例如:当我们调整轴形图像的高度时,它不仅会影响演示中的元素,而且会影响演示中的元素. *everything that follows in this article*。像这样的段落会在每次大小变化上下移动,导致排版重新计算和重新油漆。

所以,如果我们 *know* 一个元素是自成一体的 并且不会影响其他任何东西, 我们可以使用 `contain` 属性让浏览器知道它可以跳过某些计算。 有用的类比 React Devs:这有点像 `React.memo()`。我们可以使用 `contain` 选择不进行我们知道是不必要的重新计算。

现在,说实话,我还没有发现自己使用 `contain` 定期。 现代浏览器已经大量优化,将跳过显然不必要的计算. 我觉得 `contain` 主要是针对边缘情况,或针对每一次业绩下降都至关重要的情况。

**But this API has provided the final foundational piece for container queries!** 这就是我们如何解决这个不可能的问题。 这个API赋予我们“短路”无穷环路的能力,通过指定一个父线 *shouldn’t* 积极回应其内容。

> 有关遏制的更多信息
>
> 我们只是抓取 API 的表面。 我建议从Rachel Andrew看这篇文章: [Helping Browsers Optimize With The CSS Contain Property](https://www.smashingmagazine.com/2019/12/browsers-containment-css-contain-property/).
>
> 老实说,我不认为大多数前端开发者 *need* 若您好奇, 这是我找到的最佳介绍资源。

## 我们的第一个容器查询

考虑到所有这些情况,让我们写一个 " 问候世界 " 集装箱查询:

```html
<style>
  section {
    container-type: size;
  }

  @container (max-width: 12rem) {
    p {
      font-weight: bold;
      color: red;
    }
  }
</style>

<section>
  <p>
    This text becomes bold and red in small containers.
  </p>
</section>
```

首先,我们宣布 `<section>` 元素是一个容器。 这将允许它的后代 使用它作为测量棒,应用 CSS 当满足某些条件时。

接下来,我们创建一个容器查询,选择 `<p>` 当我们的容器宽度为12rem或更小时, 就会调整它的化妆品样式。 当符合条件时, CSS 在该块内将适用,案文将变得粗体和红色。

如果您正在用大屏幕在设备上观看, 您可以自己看到: 调整大小 **Result** 通过单击和拖动分隔符,或者用左/右箭头键聚焦。

**There’s a problem with this implementation, though.** 当我们给我们的容器提供一些化妆品时,它变得很明显:

```html
<style>
  section {
    container-type: size;
    background-color: peachpuff;
    border: 2px solid;
    padding: 8px;
  }
</style>

<section>
  <p>
    Uh oh! Something funky is happening here.
    For some reason, this paragraph of text
    is overflowing.
  </p>
</section>
```

和我们所看到的axolotl的例子一样, 父母的元素不再对孩子作出动态反应。 与其成长为适合里面的段落,它倒塌到一无所有;我们可以看到背景颜色的唯一原因是,这个元素碰巧有一些粘贴!

当我们准备好 `container-type: size`,我们告诉浏览器,这个元素的布局并不取决于它的孩子。 这阻止了我们之前看到的无限循环,但也打破了我们对于如何实现这一循环的核心假设之一。 CSS 工作起来!

正如我们在单元一中学到的 [width and height work differently on the web](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/11-height):

- 在宽度方面,元素往往会膨胀,填充由该表提供的空间。
  
  父关系。
- 在高度方面,元素往往会萎缩
  
  孩子们

认为空 `<div>` 没有 CSS 应用了它。 它会是0px高, **but it won’t be 0px wide.** 不论是否包含任何内容,

当我们准备好 `container-type: size`,我们有效地告诉浏览器在决定元素大小时忽略其内容;它就像里面的一切设置一样 `position: absolute`,把它从流。 因此,元素崩溃到0px高(加上设置的垫/边框).

幸运的是,还有另一种价值,我们可以用于 `container-type` 财产, `inline-size`:

```html
<style>
  section {
    container-type: inline-size;
    background-color: peachpuff;
    border: 2px solid;
  }

  @container (max-width: 12rem) {
    p {
      font-weight: bold;
      color: red;
    }
  }
</style>

<section>
  <p>
    Yay, it works! The parent’s height will
    change dynamically to accommodate its
    content, and the container query still
    fires when the container is resized!
  </p>
</section>
```

术语 `inline-size` 这里提到 *inline dimension,* 通常为宽度。 他们给它起的名字 `inline-size` 改为 `width` 作为走向 [logical properties](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/03-cardinality#logical-properties),使用抽象术语来表示左/右和宽/高来表示不同的语言和写作模式。

我们在这里说的是 *width* 内容。 因此,它可以被其后代用作测量棒. 该元素 *height*相比之下,基于其内容,保留其生长/冲洗的默认行为.

**The golden rule with container queries is that we can’t change what we measure.** `container-type: inline-size` 让我们使用 `min-width`/`max-width` 我们集装箱查询中的条件,但不 `min-height`/`max-height`.

(编辑到 [Miriam Suzanne](https://www.miriamsuzanne.com/) {\fn黑体\fs22\bord1\shad0\3aHBE\4aH00\fscx67\fscy66\2cHFFFFFF\3cH808080}因为这金色的规则 米里亚姆也是解决了集装箱查询这一不可能的问题的人,也是我们今天有这些查询的主要原因. 她是最好的。 )
