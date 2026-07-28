# 网页字体

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/08-web-fonts

如果我们想要使用一个不会预先安装在用户设备上的字体,我们可以下载并使用自定义字体!

有很多方法可以做到这一点。 在这个课中,我们将看一看几个能有所帮助的流行服务,同时也从头看一看如何做到.

## 使用 Google 字体

[Google Fonts](https://fonts.google.com/) 是一个免费,开源的网络字体的在线存储器. 他们有上百种流行的选择。

它还有效地作为字体的CDN;它们从自己的服务器为我们服务字体.

Google字体通过提供这样的片段来工作:

```html
<link rel="preconnect" href="https://fonts.gstatic.com">
<link
  href="https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@1,400;1,600&display=swap"
  rel="stylesheet"
>
```

放下这个 `<head>` 你们的 HTML 文档。

片段将下载下载字体的样式表 。 我们可以进入我们的字体 CSS:

```css
.thing {
  font-family: 'Open Sans', sans-serif;
}
```

Web 字体应该用引号包裹(`'Open Sans'`没有 `Open Sans`). 如果您的网页字体是一个单词,这并非严格要求,但这是一个有用的惯例:它表示堆栈中哪些字体是网页字体对本地字体.

> 没有 HTML 档案?
>
> 如果你使用这样的框架 Next.js你可能会因为没有 `index.html` 在项目的任何地点。
>
> 有些框架自动生成此文件, 以便包含 JS 捆绑并进行其他优化.
>
> 这些框架一般包括内置的网络字体工作方法. 内 Next.js比如说,这里有 [next/font module](https://nextjs.org/docs/pages/building-your-application/optimizing/fonts).
>
> 你可能需要做一些研究 找出如何做这个 为你选择的框架。

Google Fonts的主要好处在于它既优美又容易. 放下一个 HTML 在你的应用程序中片段,你可以走了!

但也有一些缺点:

- Google 字体上没有很多惊人的字体
- 自动托管的网页字体可以发挥更好的效果

Gatsby 创作者 Kyle Matthews 发现自宿字体可以 [save 300ms on desktop, and 1s+ on mobile 3G](https://www.bricolage.io/typefaces-easiest-way-to-self-host-fonts/).

> 业绩权衡
>
> 我起初惊讶地得知谷歌字体有点迟钝. 为什么他们的服务器这么慢?
>
> 这其实不是关于服务器的速度,而是关于方法的不同.
>

>
> 让我们探索一下当我们使用 Google 的 HTTP 片段时会发生什么:
>
> 1. 浏览器获取和剖析我们
>
>   索引.html
>
>   文件
> 2. 浏览器看到
>
>   <link href="https://fonts.googleapis.com/css2">
>
>   标记,并点火请求获取 CSS 文件
> 3. 浏览器解析请求 CSS 文件,并发现需要从
>
>   https://fonts.gstatic.com
>
>   ,所以它点燃了对字体文件的请求。
>
> 那个 CSS 文件已经打开 `fonts.googleapis.com` 而字体文件本身已打开 `fonts.gstatic.com`因为这两个都是外部域,所以需要增加一些间接费用(我不是HTTPS专家,但我相信有某种握手?).
>
> 请求 CSS 文件被屏蔽;这意味着浏览器在等待此请求后才能开始渲染页面。
>
> 当我们使用一个自托管的网页字体时, 相比之下, 我们可以跳过其中的一个步骤: 我们可以嵌入 CSS 以右键获取字体 HTML 文件,跳过步骤2。 而且由于字体资产在同一服务器上,我们可以跳过第三方要求的间接费用.
>
> 在以往的时代,这可以被浏览器有全局缓存的事实所抵消;因为不同的站点从同一个CDN源出字体,所以你的用户可能已经有一个缓存版本的字体. 然而,由于隐私问题,浏览器有 [started using partitioned caches](https://wicki.io/posts/2020-11-goodbye-google-fonts/)。这意味着您的用户在第一次访问时总是需要下载您的网页字体,即使他们访问过使用同一CDN字体的其他网站。

> GDPR遵守情况
>
> 2022年,德国一家法院裁定 [Google Fonts doesn't comply with GDPR](https://www.theregister.com/2022/01/31/website_fine_google_fonts_gdpr/)欧盟隐私法。 网站主因违规被罚款100欧元.
>
> 要保持与GDPR完全一致,应当自行托管字体. 我们会探索如何做到这一点 [the “Font Optimization” lesson](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/10-font-optimization).

## 使用现代工具

Vercel,公司背后的 Next.js 框架,已经发布了一个有趣的自由资源,叫做 [Fontsource](https://fontsource.org/).

与Fontsource的构想是,它提供了一种易于安装和使用的方法 *self-hosted* 网页字体。 它是专门为现代建造的 JS 应用程序,允许您 NPM 安装您想要使用的字体。 他们支持所有Google字体,以及额外的开源自由对使用字体.

你可以多学点 [reading their documentation](https://fontsource.org/docs/getting-started/introduction).

Angular v11+对Google字体有内置支持,其配置用于直接内置字体. 你当然可以 [learn more in the Angular docs](https://angular.io/guide/workspace-config#fonts-optimization-options).

## 手动方式

如果您想要使用Google字体或字体源代码上没有的字体呢?

其余课程显示如何从零开始添加网页字体. 如果你对另一个选项满意的话, 请跳过其余课程( 尽管了解更多网页字体如何工作可能仍然很有趣!) 。

### 转换格式

我们电脑上运行的字体一般会进来 `.otf` 或 `.ttf` 文件格式。 这些文件格式从未打算在网络上使用,其文件往往相对庞大.

我们的第一个业务顺序是把我们的字体转换成网易格式. 您可以使用在线转换工具, 如 [Fontsquirrel's webfont generator](https://www.fontsquirrel.com/tools/webfont-generator).

### 字体面标签

我们如何告诉浏览器我们希望使用网页字体? 那个 `@font-face` 规则有我们覆盖:

```css
@font-face {
  font-family: 'Wotfard';
  src: url('/fonts/wotfard-regular.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
}

@font-face {
  font-family: 'Wotfard';
  src: url('/fonts/wotfard-medium.woff2') format('woff2');
  font-weight: 500;
  font-style: normal;
}

@font-face {
  font-family: 'Wotfard';
  src: url('/fonts/wotfard-bold.woff2') format('woff2');
  font-weight: 700;
  font-style: normal;
}

@font-face {
  font-family: 'Wotfard';
  src: url('/fonts/wotfard-regular-italic.woff2') format('woff2');
  font-weight: 400;
  font-style: italic;
}
```

我们需要多个语句,因为每个字体的重量和样式都有自己的文件. 在这种情况下,我正在装入3种不同的字体权重(常规,中等,粗体)和一个用于常规权重的斜体变体.

字体文件本身没有包含任何关于它是什么重量/样式的"元数据",所以我们需要将它们链接起来. 这就是所有的声明在 `@font-face` 语句正在做。 我们指定一组字符的来源( Q)`src`),然后与该集相关的元数据(`font-family`, `font-weight`, `font-style`).

> IE 支持
>
> 在以前,我们需要为每个字符集提供3或4个字体文件,因为不同的浏览器支持不同的格式.
>
> 这些天,事情变得好多了。 那个 `.woff2` 格式是一种现代的,高度优化的格式,在所有主要浏览器中都有效,但在Internet Explorer中并非如此.
>
> 我个人的看法是,网页字体是很好的。 我觉得对IE用户使用内置的倒置字体是完全不错的. 但是,如果你更希望IE用户能够访问网页字体,你需要指定一个 `.woff` 退缩
>

>
> 如果您使用网页字体生成器或下载了网页字体捆绑, 您应该已经拥有了此文件的便捷性 。 他们一般会将您的字体转换成几种通用格式.
>
> 在你身边 `@font-face` 语句,您可以包括多个来源:
>
> ```css
> @font-face {
>   font-family: 'Wotfard';
>   src:
>     url('/fonts/wotfard-regular-italic.woff2') format('woff2'),
>     url('/fonts/wotfard-regular-italic.woff') format('woff');
>   font-weight: 400;
>   font-style: normal;
> }
> ```
>
> 一定要按顺序排列,这样 `.woff2` 首先来;浏览器将下载第一个公认的格式,我们希望现代浏览器使用 `.woff2` (它倾向于产生较小的文档集).

我们的目标是尽快开始装入字体 所以我想把这些放进去 `@font-face` 语句正中 `index.html`:

```html
<html>
<head>
  <style>
    @font-face {
      font-family: 'Wotfard';
      src: url('/fonts/wotfard-regular.woff2') format('woff2');
      font-weight: 400;
      font-style: normal;
    }

    /* Other @font-face statements omitted for brevity */
  </style>
</head>
```

当那些 `@font-face` 语句由浏览器解析, 所声明的字体文件 `src` 将被获取和加载。 您可以使用您的字体 CSS 您使用任意字体的方式 :

```css
.something {
  font-family: 'Wotfard';
  font-weight: 400;
}
```

> 静态文件 React
>
> 一件很棘手的事 React 无法以与标准格式相同的方式访问像字体或图像这样的静态文件 HTML/CSS 项目。 它们一般需要放在一个特殊的地方 `/public` 目录,或者您需要以导入方式导入它们 。 JS 模块。
>
> 这取决于您使用的捆绑/元框架(例如: Vite, Next.js因此我建议在您工具的文档中寻找“静态文件”,

## 粗体和斜体

那个 `@font-face` 语句让我们将特定的字体重值(如700)与字符集连接起来。 当我们使用两个 `font-weight: bold` 或 `font-weight: 700`,浏览器将使用更重的字符而不是默认字符。

但如果我们没有提供粗体字体文件时尝试使用粗体文字会怎样?

浏览器可以创建"faux"粗体文字. 它通过扩大每个字体中每一行的厚度,将它伸展到各个方向来达到这个目的. 这往往会产生泥巴,模糊的字母.

例如,这里是一个字体的侧面 *true* 粗体,对浏览器的模仿:

### 真大胆

![Screenshot of the words “This sentence has some bold words”, with true bold lettering](../../images/07_typography_and_media_08_01_screenshot_of_the_words_this_sentence_has_some_bold_words_with_true_bold_lettering.png)

### 大胆

![Screenshot of the words “This sentence has some bold words”, with emulated bold lettering](../../images/07_typography_and_media_08_02_screenshot_of_the_words_this_sentence_has_some_bold_words_with_emulated_bold_lettering.png)

切换

扩展

当字体设计师创建字体的粗体变体时,他们对于如何改变字符,优化美学和可读性,非常有谋划性和战略性. 浏览器生成的faux-bolds更不精细;它们只是使线条更厚.

同样,对于斜体,浏览器只是向字母倾斜,而真正的斜体则使用替代字符:

### 真斜体

![Screenshot of the words “This sentence has some italic words”, with true italic lettering](../../images/07_typography_and_media_08_03_screenshot_of_the_words_this_sentence_has_some_italic_words_with_true_italic_lettering.png)

### 斜体

![Screenshot of the words “This sentence has some italic words”, with faux italic lettering](../../images/07_typography_and_media_08_04_screenshot_of_the_words_this_sentence_has_some_italic_words_with_faux_italic_lettering.png)

切换

扩展

公平地说,我正在使用一种高度上层化的字体([Playfair Display](https://fonts.google.com/specimen/Playfair+Display?category=Serif)在这些例子中。 差别比此更微妙. 但这种小细节能对用户看似抛光/专业网站/应用产生惊人的重大影响。

> 数字四舍五入
>
> 假设我们决定从我们的网页字体中加入两种字体样式:400重和800重.
>
> 使用"粗体"字体重量时会发生什么?.
>
> ```css
> .thing {
>   font-weight: bold;
> }
> ```
>
> 或者,如果你用一个数字 在你设置的数字之间?
>
> ```css
> .thing {
>   font-weight: 700;
> }
> ```
>

>
> 早些时候,精度非常重要:这两个语句都会导致浏览器使用faux-bold,加厚400重而不是使用800重.
>
> 不过在现代,浏览器有点聪明. 在我的测试中,所有主要浏览器都会使用800重的字体,用于两种语句. 它似乎"圆"到最接近可用的重量.
>
> 我听说 `bold` 关键词的作用与 `700` 价值 *if* 网络字体在重量上是没有的, 但我一直无法发现两者有任何差异, 跨越主要浏览器。 你当然可以 [run my test](https://courses.joshwcomeau.com/demos/font-weight-bold) 看看有没有不同的结果!
>
> 尽管浏览器处理这种情况更为优雅,但我仍然建议坚持现有的字体权重,以避免混淆. 我也建议使用数字(`700`)而不是关键词(`bold`),因为它更明确.
