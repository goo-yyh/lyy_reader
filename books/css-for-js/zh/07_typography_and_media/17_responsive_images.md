# 响应图像

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/16-responsive-images

正如我们从模块5学到的,现代屏幕有各种各样的配置和密度。 新的iPhone在硬件和软件像素之间有3比1的比例. 这些被称为"高DPI"的显示.

如果我们制作一个像 其本土大小的图像, 它会模糊在一个高DPI显示。 为了保持事物的简洁,我们需要根据屏幕的像素比提供不同的图像.

在从设计工具输出资产时,通常会导出图像的2或3个版本. 该比例一般包含在文件名中,像这样:

- 猫.jpg
  
  (300 × 300)
- 猫@ 2x.jpg
  
  (600 × 600)
- 猫@ 3x.jpg
  
  (900 × 900)

我们来谈谈我们如何适当使用这些资产。

> 图像组件
>
> 图像优化是一个 *huge* 主题,我们只是要 刮它的表面 在这个课程。
>
> 如果你使用一个元框架像 Gatsby 接下来是好消息: 这些工具有经过战斗测试的图像组件, 这些组件可以为你执行所有硬的东西:
>
> - 下一个/图像
> - 按图像
>
> 这些包提供了一吨整齐的外框特性:
>

>
> 1. 它们创建高分变量并自动应用(本课的主题)
> 2. 它们自动生成和使用.webp和.avif等下源图像格式,在不支持的浏览器上优雅地回落到jpg/png.
> 3. 他们执行懒惰的装填,有些甚至支持特殊效果,比如嵌入一种 SVG 图像加载时向页面中大纲
>
> 不幸的是,为了实现这些目标,这个框架需要融入你的构建系统,这就是为什么你不会发现这些特征被直接构建在 React 或五脏.
>
> 如果你有兴趣更多地了解图像优化, 我强烈推荐Addy Osmani的有见地的书, [Image Optimization](https://www.smashingmagazine.com/printed-books/image-optimization/).

## 字符串属性

最快的方法是使用 `srcset` HTML 属性 :

`srcset` 基本上是一个“多元”版本 `src`。浏览器将扫描列表并应用第一个匹配的列表。

我们有多余的 `src` 严格用于旧浏览器的属性 : `srcset` 欣赏 [universal browser support](https://caniuse.com/srcset) 在现代浏览器中,但 `src` 属性确保 IE 用户仍然能看到我们的图像。

为了帮助调试,浏览器的devtools将让您知道,如果您在 URL 上徘徊的话,目前正在为哪个源服务 *Elements* 窗格 :

![](../../images/07_typography_and_media_17_01_responsive_image_devtools.png)

> 骆驼 Case 进入 JSX
>
> React 全部预期 HTML 属性为骆驼Case。 这意味着这个属性应该写成 `srcSet`没有 `srcset`.
>
> 如果你忘了, 一个有用的控制台警告会告诉你。

## 图片元素

还有另一种方法解决同样的问题: `<picture>` 元素!

是这样的:

```html
<picture>
  <source
    srcset="
      https://courses.joshwcomeau.com/cfj-mats/responsive-diamond.png 1x,
      https://courses.joshwcomeau.com/cfj-mats/responsive-diamond@2x.png 2x,
      https://courses.joshwcomeau.com/cfj-mats/responsive-diamond@3x.png 3x
    "
  />
  <img
    alt=""
    src="https://courses.joshwcomeau.com/cfj-mats/responsive-diamond.png"
  />
</picture>
```

从结构上看,这和我们很相似 `srcset` 解决方案。 我们基本上已经搬走了 `srcset` 解决新的 `<source>` 元素,将整个事物包裹在一个 `<picture>`.

这种方法的好处是,我们可以具体说明: *multiple sources*。这允许我们提供不同的文件格式:

如果你不熟悉,AVIF是一个迷人的新图像格式. 它基于在视频压缩中吸取的教训,它创造了显著较小的图像;在这个例子中, `.avif` 我们3x图像的版本比 `.png`!

`<picture>` 允许我们以安全的方式使用现代图像格式,为其他浏览器提供倒置.

当浏览器遇到一个 `<picture>` 标记,它扫描到 `<source>` 儿童以及儿童内部的个人途径 `srcset`. **The order matters:** 当浏览器找到匹配时,它将从服务器下载图像,并显示给用户. 我们希望我们的最小文件(AVIF)能登上顶峰.

AVIF还没有把它写进所有现代浏览器, 截至2026年4月,自2024年1月起,AVIF在所有主要浏览器中都得到了支持,并且是 [sitting around 95% support](https://caniuse.com/avif)所以,实际上, *most* 人们会加载优化的 `.avif` 但对于更年长或更特殊浏览器的人来说,

以下是一些资源,如果您有兴趣更多地了解现代图像格式,或者在您的应用程序中使用这些格式:

- “AVIF已着陆”
  
  Jake Archibald的介绍性文章
- 斯库什语Name
  
  ,Google创建的网络应用,允许在现代图像格式之间进行比较和转换.

> 为什么这么古怪?
>
> 那个 `<picture>` 有人正确地批评这一因素过于复杂。 为什么它需要一个巢穴 `<img>` 标签? 不能只是它自己的事情吗?
>
> 事实上,令人困惑的结构有很好的理由:反向兼容.
>

>
> HTML 这是一种令人难以置信的宽恕语言。 如果它看到一个 它不承认的元素, 它对待它像一个 `<div>` 继续前进 如果我们用一个遗留浏览器来查看上面的代码,就会被解释为:
>
> ```html
> <div>
>   <div></div>
>   <div></div>
>   <img
>     alt=""
>     src="https://courses.joshwcomeau.com/cfj-mats/responsive-diamond.png"
>   />
> </div>
> ```
>
> 葬在我们现代 `<picture>` 元素为普通 ol' `<img>` 标记。 它可能不是最优化的格式或尺寸,但这比完全没有图像更好.
>
> 现在, `<picture>` 这是 [widely supported across all major browsers](https://caniuse.com/picture)但情况并非总是如此。

### 设计与目标设定

因为 `<picture>` 打破一个单一元素`img`变成多个要素( )`picture`, `source`, `img`),可能并不清楚如何样式.

首先,我们应该忽略 `<source>` 从造型角度进行标记。 它们本质上是元数据:它们不可见,不应该成为目标.

接下来,重要的是要明白 不管选择哪一个源, `<img>` 标记将永远被使用,它的作用就像任何其他图像标记。 源头是用来"扫荡"的 `src` 属性。 我们想在文本中添加额外的属性,如备选案文 `<img>` 标签,而不是 `<picture>` 或 `<source>`.

最后, `<picture>` 元素行为像 `<span>`环绕着 `<img>` 标记*。

这个 `<picture>` 包装器是有用的。 例如,我们可以在Flex容器内使用它,对我们有利:

## 决定使用哪个

毫无疑问: `<picture>` 元素可以做一些很酷的东西。 我们只抓了水面!

然而,这也会给我们的工作增加一些摩擦。 如果我们想要支持3种媒体类型和3个设备像素比,我们需要为每个图像生成9个图像! 如果没有自动完成的过程,这可能会非常乏味.

你得为你和你的团队找到合适的平衡

正如文章开头提到的,有些项目是用来为您解决这些问题的,比如: [next/image](https://nextjs.org/docs/api-reference/next/image) 和 [gatsby-image](https://www.gatsbyjs.com/plugins/gatsby-image/). 它们确实有一些自身的权衡,但它们可以减少很多相关的摩擦.
