# 模糊过滤器

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/01.02-blur-filter

最有用的一个 CSS 过滤器是 `blur`。它对选定的元素应用高斯模糊度。

举个例子 **Try hovering or focusing the link to unblur the image:**

模糊可能是一种非常昂贵的操作,即使有硬件加速. 在尝试这种事之前,一定要测试你对低端设备的效果!

> 模糊是化妆品
>
> 当我们把一个模糊的图像用在视觉上时, 我们把它弄得模糊不清, 但这只是一种纯粹的化妆效果。 如果有人在使用屏幕读取器,他们就能访问到元素,也不会知道内容是有意隐藏的.
>
> 如果模糊性能服务于功能目的,这可能会是一个问题. 例如,如果正在构建一个问答游戏,在用户提交回复之前,答案会非常模糊.
>
> 在这种情况下,你需要使用 `aria-hidden` 属性以隐藏屏幕阅读器的内容。 可以同时去除模糊的过滤器和隐藏的aria-hidden属性,以获得一致的,平行的经验.

那个 `blur` 滤波器会导致一个柔软,模糊的边缘. 如果你喜欢更锋利的边缘,你可以添加 `overflow: hidden` 改为母容器:

```html
<style>
  a {
    /* Crop the blurred edge */
    overflow: hidden;
    /*
      Move the border-radius up,
      to preserve the sharp corner
      as well
    */
    border-radius: 8px;
  }
</style>

<a href="/">
  <img
    alt="A colourful busy street in Tokyo, Japan"
    src="https://courses.joshwcomeau.com/cfj-mats/akihabara.jpg"
  />
</a>
```

## 模糊的光芒

有很多很酷的事情你可以做 用模糊的过滤器, 但我要分享 我个人最喜欢的。 一个设计秘密,如果你愿意。

> 视频跳过 。

以下是影片的最终结果:

```html
<style>
  .wrapper {
    position: relative;
  }
  .gradient {
    position: relative;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background-image: linear-gradient(
      deeppink,
      red,
      coral,
      gold,
      white
    );
  }
  .blurry {
    position: absolute;
    filter: blur(20px);
    transform: scale(1.3) translateX(10%) rotate(30deg);
  }
  .regular {
    filter: drop-shadow(0px 0px 25px hsl(0deg 0% 0% / 0.3));
  }
</style>

<div class="wrapper">
  <div class="gradient blurry"></div>
  <div class="gradient regular"></div>
</div>
```
