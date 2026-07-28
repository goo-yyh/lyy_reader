# 字体加载 UX

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/09-font-display

当一个人第一次访问我们的网站时,他们需要下载我们使用的所有网页字体文件*.

这不会瞬间发生。 在大多数情况下,我们 HTML 当字体文件仍在互联网上拉链时, 将会准备就绪。

我们该怎么办?

有两个主要选择:

1. 等待网页字体下载后显示任何文本 。
2. 用"倒回"字体渲染文字,这个字体是当地安装在用户设备上的.

这两种选择都带来了问题。 有了选择1,我们就剥夺了用户关心的文本. 有了"选择2",这种经历可以相当的热闹,在字体之间翻转,引起布局的转变.

备选案文1通称为 **FOIT** ——闪光隐形文字. 备选案文2被称作: **FOUT** —— Flash Of Unstyled Text. (原始内容存档于2018-09-21).

只要用户访问我们的页面时需要下载网页字体,这个问题就会存在. 但幸运的是,我们可以用一些现代的 CSS.

> 我的机器还在工作
>
> 你可能会惊讶地知道这是一个问题。 在你的机器上浏览你的应用程序时,你可能从未体验过任何无风格/隐形文字的闪光!
>
> 有些事情需要记住:
>
> - 在本地主机上,字体可以立即下载,所以不会遇到这个问题.
> - 在制作中,你会只注意到这是你第一次访问页面,因为浏览器会为您的网站缓存.
> - 您可能已经将字体安装在您的机器上 。
> - 你的互联网连接可能比世界平均水平快得多。
>
> 要更现实地了解用户如何看待您的应用程序,您应该 [throttle your network speeds](https://developer.chrome.com/docs/devtools/network/#throttle) 和 [disable local fonts](https://developer.chrome.com/blog/new-in-devtools-86/#emulate-local-fonts).

## 字体播放属性

为了控制一个字体在可用之前如何渲染,我们可以利用 `font-display` 属性。

它包含在我们 `@font-face` 语句 :

```css
@font-face {
  font-family: 'Great Vibes';
  src: url('/fonts/great-vibes.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap; /* 👈👈👈 */
}
```

当我们添加 Google 字体片段时, 它包含一个查询参数, 设置此属性 :

![Code snippet showing the Google Fonts stylesheet link, with “display=swap” highlighted](../../images/07_typography_and_media_09_01_code_snippet_showing_the_google_fonts_stylesheet_link_with_display_swap_highlighted.png)

为了了解这个财产 我们需要谈谈 *font-display timeline*.

一个时刻 HTML 元素试图以我们的网页字体渲染文字,一个定时器开始。 和冰球比赛一样,有三个赛期:

- 区块期
  
  。在此期间,文字将被涂成无形的墨水,这样就看不到文字。 如果在这段时间内可以使用,它会尽快使字体变形.
- 互换期
  
  。在此期间,会提供一个倒置字体(字体堆栈中第一个可用的字体)。 如果这个时期的网页字体变得可用,则立即进行互换.
- 失败期
  
  。如果字体在块或互换期间没有加载,则停止尝试,并且无论网页字体发生什么情况,都会继续显示倒置字体。

每一期多长时间? 这取决于 `font-display` 属性。 其实, **`font-display` is a way to control the length of each window**.

让我们通过选择:

### 块

图例:

- 块
  
  期间
- 交换
  
  期间

0秒钟

`font-display: block` 将字体的可用性优先于其他所有字体。 其区块期相对较长,互换期无限.

规格没有为这些时期提供明确的时间期限,但确实提供了推荐的最长期限. 对于 `font-display: block`,区块周期不应超过3秒。

此值只应在字体绝对关键时使用 。 例如,如果你使用图标字体,我们确实希望在显示"文本"之前将字体加载,否则我们可能会看到随机字母而不是图标. 正如我们稍后在这个模块中学习的那样,虽然一般的图标字体应该避免.

### 交换

图例:

- 块
  
  期间
- 交换
  
  期间

0秒钟

与 `font-display: swap`,几乎没有或没有区块期*,而且交换期无限长。 目标是尽快获得文本渲染.

这是Google字体使用的值. 这是一个很好的选择, 但我认为有一个更好的 在大多数情况下。

### 倒计时

图例:

- 块
  
  期间
- 交换
  
  期间
- 失败
  
  期间

0秒钟

`font-display: fallback` 这是最复杂的价值, 我认为它达到了完美的平衡。

它的特点是非常短的区块期(约100ms),以及中等的互换期(约3ms).

**This is my preferred value.** 我所有的项目都用它 它把平稳的用户体验放在首位:

- 在快速连接时, 字体有可能在块状期间下载, 防止字体家族之间的不适闪光
- 在非常缓慢或断断续续的连接上,倒置字体被永远使用,防止在页面加载后在字体秒/分钟之间随机闪烁.

> Ransom 注释效果
>
> 对于 `font-display` 具有故障期的值(`fallback` 和 `optional`接下来讨论的是,家族中的某些字体不太可能被装入.
>
> 想象一下,我们用我们的网络字体使用三个不同的字体权重,用户的连接缓慢. 他们需要多久才能上膛:
>
> | 字体名称 | 装入时间 |
> | --- | --- |
> | `font-regular.woff2` | 2.1 秒( X) |
> | `font-medium.woff2` | 2.8秒 |
> | `font-bold.woff2` | 3.4秒钟 |
>
> *Regular* 和 *medium* 足够快的装货, 他们被交换,但 *bold* 耗时太长;到加载时,我们已处于故障期,因此还保留了倒置字体.
>
> 这意味着粗体文字(例如标题, `<strong>` 元素)将使用不同的字体家族,导致 CSS 规格令人信服地称为“随机音符”效应。
>
> 显然,发生这种情况的几率很低。 根据我的经验,网络字体往往同时出现。 但是,如果你想保证它不会发生, 你可以使用 `font-display: swap`,或者使用可变字体(在下一个课中讨论)。

### 可选

图例:

- 块
  
  期间
- 失败
  
  期间

0秒钟

终于 `font-display: optional` 当字体是一个微妙的改进, 但却不是很重要的时候, 它的特点是短块期(100ms或以下),完全没有互换期. 如果字体不立即加载,则完全不会使用.

一般来说,这一值意味着用户会看到首页的倒置字体,而后页的所有网页的网页字体. 第一个页面视图在背景中加载字体, 用于 *next* 页面视图。

意思是几乎每个人都会在第一次访问时看到倒背字体,但不会出现任何未风格文字的闪光,也不会出现由慢装字体引起的布局变化.

**So, which value should you use?** 最后,没有“正确的”答案。 我更喜欢 `font-display: fallback` 因为我认为这是正确的平衡 *my* 工程,但您可能有不同的优先级。

## 字体匹配

如果您使用一个带有互换周期的字体显示( 除 *optional*),有很好的机会,渲染的文字会从一个字体翻转到另一个字体. 如果字体的大小/形状大不相同,这会引起相当不愉快的布局转变:

浏览器最近开始采用名为"font descriptors"(又称f-mods)的新功能. 这些让我们调整我们倒置字体的特性, 以匹配网页字体, 换成一个低调的交换。

是这样的:

```css
@font-face {
  font-family: "Great Vibes";
  src: url('/fonts/great-vibes.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Fallback";
  size-adjust: 95%;
  ascent-override: 90%;
  descent-override: 20%;
  src: local("Arial");
}

body {
  font-family: "Great Vibes", "Fallback", sans-serif;
}
```

`size-adjust`, `ascent-override`,以及 `descent-override` 全部控制文本的垂直大小/位置。 `size-adjust` 类似 `font-size`, `ascent-override`/`descent-override` 类似 `line-height`.

我于2023年1月写到此时,Chrome/Firefox/Edge已经执行了第一类,并且出现了一些工具来利用:

- 倒置字体生成器
  
  帮助你找到合适的工具
  
  大小调整
  
  ,
  
  升迁管理
  
  ,以及
  
  世系覆盖
  
  数值。
- 方阵
  
  ,自动计算和应用的插件
  
  大小调整
  
  ,
  
  升迁管理
  
  ,以及
  
  世系覆盖
  
  .
- 下一个/ 字体
  
  应用相同的优化,用于使用 Next.js.

我用“Fallback字体生成器”工具手动调整东西, 我选择了Verdana作为我的倒置字体,因为它看起来与Wotfard最相似,我使用的网页字体.

结果是:

虽然不完美,但比以前好多了!

在浏览器支持方面, `size-adjust` 自2023年起,所有现代浏览器都可以使用。 `ascent-override`/`descent-override` 已经 [not yet been added to Safari](https://caniuse.com/wf-font-metric-overrides) 2026年3月, 即使属性对~20%的用户没有效果,其余的80%仍将受益于这种优化.

你可以在这里学到更多关于f -mods:

- 西蒙·赫恩的F-mods介绍
