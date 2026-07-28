# 对齐技巧

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/03-alignment-tricks

Flexbox 说到对齐 给我们两招不错 学一对儿.

## 基线调整

一个常见的UI模式是将网站的标志放在主导航之前:

在这个例子中,我们垂直地调整了项目 `center`但看起来不太对劲 对吧?

![A line drawn through the playground above shows center-alignment](../../images/05_flexbox_03_01_a_line_drawn_through_the_playground_above_shows_center_alignment.png)

问题是 `align-items: center` 这案子不是我们想要的 相反,我们希望确保每个字符的底部对齐,如果写在一页上,就会是这样.

这可以用 `align-items: baseline`:

![A line drawn through the playground above shows center-alignment](../../images/05_flexbox_03_02_a_line_drawn_through_the_playground_above_shows_center_alignment.png)

值得注意的是,这种“公正可行”,即使有多种 DOM 水平。 它甚至与专门 HTML 输入和按钮等元素。 这里有一个比较复杂的例子:

```html
<style>
  form {
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>

<form>
  <label for="email">
    <div>
      <strong>
        Email:
      </strong>
    </div>
  </label>
  <input type="email" id="email" value="test@hello.com" />
</form>
```

> 小心萨法里!
>
> 在更古老的Safari版本中,基线对齐在使用空文本输入时是buggy.
>
> 例如,假设我们有以下设置:
>
> ![A form input with a correctly-aligned label](../../images/05_flexbox_03_03_a_form_input_with_a_correctly_aligned_label.png)
>
> 我们使用 `align-items: baseline` 将输入的标签与输入的内容完全一致。 遗憾的是,当该投入是空的时,对齐变化:
>
> ![A form input with a label stuck near the bottom of the input](../../images/05_flexbox_03_04_a_form_input_with_a_label_stuck_near_the_bottom_of_the_input.png)
>
> **Fortunately, this bug was fixed in Safari 26, released in September 2025.** 虽然如此,当我在2026年初写这个的时候, 仍然有 *tons* 苹果用户还没有更新到最新的浏览器/操作,
>
> 在此之前,最简单的解决方案是添加占位符文本! 只要输入有占位符,基线对齐仍会正确运行. 如果您不想包含任何可见的占位符文本, 您可以设置为单一的空白字符 :
>
> ```html
> <input
>   type="text"
>   placeholder=" "
> />
> ```

### 中心与基线?

这里有一个有趣的想法实验: 如果我们想 *combine* `baseline` 和 `center` 校正,使最高的物品垂直中心,然后所有兄弟姐妹都与基准一致?

![A screenshot showing a logo and navigation which are baseline-aligned, but then centered within a larger container](../../images/05_flexbox_03_05_a_screenshot_showing_a_logo_and_navigation_which_are_baseline_aligned_but_then_centered_within_a_larger_container.png)

花几分钟给它一个机会。 把它当作一种无限制的练习(没有"正确的答案").

```html
<style>
  nav {
    height: 100px;
    outline: 2px solid;
    display: flex;
    flex-direction: column;
  }
  ul {
    display: flex;
    justify-content: space-evenly;
    align-items: baseline;
  }
  h1 {
    font-size: 32px;
  }
</style>

<nav>
  <ul>
    <li>
      <h1>Tommy's</h1>
    </li>
    <li>
      <a href="">Home</a>
    </li>
    <li>
      <a href="">Browse</a>
    </li>
  </ul>
</nav>
```

一旦你给它一个机会, 看看我是怎么做到的:

> 视频跳过 。

> 没有了 <h1>
>
> 在以上视频中,网站名称(“Tommy's”)是一个 `<h1>`。这与游乐场不符,这里的站点名称在 `<div class="logo">`.
>
> 从语义上讲,这是不完全正确的 `h1`。我们的页面应该只有一个 `<h1>` 元素,并应当反映 *page.* 每个页面的站点名称相同,因此不会告诉用户每个特定页面的内容.
>
> 抱歉弄错了!

## 对齐自己

目前为止,我们一直在让所有的儿童都加入一个团体。 但是,如果我们想要特定的孩子有特定的配对呢?

Flexbox 给我们 `align-self` 财产来管理这种情况!

举个例子 注意第一件物品粘贴在集装箱开始处,而所有其他儿童则以中心为中心:

```html
<style>
  section {
    display: flex;
    flex-direction: column;
    /* Set all children to be center-aligned */
    align-items: center;
  }
  
  a:first-of-type {
    /* Override that default alignment */
    align-self: flex-start;
  }
</style>

<section>
  <a href="">← Go back</a>
  <a href="">View account</a>
  <a href="">Make a transfer</a>
  <a href="">Request a loan</a>
</section>
```

我们的交互式 Flex 部件已经更新, 这样可以给出最后的项目 (“ World ” ) `align-self`。检查出来:

哈罗

改为:

联合国

世界

主轴

横轴

弹性方向:行

弹性方向:列

弹性方向:行

参数内容: 弹性启动

参数内容: 弹性结束

参数内容: 中

参数内容: 间距

参数内容: 绕行

参数内容:空间均匀

参数内容: 弹性启动

对齐项目:长度

对齐项目:灵活启动

对齐项目:弹性终端

对齐项目: 中

对齐项目:基准

对齐项目:长度

对齐自我: 伸展

对齐自身:灵活启动

对齐自定义: 弹性结束

对齐自身: 中心

对齐自身:基线

对齐自定义: 弹性结束

### 自我辩护呢?

`align-self` 允许我们沿着交叉(二级)轴选择每个单个项目的具体对齐选项。 但主轴呢?

很遗憾 `justify-self` 不存在在 Flexbox如果你想到它, 它有点合理 它不会! 事实上, *it's good that it doesn't exist*.

我们可以用其它特性 来解析主轴定位 `flex-grow`, `flex-shrink`, `flex-basis`,以及 `order`。这些属性提供 *much* 灵活性大于 `justify-self` 会的!

我们将在未来的教训中学习所有这些属性.
