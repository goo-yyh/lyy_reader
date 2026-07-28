# 阴影

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/03-shadows

在现实世界,阴影是 *everywhere*它们使我们的环境具有照明感和深度。

我们希望我们的网络应用能感受到有形的和真实的,而阴影是谜题中的一个重要部分!*

喜欢这么多在 CSS影子兔子洞的深度令人惊讶 在这个课中,我们要学会如何有效地使用阴影, 并拿起一些整洁的技巧沿途!

## 贸易工具

有三种主要的应用 阴影在 CSS: `box-shadow`, `text-shadow`,以及 `filter: drop-shadow`.

### 框阴影

`box-shadow` 是将阴影应用到 CSS.

以盒型为主. 申请时 `box-shadow` 对于一个元素,该元素的盒子会给它投下一个模拟的阴影.

这里有一个快速的演示:

`box-shadow` 通常有四个论点:

1. 水平偏移
2. 页:1
3. 模糊半径
4. 颜色

模糊半径是模糊效应的强度.

颜色可以是任何有效的颜色值,但我强烈建议使用 `hsl`/`hsla`。使用像 `black` 生成一个 *very* 攻击性的影子。 我们想要更加微妙。

### 过滤器: 投影

正如我们所看到的, `filter` 属性允许我们访问 SVG 滤波器 CSS 语言。 `drop-shadow` 是那种过滤器!

一开始脸红,看起来有点像 `box-shadow`:

```html
<style>
  .card {
    filter: drop-shadow(
      2px 4px 8px hsl(0deg 0% 0% / 0.25)
    );
  }
</style>

<article class="card">
  <h2>Hello World</h2>
</article>
```

API看起来相当相似:它也接受4个值,类型相同,顺序相同. 但是它们并不完全一样

在车盖下 `drop-shadow` 过滤函数使用 *Gaussian blurring*。这是计算模糊性的一种不同的数学方法,它所产生的结果略有不同。 第三个论点是“标准偏差”,而不是简单的模糊半径:

## 顿!

阴影

过滤器

框阴影

无

请注意: `filter` 产生一个更柔软,更混合的阴影.

两种影子技术都有各自的取舍,两者都能够做对方不能做的事情. 我们在此课中探索.

### 文本阴影

`text-shadow` 是一个仅适用于选定元素内打字的阴影。

```html
<style>
  p {
    text-shadow:
      2px 4px 8px hsl(0deg 0% 0% / 0.25);
  }
</style>

<p>
  This text has a subtle shadow!
</p>
```

最常见的使用案例之一 `text-shadow` 是要增加浅色文本和浅色背景之间的对比。 我们稍后会看到这方面的例子。 接下来的几课,我们主要侧重于 `box-shadow` 和 `filter: drop-shadow`.
