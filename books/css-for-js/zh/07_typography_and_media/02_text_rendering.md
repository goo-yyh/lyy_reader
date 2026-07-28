# 文本渲染

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/02-text-rendering

这里有一个问题: 如果你拿走了 *exact same* HTML 和 CSS 并在两个不同的浏览器中查看它, 它会看起来是一样的吗?

我对此很好奇, 于是我开始捕捉一些截图, 控制诸如视点大小之类的变量。 结果是:

### 萨法里,马科斯

![A screenshot of a Wikipedia article, taken on a macOS computer running Safari](../../images/07_typography_and_media_02_01_a_screenshot_of_a_wikipedia_article_taken_on_a_macos_computer_running_safari.png)

### 色调, macOS

![A screenshot of a Wikipedia article, taken on a macOS computer running Chrome](../../images/07_typography_and_media_02_02_a_screenshot_of_a_wikipedia_article_taken_on_a_macos_computer_running_chrome.png)

切换

扩展

总的来说,我会说,事情是相当相似的, 但绝对不是完全相同的像素。

对我来说最突出的一点是,每个字符的确切位置在浏览器之间有所不同. 以下是缩放版本:

### 色调, macOS

![A zoomed-in screenshot, showing a chunk of text in Chrome](../../images/07_typography_and_media_02_03_a_zoomed_in_screenshot_showing_a_chunk_of_text_in_chrome.png)

### 萨法里,马科斯

![A zoomed-in screenshot, showing a chunk of text in Safari](../../images/07_typography_and_media_02_04_a_zoomed_in_screenshot_showing_a_chunk_of_text_in_safari.png)

切换

扩展

这两个截图之间最实质性的曲折是围绕逗号——Chrome将逗号贴在比萨法里更接近前一个词的地方. 但是如果你仔细看 你会注意到 *most of the letters* 浏览器之间的移动非常小。

## 克宁号

据我所知,浏览器之间信的位置略有不同的原因是浏览器执行不同的 **kerning algorithms**.

克宁指的是单个字符之间的间隔. 字符是左或右的,以便它们"feel"右. 这个过程是半艺术,半科学.

当然,浏览器不会为 `monospaced` 字体,因为这些字符需要整齐地排列成列。

使用 CSS时,我们可以选择 完全禁用 kerning `font-kerning: none`但是我们没有得到任何很好的控制 `letter-spacing`, 允许我们增加/减少单个字符间空间的属性, 起到一个" kkerning 倍数"的作用—— 它放大了浏览器决定的 kkerning 。

向特别嘉宾问好,韩克格林!

字体隐藏

常规

无

字母间距

> 定制的克宁?
>
> 在我的职业生涯中,我可以想到一些时候,当设计师要求我为特别重要的一面而修剪绳子时。
>
> 我们可以采取一些步骤:
>
> 1. 禁用内置克宁
>
>   字体隐藏: 无
>
>   .
> 2. 将每个字母包成一个跨度。
> 3. 使用更贴近/进一步移动字母
>
>   字母间距
>
>   ,选择每个跨度的自定义值。
>
> 如果你身边没有设计师指导这些调整,你应该谨慎行事. 需要很长时间才能为克宁发展出直觉,如果你不小心,你可能会把事情弄得更糟!
>
> 如果你有兴趣提高你的选手技能 [a super-neat kerning minigame](https://type.method.ac/) 帮助你练习。

## 文本缩写

除了浏览器所扮演的角色之外,浏览器的 *operating system* 还影响打字方式。 以下是同一浏览器中的同一网站,但跨越两个不同的操作系统:

### 视窗 10 色调

![A screenshot of a blog post, taken on a Windows 10 PC running Chrome](../../images/07_typography_and_media_02_05_a_screenshot_of_a_blog_post_taken_on_a_windows_10_pc_running_chrome.png)

### 色调, macOS

![A screenshot of a blog post, taken on a macOS computer running Chrome](../../images/07_typography_and_media_02_06_a_screenshot_of_a_blog_post_taken_on_a_macos_computer_running_chrome.png)

切换

扩展

这些截图是拍的 [from my blog](https://www.joshwcomeau.com/blog/the-post-developer-era/)尽管使用了完全相同的 CSS 和相同的网点( $[Wotfard](https://www.atipofoundry.com/fonts/wotfard)),该文本最终看起来相当不同!

要了解这是怎么回事,我们需要了解 **rasterization and anti-aliasing**.

在计算初期,字体基本上是图像的集合. 每个角色都由一张照片代表. 一个"font"是一个大型的图像存储库,每个字体大小每个字符一个. 这被称为"位图字体".

位图字体在今天仍然是一件事情,但它们是罕见的. 字体比较常见 *vector* 格式如 ttf, otf, svg, 和 woff/woff2. 在矢量字体中,我们为每个字符存储一套数学指令.

向量字体的主要好处是,可以缩放到任意大小,而不会使字母像素化和模糊.

但是,为了将一个向量字体变成屏幕上的字符,浏览器必须想出每个像素的颜色,这一过程被称为: *rasterization*.

维基百科有一个 [great article on font rasterization](https://en.wikipedia.org/wiki/Font_rasterization),它挖掘了可用于渲染文本的不同方法。

最简单的方法是填充矢量路径交叉到的任何像素. 在这个例子中,我们通过在相关像素中的颜色来绘制字母"A":

它让我想起了那些CAPTCHA, 你必须点击每个方块,包括一个停车标志或交通灯。

正如你可能想象的那样,这种光栅化方法会产生尖锐,像素的文字:

![A grainy close-up screenshot of the word 'sample'](../../images/07_typography_and_media_02_07_a_grainy_close_up_screenshot_of_the_word_sample.png)

为了让文本显得更加平滑,浏览器可以应用"反异形". 以下是几个例子,来自维基百科:

| ![](../../images/07_typography_and_media_02_08_wiki_no_hinting.png)基本反异名算法. | ![](../../images/07_typography_and_media_02_09_wiki_hinting.png)使用字体文件中的提示进行反异化 。 |
| --- | --- |

那么,为什么我们的文本看起来不同 机器? 我相信浏览器和操作系统在光栅化和反异化过程中都起到作用. 不同的算法产生不同的结果.

例如, Windows 不当使用 *colors* 在他们的反异形过程中,在左边加上一个橙色边缘,在右边加上一个蓝色边缘. 据我所知,没有其他操作系统这样做。 我不知道Windows为什么要这么做

![A closeup of Windows tex showing weird colorful anti-aliasing](../../images/07_typography_and_media_02_10_a_closeup_of_windows_tex_showing_weird_colorful_anti_aliasing.png)

我们能改变文本光线化吗? CSS有点... 但是很复杂

## 字体平滑

你可能听说过 `-webkit-font-smoothing` 属性。

这个属性允许我们切换浏览器所用的非名算法 。 但可悲的是,它只在macOS上工作,只在Chrome/Safari/Edge(不是Firefox)工作.

如果您碰巧在一个兼容的浏览器中查看这个, 您可以在此切换到这些渲染算法 :

向特别嘉宾问好,汉克・格林!

-webkit -font -smoothing (网球迷) -网球迷雾

子像素解析( 默认)

抗别名

无

以下是比较3个值的特写:

| 子像素解析( 默认) | 抗别名 | 无 |
| --- | --- | --- |
| ![](../../images/07_typography_and_media_02_11_fs_spa.png) | ![](../../images/07_typography_and_media_02_12_fs_aa.png) | ![](../../images/07_typography_and_media_02_13_fs_none.png) |

“Subpixel 抗异形”是一种花式技术,利用像素的R/G/B元素产生更精密的抗异形。 这幅来自维基百科的缩放照片显示了这一技术:

![](../../images/07_typography_and_media_02_14_subpixel_rendering_example.png)

基本上,我们可以增加 *perceived* 通过“ 借用” 邻居像素的单一颜色来解析。 这段额外的厚度可以用于抗异形算法.

### 骗人!

试着把头移近 / 离显示器更远 。 特写时,应能见三色带. 在更远处,文本应显示白色。

这是一个很好的演示 如何监测工作! 我们的眼睛可以通过结合三种主色调被蒙蔽成白色.

十年前这个地产被添加到苹果设备中时,它帮助产生了更简洁的文本.

但从那时起,情况发生了很大变化。

首先,我们的像素安排变得更加复杂。 如果你在显微镜下看现代设备的屏幕,你会发现一些相当有创意的像素安排.

例如,检查苹果观察和iPhone XS Max:

![](../../images/07_typography_and_media_02_15_pixel_closeup_apple_watch.jpg)

![](../../images/07_typography_and_media_02_16_pixel_closeup_iphone.jpg)

(资料来源: [Apple Watch](https://9to5mac.com/2015/07/07/apple-watch-display-pixels/) 和 [iPhone](https://www.displaymate.com/Diamond_45s.html))

还有一件大事也变了 大多数显示都是"高DPI". 正如我们在上一个模块中看到的,这意味着每个软件像素都被映射到多个硬件像素上.

现代iPhones有一个3x设备像素比,这意味着每个软件像素由9个硬件像素代表.

鉴于如何 *tiny* 现代像素是,我们从亚像素抗异名得到任何好处吗? 苹果不以为然.

自2018年发布macOS Mojave以来,苹果公司已经 *disabled subpixel antialiasing by default*。如果使用视网膜显示,子像素抗异化似乎比好更有害,生成更泥,更不易读的文本。

然而令人困惑的是,像Chrome和Safari这样的macOS浏览器并没有"继承"系统默认. 我们需要明确翻转它才能使用 `antialiased`:

```css
*, *:before, *:after {
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
}
```

> 妨碍无障碍?
>
> 你可能听说过,改变这个属性是一个访问风险, 因为反异名文本不太清晰。 广泛分享的2012年文章, [“Stop ‘Fixing’ Font Smoothing”](https://usabilitypost.com/2012/11/05/stop-fixing-font-smoothing/),使子像素反异化在本质上具有优越性,并产生了比 `antialiasing` 备选案文。
>
> 我相信这在2012年是真实的,但我想已经不是了.

### 其他浏览器

`-webkit-font-smoothing` 仅在macOS Chrome/Safari/Edge上工作. 除非你正在建立一个苹果粉丝俱乐部, 这几乎肯定会是少数用户。 其他人怎么办?

macOS Firefox 带有另一个属性, `-moz-osx-font-smoothing`但它只让我们在 `grayscale` 和 `auto`而且,在大多数情况下, `auto` 默认为 `grayscale`我尝试过这个地盘 没有发现任何区别

在Windows上,根本没有属性. Windows确实有一个叫做ClearType的子像素解析算法,但它没有在其中曝光 CSS.

在我的传闻经历中,我注意到macOS Firefox的外观是粗壮的子像素,而Windows浏览器的外观是较薄的抗异形.

自己找找看吧,好吗?

| macOS Chrome, 子像素 | macOS Chrome, 抗异名 | 视窗色调 | macOS 火狐 |
| --- | --- | --- | --- |
| ![](../../images/07_typography_and_media_02_17_fs_blog_chrome_spa.png) | ![](../../images/07_typography_and_media_02_18_fs_blog_chrome_antialiased.png) | ![](../../images/07_typography_and_media_02_19_fs_blog_windows.png) | ![](../../images/07_typography_and_media_02_20_fs_blog_firefox.png) |

诚然,我还没有测试过 广泛的Windows设备, 所以你的里程可能不同。

> “WebKit”是什么?
>
> WebKit是由Apple*开发的浏览器渲染引擎,在macOS上的Safari中使用,以及iOS上的所有移动浏览器(Safari,Chrome,Firefox等).
>
> Chrome和Opera的早期版本也使用了WebKit,跨越所有平台(Windows,macOS,Android). 2013年,Google宣布正在放弃WebKit创建自己的渲染引擎Blink.
>
> 如今,Chrome和Microsoft Edge也使用Brink作为其渲染引擎.
>
> 这意味着,大约每个主要浏览器都有其根基在WebKit代码库中. 这个历史有助于解释为什么 `-webkit` 前缀在许多非 Safari 浏览器中支持!
