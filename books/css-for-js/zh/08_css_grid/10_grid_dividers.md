# Grid 分隔符

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/11-grid-dividers

让我们想象一下你在利用 CSS Grid 创建杂志布局,下面有1个大故事和2个小故事:

在你准备运送的时候,主要设计师在Slack上呼唤你:“Hi yuyuehui——讨厌这样对你,但设计刚刚得到更新”。

这是新的设计:

![The same layout, but with borders around each grid child](../../images/08_css_grid_10_01_the_same_layout_but_with_borders_around_each_grid_child.png)

具体来说,设计要我们在每个文章之间加入热粉红边框,增加一点化妆品. *panache*.

如果你愿意,你可以花几分钟时间 来应对这个挑战。 热平克的颜色以 CSS 变量, `--hot-pink`.

这是一个棘手的问题,因为没有任何方法可以让网格线清晰可见——即使我们能做到,它也不会是我们希望的,因为有些孩子跨越多个行/栏.

我们可以用背景颜色来解决这个问题!

我们采取的方法如下:

Grid 背景情况![](../../images/08_css_grid_10_02_dividers_layer_back.png)Grid 儿童![](../../images/08_css_grid_10_03_dividers_layer_front.png)

网格子被赋予与页面背景匹配的背景颜色. 网格容器被赋予热平克背景,但只在网格儿童之间和周围的小空间显示.

这是代码:

```html
<style>
  .wrapper {
    --hot-pink: hsl(340deg 100% 50%);
    display: grid;
    grid-template-columns: 1fr 1fr;
    padding: 2px;
    gap: 2px;
    background-color: var(--hot-pink);
  }
  
  .story {
    background-color: white;
    padding: 24px;
  }
</style>

<div class="wrapper">
  <article class="featured story">
    <img src="https://courses.joshwcomeau.com/cfj-mats/meerkat.jpg" alt="A curious meerkat pops up" />
    <h2>
      Study: Meerkats unseat dolphins as nature's smartest animal
    </h2>
    <p>
      Meanwhile, humans come in 4th, right after the surprisingly-wiley platypus.
    </p>
  </article>
  <article class="story">
    <img src="https://courses.joshwcomeau.com/cfj-mats/night-sky.jpg" alt="A vibrant shot of the night sky" />
    <h2>
      The Search for Extra-Terrestrial Life
    </h2>
    <p>
      In Ukraine, a team of dedicated interdisciplinary professionals work to answer one of history's longest unanswered questions: what's going on, up there?
    </p>
  </article>
  <article class="story">
    <img src="https://courses.joshwcomeau.com/cfj-mats/wall-art.jpg" alt="A colorfully-lit hallway" />
    <h2>
      The TIFF's Must-Watch List
    </h2>
    <p>
      As the Toronto International Film Festival picks up, 5 intrepid reporters will dedicate the week to watching every available film. At the top of the list so far: “Ephemeral Hallway”.
    </p>
  </article>
</div>
```

## 设置边框

Discord用户提出了上述办法。 `RebeccaB`一般来说,这是一个 *way* 比我原来用的方法要好!

这个方法唯一的问题就是它有点不够灵活. 例如,如果我们希望我们的内边边界是"内陷",而不到达容器的边缘,那就行不通了:

![The same magazine layout, but with gaps between the inner borders](../../images/08_css_grid_10_04_the_same_magazine_layout_but_with_gaps_between_the_inner_borders.png)

`RebeccaB`因为边界不是毗连的,

我们如何解决这个新问题:

- 由于没有边界到达边缘 整个集装箱上会加大量垫料
- 我们会有选择地把边框加进特定的网格儿童. 例如,第一个故事会沿着它的底边有一个边界。
- 我们将使用垫面来增加边界之间的距离,确保我们"按比例"应用垫面.

代码是这样的:

```html
<style>
  .wrapper {
    --hot-pink: hsl(340deg 100% 50%);
    display: grid;
    grid-template-columns: 1fr 1fr;
    border: 2px solid var(--hot-pink);
    padding: 24px;
  }
  
  .featured.story {
    padding-bottom: 24px;
    margin-bottom: 24px;
    border-bottom:
      2px solid var(--hot-pink);
  }
  
  .story:nth-of-type(2n) {
    padding-right: 24px;
    border-right:
      2px solid var(--hot-pink);
  }
  .story:nth-of-type(2n + 3) {
    padding-left: 24px;
  }
</style>

<div class="wrapper">
  <article class="featured story">
    <img src="https://courses.joshwcomeau.com/cfj-mats/meerkat.jpg" alt="A curious meerkat pops up" />
    <h2>
      Study: Meerkats unseat dolphins as nature's smartest animal
    </h2>
    <p>
      Meanwhile, humans come in 4th, right after the surprisingly-wiley platypus.
    </p>
  </article>
  <article class="story">
    <img src="https://courses.joshwcomeau.com/cfj-mats/night-sky.jpg" alt="A vibrant shot of the night sky" />
    <h2>
      The Search for Extra-Terrestrial Life
    </h2>
    <p>
      In Ukraine, a team of dedicated interdisciplinary professionals work to answer one of history's longest unanswered questions: what's going on, up there?
    </p>
  </article>
  <article class="story">
    <img src="https://courses.joshwcomeau.com/cfj-mats/wall-art.jpg" alt="A colorfully-lit hallway" />
    <h2>
      The TIFF's Must-Watch List
    </h2>
    <p>
      As the Toronto International Film Festival picks up, 5 intrepid reporters will dedicate the week to watching every available film. At the top of the list so far: “Ephemeral Hallway”.
    </p>
  </article>
</div>
```

`story:nth-of-type(2n)` 选择"地外"故事,以及会落入第一列的任何其他故事(在专题故事之后). 我们给它24px 右垫,和边界。

第二列中的故事以 `story:nth-of-type(2n + 3)`,它们被给予一个对称的量 左垫,这样两个柱子就离边界相当远。

这种办法有点像解决一个谜题;我们需要找到一种战略,把边界/铺设在个别儿童身上,从而创造出 *illusion* 一个内网格边框。

在大多数情况下,最好是采用本课前面描述的更简单的背景色彩方法. 但是,当我们需要额外的精确度时,这种办法可以提供更大的灵活性。

> 奇怪的数学
>
> 那个 `nth-of-type` 数学可能很难理解
>
> 如果我们写了 `nth-of-type(2n)`我们本来会选择每个孩子 因为我们只有三个孩子 `2n` 本来可以选择中子(“外地生命”).
>
> 当我们添加一个数字时(`2n + 3`),我们指定了冲抵。 而不是从一开始算起其他每个孩子, 我们开始算起从第3项起的每一个孩子。
>
> 在香草里 香草里 HTML/CSS 上下文,这些选择者非常强大。 老实说,当他们在一个由组件驱动的框架里工作时, 他们并不觉得和我一样相关 React.
>
> 这样我才能解决这个问题:
>
> ```jsx
> function Story({ data, index }) {
>   const needsLeftPadding = index >= 2 && index % 2 === 0;
>
>   return (
>     <article
>       style={{
>         paddingLeft: needsLeftPadding ? 24 : 0,
>       }}
>     >
>       {data.children}
>     </article>
>   );
> }
> ```
>
> 内 JavaScript,索引起始于 `0` 改为 `1`,这样 `index >= 2` 匹配第3项及以上。 然后我们检查 偶数与 `index % 2 === 0`.
>
> 两种方法同样有效,所以真正归结为个人品味. 这两种方法在性能或可用性方面没有任何实质性区别.
