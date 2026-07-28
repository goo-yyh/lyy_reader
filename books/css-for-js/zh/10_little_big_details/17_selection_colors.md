# 选择颜色

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/04.02-selection-colors

这整个课程,我们一直使用 `color` 和 `background-color` 更改颜色 DOM 我们页面上的节点。

如果我们想改变那些 无法清晰识别的东西的风格 DOM不过呢?

在此课中,我们将学习如何调整颜色,用于文本选择,滚动条,以及本地形式控制.

## 选择颜色

默认情况下,当我们选择文本时,会应用蓝色背景* :

我们可以使用 `::selection` 伪元素 :

这是一个小细节,但它可以令人惊讶的迷人。

## 按元素调整选择样式

有时,你可能希望对页面上不同的元素使用不同的选择风格,而不是单一的"全球"选择风格.

例如,在这个课程平台上,我有着不同的选择风格,这取决于你是"在纸上"(白色背景)还是"在空间中"(黑色背景).

然而,建立这个机构却令人惊讶地十分棘手。

例如,尝试在段落中选择文本:

```html
<style>
  p::selection {
    color: black;
    background-color: yellow;
  }
</style>

<p>
  This paragraph has <em>some emphasized text</em>, in the middle.
</p>
```

在某些浏览器中,孩子 `<em>` 将继续使用 *default* 选择样式, 像这样 :

![screenshot showing a selected paragraph. Most of the text has a yellow background, but the three words in the middle use the default light-blue selection color](../../images/10_little_big_details_17_01_screenshot_showing_a_selected_paragraph_most_of_the_text_has_a_yellow_background.png)

[According to the spec](https://drafts.csswg.org/css-pseudo/#highlight-cascade), `::selection` 风格应该可以继承,但当我在2025年9月写下这个时,Firefox和Safari都继续违反这个规格. 幸运的是,Chrome已经解决这个问题,希望将来其他浏览器也会效仿!

在此期间,我们可以使用 CSS 围绕这一问题开展工作的变量:

```html
<style>
  ::selection {
    color: var(--selection-color);
    background-color:
      var(--selection-background);
  }
  
  html {
    /*
      Define global defaults for selection colors…
    */
    --selection-color:
      hsl(25deg 100% 20%);
    --selection-background:
      hsl(55deg 100% 60%);
  }
  
  figure {
    /*
      …But then override those values for specific parts of the page!
    */
    --selection-color: hsl(0deg 0% 0%);
    --selection-background:
      hsl(333deg 100% 50%);
  }
</style>

<p>
  Lorem Ipsum is simply <em>dummy text of the printing and typesetting industry</em>. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
</p>

<figure>
  <img
    alt="Handsome-looking dog"
    src="https://courses.joshwcomeau.com/cfj-mats/article-image-spot.jpg"
  />
  <figcaption>
    Try selecting this text! The styles are different
  </figcaption>
</figure>
```

基本上,页面上的每一个元素都是一样的 `::selection` 样式,但它们依赖 CSS 变量而不是硬编码值。 当我们改变一个值 CSS 变量,选择样式改变, *for that element and all of its descendants.*

> 无障碍问题
>
> 对于压倒性的默认选择样式,存在有效的访问关切.
>
> 改变默认的选择方式可能造成混乱,特别是在那些仍在发展技术知识的人以及那些有认知障碍的人中间。
>
> 个人而言,因为我制造的产品是针对软件开发商的,所以我自在地对默认的选配颜色进行了调整. 但是,你需要考虑 你自己的产品受众, 看看收益是否大于风险。
>
> 同样重要的是,要检查颜色和背景颜色是否足够高毗连,正如上文讨论的那样。 [Color Accessibility lesson](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/04.01-color-accessibility).

> 浏览器支持
>
> 这个财产是 [universally supported](https://caniuse.com/css-selection) 横跨桌面浏览器。 在移动中,它得到了Android的支持,但并非iOS的支持.
