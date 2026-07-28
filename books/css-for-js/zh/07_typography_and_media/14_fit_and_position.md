# 适合和位置

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/14-img-fit

重要的是要了解 `<img>` 标签本质上 *weird*.

`img` 称为“替换元素”。 不同于其他 DOM 节点,浏览器将替换 `<img>` 标记一个外国实体:图像本身。 图像不像其他的 DOM 节点,它们并不总是遵循规则.

例如,图像是内含元素,而内含元素"随流而去";我们一般不能给出内含元素 a `height`因为那样会弄乱布局 然而,可以给图像一个高度。

图像带有自己的内在大小,基于图像文件的维度. 在这个例子中,我们的形象自然大小为400×300:

图像也有 *intrinsic aspect ratio*这意味着,如果我们只提供一个维度, `width` 或 `height`,其他维度按需要上下缩放,以保持宽比:

虽然我们还没定好 `height`,缩放到150px,以保持同样的比例。

如果我们都提供宽度怎么办? *and* 高吗? 如果它不匹配图像的自然宽比呢?

默认情况下,图像会扭曲,像袜子一样拉过一英尺:

```html
<style>
  img {
    width: 200px;
    height: 250px;
  }
</style>

<img
  alt="Blank image showing its own measurements, 400 by 300"
  src="https://courses.joshwcomeau.com/cfj-mats/size-400-300.png"
/>
```

这似乎是一个奇怪的决定 对于浏览器, 但没有一个真正的"正确的"答案。 当我们改变图像比例时,无法准确显示图像. 有东西要给。

尽管如此,这种默认行为 几乎从来不是我们希望它做的。 在多数情况下,更好的替代办法是剪切图像,剪切出任何不符合指定矩形的多余部分。

多年来,只有背景图像才有可能做到这一点。 幸运的是,现代 CSS 包括可以帮我们办案的工具 先来看看 `object-fit`:

> 视频跳过 。

这是视频的部件:

![Blank image showing its own measurements, 400 by 300](../../images/07_typography_and_media_14_01_blank_image_showing_its_own_measurements_400_by_300.png)

对象适应

填充( 默认)

包含

覆盖

无

显示图像“ 幽灵 ”

对

没有

> “目标”?
>
> 那个 `object-fit` 属性在图像上工作,但不限于图像:它也可以用于 `<video>` 标签!
>
> 一般来说,它与视频的关联性较低,但在与"video GIFs"(短视频外观/动作类似动画GIFs,但以小于尺寸的一小部分进来)合作时可以有所帮助.

### 对象位置

使用时 `object-fit` 数值如 `cover`,浏览器将裁剪我们的图像,这样我们就能看到图像的中心,并剪切掉边缘。 但在某些情况下,我们想使用不同的锚点.

`object-position` 让我们具体说明如何在可用空间内翻译或裁剪图像。 这和 `background-position`如果你熟悉那块地

以最纯洁的形式 `object-position` 使用两个数字:一个是水平偏移,一个是垂直偏移。 和这里的横向位置一起玩, 和不同的位置 `object-fit` 价值,以了解它是如何工作的:

![Blank image showing its own measurements, 400 by 300](../../images/07_typography_and_media_14_02_blank_image_showing_its_own_measurements_400_by_300.png)

对象适应

填满

包含

覆盖

无

对象位置

我们还可以使用关键词:

```css
.thing {
  /* Anchor to the top-left corner */
  /* Same as "0% 0%" */
  object-position: left top;
}
```

> 浏览器支持
>
> 那个 `object-fit` 和 `object-position` 除Internet Explorer外,每个浏览器都支持属性, [according to caniuse](https://caniuse.com/object-fit).
>
> 好消息是图像仍能为IE用户工作,

## 练习

### 荡荡

我的一个小设计技巧就是用 SVG 像这样的装饰效果:

![Decorative blue swoops](../../images/07_typography_and_media_14_03_decorative_blue_swoops.svg)

我一般希望这个图像在更大的显示器上越来越宽. 在较小的装置上,看起来有点 *too* 恶心,所以我宁愿收割它。

这就是我们追求的效果:

更新操场以达到这个结果 :

```html
<style>
  body {
    margin: 0;
    padding: 0;
  }

  img {
    width: 100%;
    /* TODO */
  }
</style>

<img
  alt=""
  src="https://courses.joshwcomeau.com/cfj-mats/swoops.svg"
/>
```

> 正确的解决办法
>
> 这个问题有很多有效的解决方法, 但对于这个练习,你应该尝试用我们在这个教训中学到的工具来解决它。 你不需要用媒体查询,或者 `overflow: hidden`.

**Solution:**

> 视频跳过 。

> 缩放和向量图像
>
> 你也许在想: 这样的图像伸展, 成长到任何可能的大小, 是不是不好? 难道它不会得到像素和模糊 大显示器?
>
> 这确实是对光栅图像的关注, 格式如 `jpg`, `gif`,以及 `png`但是,上面的swoops作为SVG存储. 一件很整洁的事 SVG 图像是,它们可以成长到任何大小而不失去质量. 正如我们在之前的课中看到的,SVGs包含了如何绘制图像的指令,而不是单个像素的原始颜色值.
