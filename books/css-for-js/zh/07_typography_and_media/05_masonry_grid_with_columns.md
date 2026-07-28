# 共济会 Grid 带有列

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/05-masonry-layout

## (备选课程)

在上一节课中,我们看到 CSS 专栏布局可以用于执行"印刷"布局,如书籍或杂志文章. 但这不是它所能做的: 在这个教训中,我们将看看它如何能够用来执行一个 *masonry layout*.

> {\fn黑体\fs22\bord1\shad0\3aHBE\4aH00\fscx67\fscy66\2cHFFFFFF\3cH808080}一个快速提醒
>
> 共济会的布局在历史上非常难于在网络上拉动. 这一课中讨论的方法是稳健的,但相当有限;它在许多情况下不会奏效. 这些限制是: [discussed below](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/05-masonry-layout#limitations).

## 什么是泥浆布局?

由普利奇和Unsplash等网站制作成名,砖瓦布局是将元素堆放在不对称网格中的一种方式,像这样:

![A grid of photos, neatly interlaced](../../images/07_typography_and_media_05_01_a_grid_of_photos_neatly_interlaced.png)

这种布局方法常与图像一起使用,因为它允许我们用各种大小的元素来创建无缝网格. 如果我们想重塑这样的东西 CSS Grid 或 Flexbox我们最后会得到 更没有吸引力的东西:

![A grid of photos, with huge gaps between each row](../../images/07_typography_and_media_05_02_a_grid_of_photos_with_huge_gaps_between_each_row.png)

让我们看看如何 CSS 列允许我们创建砖瓦布局 :

> 视频跳过 。

**Correction:** 2: 16时,我说"字母间隔",当时我想说"行-高".

这是视频的密码游乐场:

```html
<ul>
  <li>
    <a href="">
      <img src="https://courses.joshwcomeau.com/cfj-mats/night-sky.jpg" />
    </a>
  </li>
  <li>
    <a href="">
      <img src="https://courses.joshwcomeau.com/cfj-mats/nasa-earth-shot.jpg" />
    </a>
  </li>
  <li>
    <a href="">
      <img src="https://courses.joshwcomeau.com/cfj-mats/cat-four-300px.jpg" />
    </a>
  </li>
  <li>
    <a href="">
      <img src="https://courses.joshwcomeau.com/cfj-mats/wall-art.jpg" />
    </a>
  </li>
  <li>
    <a href="">
      <img src="https://courses.joshwcomeau.com/cfj-mats/article-image-balloons.jpg" />
    </a>
  </li>
  <li>
    <a href="">
      <img src="https://courses.joshwcomeau.com/cfj-mats/article-image-standing.jpg" />
    </a>
  </li>
  <li>
    <a href="">
      <img src="https://courses.joshwcomeau.com/cfj-mats/article-image-spot.jpg" />
    </a>
  </li>
  <li>
    <a href="">
      <img src="https://courses.joshwcomeau.com/cfj-mats/otter.jpg" />
    </a>
  </li>
</ul>
```

## 限制

这种营造砖瓦布局的方法虽然很好,但是在各种情况下都行不通.

首先,物品从上到下排列:

![A grid of photos, with arrows showing them going from top to bottom, in columns](../../images/07_typography_and_media_05_03_a_grid_of_photos_with_arrows_showing_them_going_from_top_to_bottom_in_columns.png)

这与我们眼中的元素的路径不相容。 我们一般都从一面看网上的内容*,

![A grid of photos, with arrows showing them going from top to bottom, in columns](../../images/07_typography_and_media_05_04_a_grid_of_photos_with_arrows_showing_them_going_from_top_to_bottom_in_columns.png)

如果我们的内容没有顺序,这看起来可能没什么大不了的,但重要的是要记住,制表命令也受到了影响. 如果这些元素是交互式的,则标签序列看起来是这样的:

它可以是相当的罐装,特别是当泥瓦网格高得无法融入景点时.

这有一个更重要的缩写: 如果我们在网格上动态地添加更多的项目(如无限卷轴),它们不会像我们所期望的那样被添加到尾部. 取而代之的是,元素被添加到最后一栏中,一切都被重新分配.

以下是我们期望它处理新项目的方式(以蓝色+边框表示的新项目):

![Demonstration of new items added to the bottom in a 3-column layout](../../images/07_typography_and_media_05_05_demonstration_of_new_items_added_to_the_bottom_in_a_3_column_layout.png)

...这里是它如何处理新项目:

![Demonstration of new items added to the right column in a 3-column layout](../../images/07_typography_and_media_05_06_demonstration_of_new_items_added_to_the_right_column_in_a_3_column_layout.png)

> 保留顺序
>
> 在博客上, [rather clever way](https://tobiasahlin.com/blog/masonry-with-css/) 用于 `order` 和 `:nth-of-type` 假类,以更近似 共济会布局 Flexbox.
>
> 这绝对是更重的认知升降机,但如果命令很重要,它可以是一个值得的方法!

## 未来

好消息是浏览器小贩们认识到网络开发者想要一个实施泥瓦布局的简单方法,他们正在着手这项工作. 很快,我们就能使用一种特殊的变体 CSS Grid 以便我们造出许多瓦砾,

```css
.container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: masonry;
}
```

这个新变体是自定义的,让我们可以轻松地控制元素的交付顺序!

坏消息是我写的 [no browsers support this variant](https://caniuse.com/mdn-css_properties_grid-template-columns_masonry)一旦它得到主流支持, 我会更新这个教训。

同时,如果你需要一个 安全石砖布局,我建议使用 JavaScript 图书馆。 最受欢迎的选项是合适的命名 [Masonry.js](https://masonry.desandro.com/) (这已经是 [wrapped for React](https://github.com/eiriklv/react-masonry-component) 可能还有其他框架)。
