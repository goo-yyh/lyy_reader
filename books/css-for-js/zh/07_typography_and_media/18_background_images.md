# 背景图像

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/17-background-images

作为 CSS 已经进化, `<img>` 标记已经变得更加灵活和强大,但有一件事它不能做: 将图像铺平。 当我们有一个重复的模式, 我们需要使用一个 CSS 替换背景图像。

举个例子:

默认情况下,一个背景图像将按其原生大小显示,然后在元素之间平铺。

虽有患此. 正如我们讨论过的,大多数显示器都是"高DPI". 如果我们制作一个自然大小的图像,它会显得模糊和模糊,因为一个单一的软件像素正在被伸展到多个硬件像素之间.

为了保持事物的简洁,我们需要为不同的设备提供不同的图像,根据像素比放大. 关于背景图像 我们可以通过媒体查询 `min-resolution`:

那个 `min-resolution` 媒体查询有 [very good browser support](https://caniuse.com/css-media-resolution) 现在。 如果需要支持Safari的旧版本(具体早于Safari 16,于2022年发布),您还应当使用 `-webkit-min-device-pixel-ratio`.

通知:我们还需要具体说明 `background-size` 以像素表示;否则,我们的高DPI图像将按其原生大小渲染,产生大得多的图像,而没有任何进一步的清晰度. 那个 `background-size` 应匹配标准 1x 图像的宽度。

## 适应和定位

那个 `background-size` 属性还接受某些关键字值,就像 `object-fit`例如,我们可以选择让背景图像覆盖元素:

```html
<style>
  body {
    background-image:
      url('https://courses.joshwcomeau.com/cfj-mats/geometric-pattern.png');
    background-size: cover;
  }
</style>

<main>
  <h1>Hello World</h1>
</main>
```

事实上, `object-fit` 属性来自 `background-size`。当作者意识到开发者正在使用背景图像而不是 `<img>` 专用标记 `background-size` 属性。

还有 `background-position`,这就像 `object-position`.

## 背景重复

默认情况下,背景图像会被平铺,从上到下. 在大多数情况下,这是好的,但这确实意味着图案会在底部和右边截断.

那个 `background-repeat` 属性允许我们调整此算法。 还有两种选择可以使用:

```html
<style>
  .demo {
    margin-bottom: 32px;
    margin-top: 16px;
    height: 175px;
    background-size: 75px 75px;
    background-repeat: repeat;
    background-color: hsl(220deg 100% 50%);
    background-image: url('https://courses.joshwcomeau.com/cfj-mats/yellow-circle.svg')
  }

  .space {
    background-repeat: space;
  }

  .round {
    background-repeat: round;
  }
</style>

<h2>Background-repeat: repeat</h2> (default)
<div class="demo"></div>

<h2>Background-repeat: round</h2>
<div class="demo round"></div>

<h2>Background-repeat: space</h2>
<div class="demo space"></div>
```

`round` 将图像向上或向下缩放,以避免图像在底部或右边截断。 它保持了宽度比.

`space` 不会改变图像的大小。 相反,它会在图像之间留下空白.

## 遗传背景

除了接受 URL 到图像文件外, `background-image` 属性还接受梯度。

我们将在未来的模块中探索更多梯度, 但我想分享这个精致的资源:纯粹的-CSS 背景图案,使用极光梯度生成。

- “数学模式” CSS 背景图

![A screenshot of 8 geometric patterns](../../images/07_typography_and_media_18_01_a_screenshot_of_8_geometric_patterns.png)
