# 练习

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/06-exercises

## 气泡边框

在创建一些有趣的装饰细节时，绝对定位非常有用！我们来创建一个“气泡边框”：

![A pink box with 3 pink circles hung in the top-left corner](../../images/03_rendering_logic_ii_06_01_a_pink_box_with_3_pink_circles_hung_in_the_top_left_corner.svg)

```html
<style>
  .box {
    height: 150px;
    margin: 64px;
    border: 4px solid palevioletred;
  }
</style>

<div class="box">
  <div class="big circle"></div>
  <div class="medium circle"></div>
  <div class="small circle"></div>
</div>
```

**解决方案：**

> 视频已跳过。

这个方案中使用的 `inherit` 值，会在[“Built-in Declarations and Inheritance”一课](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/01-built-ins-and-inheritance#forcing-inheritance)中更详细地介绍。

> 十字测量工具？
>
> 我在这个视频里用来测量的矩形工具，是 macOS 内置的默认截图工具。对于不使用 macOS 的同学，可以看看 [PowerToys](https://docs.microsoft.com/en-us/windows/powertoys/screen-ruler) / [Greenshot](https://getgreenshot.org/)（Windows）或 [screenruler](https://gnomecoder.wordpress.com/screenruler/) / [KRuler](https://invent.kde.org/graphics/kruler)（Linux）。
>
> 我创建过一个 Treasure Trove 条目，介绍[在屏幕上测量尺寸和距离](https://courses.joshwcomeau.com/css-for-js/treasure-trove/008-pixel-measurement)，里面有很多实用技巧和推荐。

## “New and Improved!” 标旗

假设我们正在为一家非常高级的手表公司构建一个电商应用。

我们拿到了下面这张 mockup：

![Mockup of a watch](../../images/03_rendering_logic_ii_06_02_mockup_of_a_watch.png)

下面你会看到，*大多数*视觉样式都已经应用好了，但需要由你来添加那个 “New and Improved!” 标旗。

**验收标准：**

- 黄色标旗应该使用绝对定位，浮在图片上方。卡片顶部和标旗之间应有 8px 间距。它应在水平方向向外伸出 8px。
- 标旗的圆角应该是：左侧边缘为 4px，右侧边缘为 1rem。
  
  *

```html
<article>
  <div class="product-photo">
    <img
      alt="Product photo of a minimal watch"
      src="https://courses.joshwcomeau.com/cfj-mats/watch-rachit-tank.jpg"
    />
  </div>
  <div class="flag">
    New and Improved!
  </div>
  <h2>
    Novus Watch
    <span class="subtitle"
      >Series IV</span
    >
  </h2>
  <p>
    The pinnacle of fashion and tech.
    This wearable piece is an homage to
    gilded palaces and minimal regalia,
    combining nouveau-deco and brutalism
    influences in a compact, Swiss-made
    watch.
  </p>
</article>
```

**解决方案：**

> 视频已跳过。

**更正：** 在视频中，我说即使字体大小改变，右侧圆角也会保持圆润。当用户修改默认字体大小时这是正确的，但当我们修改 `.flag` 类的字体大小时，*并不*正确。为了跟随 `font-size` 属性缩放，我们需要使用 *em* 单位，而不是 *rem*。我已经更新了下面的解决方案代码。

在课程很后面的部分，我们会学习 [border-radius 算法如何工作](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/02-radius)。

> 解决方案代码
>

>
> ```css
> article {
>   position: relative;
>   max-width: 320px;
>   margin: 0 auto;
>   padding: 16px;
>   border-radius: 8px;
>   background: white;
>   box-shadow: 0px 2px 8px
>     hsl(238deg 28% 50% / 0.5);
> }
>
> .flag {
>   position: absolute;
>   top: 8px;
>   left: -8px;
>   padding-left: 8px;
>   padding-right: 16px;
>   background: hsl(50deg 95% 85%);
>   font-size: 0.875rem;
>   font-weight: 500;
>   line-height: 2rem;
>   box-shadow: 0px 1px 2px
>     hsl(50deg 45% 45% / 0.2);
>   border-radius: 4px 1em 1em 4px;
> }
> ```

