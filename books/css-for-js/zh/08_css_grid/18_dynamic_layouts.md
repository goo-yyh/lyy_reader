# 动态布局

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/18.01-new-layout-possibilities

让我们假设我们有这张牌的设计:

![A big yellow pufferfish](../../images/08_css_grid_18_01_a_big_yellow_pufferfish.jpg)

布雷特的死鱼

我为动画设计单元 创作了这个构图 在我的即将到来的课程中,Whimsical动画。 该鱼是Bret Victor的“停止绘制死鱼”演讲的点头词,在课程中提及。

这看起来还不错 但当我们把它放进网格里时 会发生一些怪事:

注意图像的宽度不同吗? 例如,鱼的形象比最终的超级计算机形象要宽得多. 这是怎么回事?

让我们看看 CSS. 四张牌按两栏网格排列(缩小为较小屏幕上的一栏网格):

```css
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;

  @media (max-width: 32rem) {
    grid-template-columns: 1fr;
  }
}
```

我们正以4个顶级电网充电 `<article>` 纸牌。 每张卡都声明自己的双柱网格:

```css
.grid article {
  display: grid;
  grid-template-columns: 2fr 1fr;
}
```

目标在于让画像占据每张卡片里狮子的空间份额, **But the `fr` unit is designed to be flexible;** 会的 *try* 以匹配要求的比例,但它会根据内容进行调整。

**This is actually a very good thing.** 我们 *could* 我们不希望结果:

```html
<style>
  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    
    @media (max-width: 32rem) {
      grid-template-columns: 1fr;
    }
  }
  .grid article {
    display: grid;
    
    /* 👇 This is the change 👇 */
    grid-template-columns: 66% 1fr;
  }
</style>

<div class="grid">
  <article>
    <img
      alt="A big yellow pufferfish"
      src="/img/thumb-fish.jpg"
    />
    <div class="content">
      <h2>Bret’s Dead Fish</h2>
      <p>
        I created this render for the Animation Design module in my upcoming course, Whimsical Animations. The fish is a nod to Bret Victor’s talk, “Stop Drawing Dead Fish”, which is referenced in the course.
      </p>
    </div>
  </article>
  <article>
    <img
      alt="two white sneakers with pink details and a shiny sparkly rainbow"
      src="/img/thumb-sneakers.jpg"
    />
    <div class="content">
      <h2>Big Shoes To Fill</h2>
      <p>
        In this piece, I tried to create my own sneaker design, taking
        inspiration from the Air Force Ones I’ve been wearing for most of
        my adult life. Topographically, shoes are a really weird shape, so
        this was a good challenge!
      </p>
    </div>
  </article>
  <article>
    <img
      alt="three colorful guitar pedals, with foot controls and knobs"
      src="/img/thumb-guitar-pedals.jpg"
    />
    <div class="content">
      <h2>Guitar Pedalboard</h2>
      <p>
        Over the past few years, I’ve been getting back into music
        production, and have started collecting effect pedals. This render
        is my attempt to create my own pedal designs. The middle one is
        meant to look a bit like Zoidberg.
      </p>
    </div>
  </article>
  <article>
    <img
      alt="A very complicated machine with a plane-style throttle, a piano keyboard, radar, a bunch of sliders and knobs, and so much more"
      src="/img/thumb-machine.jpg"
    />
    <div class="content">
      <h2>Infinite Supercomputer</h2>
      <p>
        I spent more time than I’d care to admit creating an enormous
        machine in Blender, full of weird knobs and sliders and extras. The
        goal was to produce a completely ridiculous cockpit-style panel.
      </p>
    </div>
  </article>
</div>
```

在某些视图大小上, 纸牌的大小并不大, 无法将可用空间的 2⁄3rd用于图像 *and* 仍然包含文本内容。 如果我们强迫那列纵队有固定的大小, 文本可能会溢出:

![Screenshot showing the fourth card. The machine image is nice and wide, but the text column is spilling beyond the right edge of the card](../../images/08_css_grid_18_02_screenshot_showing_the_fourth_card_the_machine_image_is_nice_and_wide_but_the_te.png)

因此,我们的灵活性从 `fr` 单位是一件好事。 **The problem is that each card is doing its own internal calculation.** 第一张卡片(Bret's Dead Fish)中的片头由小字组成,因此可以舒适地放入狭小的栏目中. 但最终卡片的片头(“无限超级计算机”)需要更多的空间。

**If you’ve worked with CSS for a while, you’ve probably gotten stuck in cul-de-sacs like this.** 最大的问题之一 CSS 是何时 *siblings* 需要了解巢/复杂布局中的彼此。

**Miraculously, subgrid offers a solution to these sorts of problems.** 看看这个:

```html
<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(2, 2fr 1fr);
    
    @media (max-width: 32rem) {
      grid-template-columns: 2fr 1fr;
    }
  }
  .grid article {
    grid-column: span 2;
    display: grid;
    grid-template-columns: subgrid;
  }
</style>

<div class="grid">
  <article>
    <img
      alt="A big yellow pufferfish"
      src="/img/thumb-fish.jpg"
    />
    <div class="content">
      <h2>Bret’s Dead Fish</h2>
      <p>
        I created this render for the Animation Design module in my upcoming course, Whimsical Animations. The fish is a nod to Bret Victor’s talk, “Stop Drawing Dead Fish”, which is referenced in the course.
      </p>
    </div>
  </article>
  <article>
    <img
      alt="two white sneakers with pink details and a shiny sparkly rainbow"
      src="/img/thumb-sneakers.jpg"
    />
    <div class="content">
      <h2>Big Shoes To Fill</h2>
      <p>
        In this piece, I tried to create my own sneaker design, taking
        inspiration from the Air Force Ones I’ve been wearing for most of
        my adult life. Topographically, shoes are a really weird shape, so
        this was a good challenge!
      </p>
    </div>
  </article>
  <article>
    <img
      alt="three colorful guitar pedals, with foot controls and knobs"
      src="/img/thumb-guitar-pedals.jpg"
    />
    <div class="content">
      <h2>Guitar Pedalboard</h2>
      <p>
        Over the past few years, I’ve been getting back into music
        production, and have started collecting effect pedals. This render
        is my attempt to create my own pedal designs. The middle one is
        meant to look a bit like Zoidberg.
      </p>
    </div>
  </article>
  <article>
    <img
      alt="A very complicated machine with a plane-style throttle, a piano keyboard, radar, a bunch of sliders and knobs, and so much more"
      src="/img/thumb-machine.jpg"
    />
    <div class="content">
      <h2>Infinite Supercomputer</h2>
      <p>
        I spent more time than I’d care to admit creating an enormous
        machine in Blender, full of weird knobs and sliders and extras. The
        goal was to produce a completely ridiculous cockpit-style panel.
      </p>
    </div>
  </article>
</div>
```

**How cool is this??** 🤯

在最初的版本中,母网格是单柱布局(在较小的屏幕上),它包含了一批独立的网格. 在这个新版本中, *parent* 网格持有双列布局 :

![The grid from the playground above, showing that each card has an image which is 95.85px wide and a text column that is 96.15px wide](../../images/08_css_grid_18_03_the_grid_from_the_playground_above_showing_that_each_card_has_an_image_which_is.png)

在原版中,母网格为两栏布局,每张卡片分配到一个网格单元格. 在这个新版本中,父网格增长到 *four* 列数 :

![The grid from the playground above, showing that the two image columns (1 and 3) are the same size at 67px. The second column is 73px, and the final column is 96px.](../../images/08_css_grid_18_04_the_grid_from_the_playground_above_showing_that_the_two_image_columns_1_and_3_ar.png)

每个 `<article>` 横跨其中两个栏(`grid-column: span 2`),并从母体继承列定义(`grid-template-column: subgrid`).

**As a result, the grid can dynamically react to content changes.** 试着在操场上抹掉“超级计算机”一词,

**As a result, the grid can dynamically react to content changes.** 如果最后一张牌(“无限超级计算机”)的标题较短,整个网格将重新排列,缩小文本列,并允许显示更多的图像。

老实说,我并不习惯考虑这样的布局。 在子网格之前, 我或许已经解决了这个问题, 这将确保布局永远不会破裂,但记住,一个组合的目标是尽可能多地显示图像! Subgrid允许我们动态地适应内容,这样我们可以在各种情况下产生尽可能最好的UI.

**This is where subgrid truly shines, in my opinion.** 通过将网格向下延伸,这意味着我们可以让兄弟姐妹们互相反应,方式直到现在才可能。
