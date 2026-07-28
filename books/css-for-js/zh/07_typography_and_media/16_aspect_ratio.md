# 外观比

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/16-aspect-ratio

正如我们早些时候看到的,图像有 *intrinsic* 纵横比。 我们通过同样的方式 可以看到这个行动 CSS 和具有不同内在比率的图像:

上面的3个图像各得到相同的高度(200px),但是它们最终会进入 *drastically* 不同宽度,因为它们的自然侧面比。

如果我们都希望他们有相同的侧率呢? 我们可以通过给他们同样的宽度和高度来完成这个任务 `object-fit` 避免拉伸:

这很方便,我们可以调整 `width` 和 `height` 以改变所有图像的有效宽比。

但是,如果我们 *don't know* 特定像素大小 ? 也许我们的图像使用百分率的宽度。 或者,图像会在Flex容器内生长并收缩.

我们怎样才能按照规定的宽度比例按比例放大我们的图像?

有了全新的地产,我们可以做到这一点, `aspect-ratio`:

```html
<style>
  img {
    width: 30%;
    aspect-ratio: 1 / 1;
    object-fit: cover;
  }
</style>

<section>
  <img
    alt="A wide-open outdoor concrete area. Architecture"
    src="https://courses.joshwcomeau.com/cfj-mats/architecture-hugo-sousa.jpg"
  />
  <img
    alt="A modular building against a blue sky. Architecture"
    src="https://courses.joshwcomeau.com/cfj-mats/architecture-joel-filipe.jpg"
  />
  <img
    alt="A unique building with inset curves. Architecture"
    src="https://courses.joshwcomeau.com/cfj-mats/architecture-julien-moreau.jpg"
  />
</section>
```

> 您的浏览器不支持此属性
>
> 如果你看到这个块, 这意味着你使用浏览器 不支持 `aspect-ratio` 属性。
>
> 更进一步,我们讨论不支持浏览器的回落,但我还没有执行这些回落为本页面的交互式游乐场,以尽可能地使代码简单. 为了从这个课中脱身 **highly recommend** 临时切换到支持的浏览器。 Chrome, Firefox, 和Edge都支持这个财产.
>
> 对不起,不方便!

那个 `aspect-ratio` 属性需要两个斜线分隔的数字,例如 `4 / 3` 或 `7 / 11`。这是宽度与高度的比例;宽度比为 `2 / 1` 表示画面的宽度会是高的两倍.

**This new feature is huge.** 它允许我们根据其动态宽度, 自动计算一个元素的高度, 无论是百分比还是弹性长宽比。

这里还有一个例子,使用 Flexbox。尝试更改 `aspect-ratio` 看看它有多可爱!

```html
<style>
  section {
    display: flex;
    gap: 8px;
  }
  .image-wrapper {
    flex: 1;
  }
  img {
    display: block;
    width: 100%;
    aspect-ratio: 3 / 2;
    object-fit: cover;
  }
</style>

<section>
  <div class="image-wrapper">
    <img
      alt="A wide-open outdoor concrete area. Architecture"
      src="https://courses.joshwcomeau.com/cfj-mats/architecture-hugo-sousa.jpg"
    />
  </div>
  <div class="image-wrapper">
  <img
    alt="A modular building against a blue sky. Architecture"
    src="https://courses.joshwcomeau.com/cfj-mats/architecture-joel-filipe.jpg"
  />
  </div>
  <div class="image-wrapper">
  <img
    alt="A unique building with inset curves. Architecture"
    src="https://courses.joshwcomeau.com/cfj-mats/architecture-julien-moreau.jpg"
  />
  </div>
</section>
```

那个 `aspect-ratio` 属性也并非是图像的特异性; *any element*,包括臭名昭著的... `<video>` 标记或iframes。

## 补丁倒计时

那个 `aspect-ratio` 已经 [very solid browser support](https://caniuse.com/mdn-css_properties_aspect-ratio) 现在,但它永远不会 在互联网探索。 如果我们想支持 *all* 浏览器,我们可以依靠一个旧的黑客 `padding-bottom`.

代码是这样的:

```html
<style>
  .image-wrapper {
    flex: 1;
  }
  .padding-hack {
    height: 0px;
    padding-bottom: 100%;
    position: relative;
  }
  img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
</style>

<section>
  <div class="image-wrapper">
    <div class="padding-hack">
      <img
        alt="A wide-open outdoor concrete area. Architecture"
        src="https://courses.joshwcomeau.com/cfj-mats/architecture-hugo-sousa.jpg"
      />
    </div>
  </div>
  <div class="image-wrapper">
    <div class="padding-hack">
      <img
        alt="A modular building against a blue sky. Architecture"
        src="https://courses.joshwcomeau.com/cfj-mats/architecture-joel-filipe.jpg"
      />
    </div>
  </div>
  <div class="image-wrapper">
    <div class="padding-hack">
      <img
        alt="A unique building with inset curves. Architecture"
        src="https://courses.joshwcomeau.com/cfj-mats/architecture-julien-moreau.jpg"
      />
    </div>
  </div>
</section>
```

这到底是怎么回事?

如果我们在开发工具中检查它,我们得到一点提示:

![Screenshot of the results pane, showing the image with a green box overlay](../../images/07_typography_and_media_16_01_screenshot_of_the_results_pane_showing_the_image_with_a_green_box_overlay.png)

![Screenshot of the developer tools' box visualization](../../images/07_typography_and_media_16_02_screenshot_of_the_developer_tools_box_visualization.png)

那个 `.padding-hack` 元素的高度为 `0px`,因此其内容框为0px的228px. 但由此产生的图像是正方形的,因为它有228px的底贴,与宽度完全相同.

正如我们所见 [in Module 1](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/05-padding#units), **percentages in padding always refer to width.** 当我们准备好 `padding-bottom: 50%`例如,我们说元素的底板应该有其宽度的一半. 而不是它的高度。

因此,通过0px高度与百分率结合 `padding-bottom`,我们可以重现任何侧径比 :

```css
.padding-hack {
  /* Equivalent to `aspect-ratio: 2 / 1` */
  height: 0px;
  padding-bottom: 50%;
}

.padding-hack-other {
  /* Equivalent to `aspect-ratio: 5 / 7` */
  height: 0px;
  padding-bottom: calc(7 / 5 * 100%);
}
```

此选项的问题在于元素的内容框会是0px高. 我们需要这个元素来持有一个图像,但它不能用0px的可用空间来完成!

我们能解决的 *absolute positioning*编辑 `.padding-hack` 元素成为包含的块 `position: relative`。我们的图像使用绝对定位 取出它 并填充包含块。

这种退缩的方法是一种痛苦. 它黑客化 污染我们的标记。 还有别的办法吗?

## 逐步加强

在大多数情况下, `aspect-ratio` 属性用于添加一些视觉光泽,用于演示。 功能通常不需要它.

鉴于此 *most* 浏览器支持它,可以合理地问:我们是否可以开始使用它,并且为那些使用不支持的浏览器的人提供一种不同但仍然是好的替代体验?

我想是这样。 这里有一个方法:

```html
<style>
  img {
    width: 100%;
    height: 200px;
    object-fit: cover;
  }

  @supports (aspect-ratio: 1 / 1) {
    img {
      height: revert;
      aspect-ratio: 1 / 1;
    }
  }
</style>

<section>
  <div class="image-wrapper">
    <img
      alt="A wide-open outdoor concrete area. Architecture"
      src="https://courses.joshwcomeau.com/cfj-mats/architecture-hugo-sousa.jpg"
    />
  </div>
  <div class="image-wrapper">
    <img
      alt="A modular building against a blue sky. Architecture"
      src="https://courses.joshwcomeau.com/cfj-mats/architecture-joel-filipe.jpg"
    />
  </div>
  <div class="image-wrapper">
    <img
      alt="A unique building with inset curves. Architecture"
      src="https://courses.joshwcomeau.com/cfj-mats/architecture-julien-moreau.jpg"
    />
  </div>
</section>
```

在支持的浏览器上, 我们的图像将全部缩放为平方 :

在不支持的浏览器上,将使用固定的200px高度:

为了完成这个任务,我们利用 [feature queries](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/19-feature-queries),在上一个模块中讨论。
