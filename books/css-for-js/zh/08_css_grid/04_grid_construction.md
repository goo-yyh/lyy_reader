# Grid 建筑业

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/05-grid-construction

所以我们看到了 CSS Grid 能够 *implicitly* 当我们通过它时,建立一个网格。 但真正的魔力却 CSS Grid 从能够 *explicitly* 定义我们自己的网格。

先定义一些栏目. 我们这样做与 `grid-template-columns` 属性 :

这个地产控制着两件事:

- 我们希望我们的网格的列数
- 每个列的单个宽度

在此情况下,我们规定要设置二柱网格,第一柱占可用空间的25%,第二柱占75%.

**Unlike in Flexbox, these values aren't “suggestions”, they're hard limits.** 尝试重新调整上面的“ result” 面板的大小; 第一列从不停止缩小, 即使其内容空间不够!

这种行为会造成问题。 如果我们的列 碰巧有一个大图像, 它会溢出 默认:

## 弹性列

如果我们希望我们的柱子能壮大 如果它们的内涵不适合呢?

为此,我们有了新的 `fr` 单位 :

```html
<style>
  .wrapper {
    display: grid;
    grid-template-columns: 1fr 3fr;
  }
</style>

<div class="wrapper">
  <aside>
    <img
      alt="Curious-looking dog"
      src="https://courses.joshwcomeau.com/cfj-mats/dog-one-300px.jpg"
    />
  </aside>
  <main>Main content</main>
</div>
```

那个 `fr` 单位带 Flexbox- 具有灵活性 CSS Grid你可以认为它有点像 `flex-grow`除了它正在运行上 *columns*,而不是关于实际的孩子元素。

`fr` 代表“违反”。 在这个例子中,我们说,第一纵队应该占用1个"单位"的空间,第二纵队应该占用3个"单位". 共有4个单位,因此第一列为1/4级,第二列为3/4级.

喜欢 `flex-grow`,则 `fr` 单位灵活。 在这个例子,我们的第一栏 *wants* 占据了四分之一的空间 但它的孩子太宽了,所以它会成长以容纳它。

这种行为只发生在 `fr` 单位(以及 `auto`). 像素,rem和百分比都是硬性限制.

还有一件事值得注意 `fr` 即是它散发 *available* 空间。 考虑这种情况:

```html
<style>
  .wrapper {
    display: grid;
    grid-template-columns: 200px 2fr 1fr;
  }
</style>

<div class="wrapper">
  <aside>1</aside>
  <main>2</main>
  <section>3</section>
</div>
```

第一,电网为第一列预留200px. 然后,它把剩下的空间分配给另外2个。 就是这样 `flex-grow` 我们工作的时候 *don't* 设定 `flex-basis` 改为 0。

## 隐形行

CSS Grid 是二维布局模式。 开始两维工作吧!

```html
<style>
  .wrapper {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
</style>

<div class="wrapper">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
  <div class="item">4</div>
  <div class="item">5</div>
  <div class="item">6</div>
  <div class="item">7</div>
</div>
```

在这个例子中,我们创建了一个两栏网格,然后我们给了它7个孩子. 默认行为在 CSS Grid 就是每个孩子都有自己的牢房 我们的网格会隐含地创造出它所需要的尽可能多的行.

这些排有多高? 默认情况下,他们根据孩子的需要成长和收缩. 举个例子:

```html
<style>
  .wrapper {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
  
  .item:nth-of-type(1) {
    background: pink;
    height: 50px;
  }
  .item:nth-of-type(2) {
    background: peachpuff;
    height: 30px;
  }
  .item:nth-of-type(3) {
    background: lavender;
    height: 40px;
  }
  .item:nth-of-type(4) {
    background: honeydew;
    height: 80px;
  }
</style>

<div class="wrapper">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
  <div class="item">4</div>
</div>
```

我们的电网有两排,每排有两个孩子。 在第一排,我们最高的孩子是第一个,在50px,所以网格被赋予50px的高度. 在第二排中,第二列将更高的孩子抱在80px,因此得到80px的高度.

是这样的:

Grid 儿童![](../../images/08_css_grid_04_01_stem.png)Grid 结构![](../../images/08_css_grid_04_02_stem.png)

您也可以使用 CSS Grid 编舞:

![Screenshot of the CSS Grid devtools, showing the above grid with grid annotations](../../images/08_css_grid_04_03_screenshot_of_the_css_grid_devtools_showing_the_above_grid_with_grid_annotations.png)

当我们根据某些数据渲染时 隐含的行很方便 就像一个搜索结果页 我们可以把一堆东西扔进我们的网格里 相信每一行都适合内容大小

但如果我们想控制每排的高度呢?

## 明确行数

当创建整个布局时 CSS Grid,通常给每行一个明显的高度. 我们能用这个 `grid-template-rows` 属性。

```html
<style>
  .wrapper {
    display: grid;
    grid-template-rows: 64px 1fr 100px;
    min-height: 100%;
  }
</style>

<div class="wrapper">
  <header>My Website</header>
  <main>Content goes here</main>
  <footer>Copyright notice</footer>
</div>
```

我们创造了三行:一个64px-tall页眉,一个100px-tall页脚,以及填补剩余空间的主要内容区.

请注意,为了让电网填充页面,我们必须使用 [min-height percentage trick](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/11-height) 我们也可以设定 `min-height: 100vh`但没有移动方便。

## 出境物品

让我们想象一下,我们创造了一个明确的 CSS Grid 一栏三行。 默认情况下,每个孩子会被分配到自己的细胞.

如果我们包括三个以上儿童,怎么办?

```html
<style>
  .wrapper {
    display: grid;
    grid-template-rows: 1fr 1fr 1fr;
    height: 100vh;
  }
</style>

<div class="wrapper">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
  <div class="item">4</div>
</div>
```

在这个例子中,我们只宣布了3行,但增加了4个孩子,因此浏览器创建了4行并挤进去. 它不会引起溢出,只是表示其他元素可用的空间较少.

认为“隐性电网”和“显性电网”有点误导。 说得更准确 *individual rows / columns* 可以隐含或明示。 如果我们增加更多的儿童,“明确网格”仍然可以产生隐含的栏或行。

## 差距

一样 Flexbox我们可以把水沟建进我们的电网 `gap` 属性 :

```html
<style>
  .wrapper {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
</style>

<div class="wrapper">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
  <div class="item">4</div>
  <div class="item">5</div>
  <div class="item">6</div>
  <div class="item">7</div>
</div>
```

如果我们只希望各行之间有间隙,而不是各栏之间有间隙呢? 我们可以指定两个值,每个方向一个:

```html
<style>
  .wrapper {
    display: grid;
    grid-template-columns: 1fr 1fr;
    /* 8px between rows, 0px between columns */
    gap: 8px 0px;
  }
</style>

<div class="wrapper">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
  <div class="item">4</div>
  <div class="item">5</div>
  <div class="item">6</div>
  <div class="item">7</div>
</div>
```

`gap` 这是一个相对现代的特点, 虽然它已经成长为 [quite well-supported](https://caniuse.com/mdn-css_properties_gap_grid_context) 在现代浏览器中。 如果您需要支持Internet Explorer,请使用 `grid-gap` 属性。 这两个属性可以互换使用.

## “重复”功能

假设我们建造一个周计划员/议程应用程序.

![A handdrawn sketch of a weekly planner](../../images/08_css_grid_04_04_a_handdrawn_sketch_of_a_weekly_planner.png)

我们需要6列:"元数据"的1根宽柱,然后每周每天有5根等宽柱. *

![The same sketch, but with annotations for the columns](../../images/08_css_grid_04_05_the_same_sketch_but_with_annotations_for_the_columns.png)

我们可以逐字写出每列:

```css
.calendar {
  grid-template-columns:
    250px 1fr 1fr 1fr 1fr 1fr;
}
```

这很好,但有点摩擦 也很难一看就知道有多少柱子

幸运的是, CSS Grid 引入一个功能,使生活更加简单:

```css
.calendar {
  grid-template-columns: 250px repeat(5, 1fr);
}
```

我们说我们应该重复 `1fr` 价值5倍。 最终结果相同,但更容易阅读.

这最常用的是 `fr` 单位,但它不一定是! 我们可以使用任何单位,比如 `repeat(4, 200px)`.

## 练习

### 僧侣

皮耶特·蒙德里安(Piet Mondrian)是一位荷兰画家,以他绘画的彩色广场而闻名.

假设我们建了一个蒙德里安球迷俱乐部网站, 我们希望布局符合他的美学:

![A website in the style of Piet Mondrian](../../images/08_css_grid_04_06_a_website_in_the_style_of_piet_mondrian.png)

在下面的游乐场打一针 评论中增加了一些有益的设计准则。

**Note:** 这个游乐场从全黑背景颜色开始,这可以给人一种被窃听/没有加载的印象. 抱歉弄错了!

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```css
> html, body {
>   height: 100%;
> }
>
> .wrapper {
>   --blue: hsl(250deg 100% 55%);
>   --yellow: hsl(50deg 100% 50%);
>   --red: hsl(350deg 100% 45%);
>   --white: hsl(0deg 0% 100%);
>   display: grid;
>   grid-template-columns: 200px 1fr;
>   grid-template-rows: 200px 1fr;
>   gap: 32px 16px;
>   min-height: 100%;
> }
>
> body {
>   background: hsl(0deg 0% 2%);
>   padding: 0;
>   margin: 0;
> }
>
> .blue-box {
>   background: var(--blue)
> }
> .red-box {
>   background: var(--red);
> }
> header {
>   background: var(--yellow);
>   display: flex;
>   justify-content: flex-end;
>   align-items: flex-end;
>   padding: 8px 16px;
> }
> main {
>   background: var(--white);
> }
> ```

### 日历

让我们创建一个微型日历:

![A small calendar showing 30 days in an unnamed month](../../images/08_css_grid_04_07_a_small_calendar_showing_30_days_in_an_unnamed_month.png)

一些说明:

- 黑暗的外部边界是挑战的一部分! 它应该整齐地围绕日历。
- 为了简单起见,我们假设这个月的第1天是星期日.
- 日历上的每一天应为方形,尺寸为2rem×2rem.
  
  *
- 我们用 React 对于这个, 使它更容易 产生30个儿童元素 我们需要。 但你不需要调整任何 JSX时,只有 CSS.

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```jsx
> function Calendar() {
> ```
