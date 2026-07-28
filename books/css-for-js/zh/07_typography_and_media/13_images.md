# 图像

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/13-images

就像很多东西 CSS /网络,图像是欺骗性的复杂.

它(相对)容易从图像开始. 扔个url进去 `<img>` 标记,它显示! 然而,在地表之下却有这么多的复杂性。

与图像一起工作 CSS 过去几年来发生了很大变化。 我们得到了一些新的工具来让它更容易,还有一些其他新的工具来使它更复杂,但对我们的用户来说更好.

在接下来的几个课中,我们将挖掘图像渲染和布局的复杂之处. 在我们超越我们之前, 让我们来谈谈基本问题。

## 关于 img 标记

那个 `img` HTML 标记有两个需要的属性:

- 曲线
- 备选案文

`alt` 是允许您指定“备选文本”的属性。 意为作为图像包含的内容的描述.

你可能已经听说备选案文很重要了 它为无法看到图像的人们提供了关键的背景,无论是因为视觉障碍还是网络连接错误.

并非所有图像都需要替代文本 。 如果图像纯粹是装饰性的,没有语义价值,可以指定 `alt=""` 表示屏幕阅读器可以忽略它。

我们怎么知道一个形象是否有价值? 我试着想象如果图像无法加载,用户体验会是什么样子. 如果我不知道图像中描绘了什么,它会不会使产品更难使用? 如果是的话,它肯定需要备选案文。

在某些情况下,一个图像对用户体验并不关键,但仍然提供价值. 例如,维基百科的文章包括相关照片. 虽然没有这些照片的文章仍然有意义,但它们提供了宝贵的背景,应该用备选案文来描述。

如果你不确定一个图像是否符合装饰性条件,最好在安全方面出错,并添加备选案文. 使用屏幕阅读器的民众可以轻易跳过过去的画面,所以不用担心"污染"他们的经验!

Eric Bailey在博客文章中写道,[Your Image Is Probably Not Decorative](https://www.smashingmagazine.com/2021/06/img-alt-attribute-alternate-description-decorative/)”.

### 写入有效的备选案文

关于如何写出有效的替代文本,有许多困惑.

备选案文的目标应当是传达: *semantic meaning* 向用户显示图像。

举个例子 假设我们建造一个分析仪表板 叫做 *Octo Analytics*我在网上找到一个模型[source](https://dribbble.com/shots/15298655-Vanti)):

![Screenshot of a web application dashboard with a company logo in the top left](../../images/07_typography_and_media_13_01_screenshot_of_a_web_application_dashboard_with_a_company_logo_in_the_top_left.png)

与许多网站一样,公司标志位于左上角. 让我们假设它链接到产品的主页.

绿角的标志应该写什么?

许多开发者将描述他们所看到的图像,类似“绿色章鱼插图”。 这个 *seems* 但对于真正的用户来说,这实际上没有多大帮助。 这是什么 *purpose* 这个绿色章鱼? 如果我点击它会怎样?

作为视觉用户,我们可以从视觉上下文推断出许多意义. 页面左上角的图像通常是一个标志,通常会链接回主页.

如果我们看不到页面的布局,我们没有这样的上下文*. 所以我们需要在备选案文中提供它。

我把它设定为:

```html
<img
  alt="Octo Analytics logo - Home"
  src="/logo.png"
/>
```

我们让用户知道这是个标志,并导致主页. 视觉使用者认为是理所当然的。

有趣的是,这意味着 完全相同的图像可能 *totally* 不同的备选案文,视具体情况而定。 备选文字取决于图像使用的上下文,而不仅仅是图像的内容.

**One more thing:** 备选案文应 *not* 包括额外的背景资料。 举个例子,这就是你 *shouldn't* ưμ㼯A

```html
<img
  src="/landscape.jpg"
  alt="Painting of a beautiful landscape. Artist: C. Essess"
/>
```

相反,归属应该从 `<figcaption>` 图像下方 :

```html
<figure>
  <img
    src="/landscape.jpg"
    alt="Painting of a beautiful landscape."
  />
  <figcaption>
    Artist: C. Essess
  </figcaption>
</figure>
```

以下是我找到的最好资源,

- 如何设计大选择文本
  
  由Deque编辑
- 备选案文
  
  根据 WebAIM

> 矛盾指导
>
> 从Deque和WebAIM链接的上述两个指南在各地略有矛盾.
>
> 例如,Deque推荐公司标志图像应该有"logo"字样,以及一些关于链接去向的附加上下文(如"Octo Analytics logo - Home"). WebAIM表示公司名称本身就足够了("Octo Analytics").
>
> 其中哪一种选择更好? 这很主观 一方面,WebAIM的建议是更多的terse,将用户从不必要的长描述中省去. 另一方面,Deque的选择更清晰,额外的信息点会帮助一些人 / 在某些情况下.
>
> 我个人的观点是: 你选哪一个并不重要。 不管怎样,你做的都比互联网上95%的网站要好.
>
> 重要的是,你写备选案文时要牢记正确的目标。 你不只是描述那些看不见的人的影像。 你试图提供所需的上下文,以便人们能够浏览和使用你的网站/网络应用程序.

## img 对背景图像

除此以外, `<img>` 标记,网络上使用图像的另一种常见方式:作为背景图像,通过 `background-image` CSS 声明。

那个 `background-image` 财产是用来做背景的! 例如,旧的"Space Jam"网站有一个闪烁的恒星背景纹理:

![Screenshot of an old website, showing a number of icons and a starry background](../../images/07_typography_and_media_13_02_screenshot_of_an_old_website_showing_a_number_of_icons_and_a_starry_background.jpg)

我一定会用 `background-image` 在这种情况下,因为它的功能是墙纸, 某件东西被挂在内容后面, 纯粹的美学目的。

使用一个 `img` 用于模拟图像的标记,因为背景图像不能被赋予替代文本。

开发者经常犯的错误是使用 `background-image` 由于需要利用相关的 CSS 属性 `background-size` 和 `background-position`.

谢天谢地,现代的 CSS 有我们的后背。 在接下来的课中,我们将学习如何控制图像渲染.
