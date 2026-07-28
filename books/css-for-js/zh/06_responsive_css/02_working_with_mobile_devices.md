# 使用移动设备

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/02-mobile-landscape

1996年,电影 [*Space Jam*](https://en.wikipedia.org/wiki/Space_Jam) 已经释放。 为了帮助启动,

![Screenshot of an old website, showing a number of icons and a starry background](../../images/06_responsive_css_02_01_screenshot_of_an_old_website_showing_a_number_of_icons_and_a_starry_background.jpg)

[This website is still online](https://www.spacejam.com/1996/)25年没变 网易反向兼容性惊人!.

当时,有一个公平的假设, 大约每个人都在看 你的网站 在全屏窗口 在桌面显示器上,运行 分辨率640x480。

因为每个用户都使用大小相同的设备,所以可以使用硬码大小. 空间JAM网站使用 HTML 用于其布局的表格,其锁定大小为500px宽。

![Screenshot of the Space Jam website showing a highlighted HTML element](../../images/06_responsive_css_02_02_screenshot_of_the_space_jam_website_showing_a_highlighted_html_element.png)

在网络早期,这是标准的. 每个网站都有固定的规模。 设计者在 Photoshop 创建了 UI 并直接导出到 HTML就像打印传单一样 没有任何动态或反应, 因为没有必要。

当苹果公司发布iPhone时,显然需要改变的东西,因为网站会首次运行在小屏幕上以及大屏幕上. 为了围绕这一点开展工作,开发者开始创建"替代"移动网站. 如果你试图在iPhone上访问facebook.com,你会被重新定向到“m.facebook.com”,一个完全不同的 HTML 为手机设计的文件。

这种做法被称为: **adaptive design**。服务器将服务于不同的 HTML 文件取决于用户代理。

建设每个网站的两个版本是一个繁琐的过程,当苹果公司发布iPad时,在手机和桌面显示器之间的半程大小,显然需要一个新的范式.

**Responsive design** 意思是所有客户都会收到相同的 HTML 来自服务器的文件,但是 HTML 文件将具有灵活性,并将在不同设备上以不同方式显示。 使用 CSS,我们可以调整布局 工作在许多不同的形式因素。

适应性设计比反应性设计要有效得多,因为我们不得不从零开始创建多个版本的网站. 但它的复杂程度要低得多, 找出如何获得一个单身 HTML 在所有设备上看起来不错的文件不是一个小任务 !

在这个模块中,我们将学习如何构建我们 CSS {\fn黑体\fs22\bord1\shad0\3aHBE\4aH00\fscx67\fscy66\2cHFFFFFF\3cH808080}让这件事变得容易处理 但首先,我们需要了解一下现代移动设备。

## 移动Quirks

### 更多像素

现在,每个电话都有一个“高DPI”的显示器。 DPI代表"Dots Per Inch",它指的是像素密度. 苹果公司将这个品牌命名为"Retina显示",但Android手机也采用了同样的技术.

iPhone 15 的本地分辨率为 1179x2556 像素—— 对于上下文, 这比大多数大型桌面显示器还要多 !

如果我们从字面上接受这个决议,并试图使一个网站变成一个完全看不见的网站:

![The New York Times website on an iPhone, but impossibly small / hard to read](../../images/06_responsive_css_02_03_the_new_york_times_website_on_an_iphone_but_impossibly_small_hard_to_read.png)

移动设备具有“装置像素比”。 可在 JavaScript 声明如下:

```js
console.log(window.devicePixelRatio);
```

这个数字是设备上的物理LED像素和我们使用的“理论”像素之间的比例。 CSS.

在我iPhone上,这个号码是 `3`。这意味着10px长度实际上为30px长度。 每个软件像素实际上对应9个硬件像素:

![A 3x3 grid showing the relationship between software and hardware pixels](../../images/06_responsive_css_02_04_a_3x3_grid_showing_the_relationship_between_software_and_hardware_pixels.png)

(实际上, [pixels aren't tiny squares](http://alvyray.com/Memos/CG/Microsoft/6_pixel.pdf)但为了我们的目的 我们可以假装他们是。 )

将一个软件像素映射到多个硬件像素发生“罩下”。 内 CSS,我们只能访问软件像素:

```css
.box {
  /*
    This CSS will ACTUALLY draw a
    150×150 box on a modern iPhone.
  */
  width: 50px;
  height: 50px;
  background: pink;
}
```

这一点在渲染图像时尤为重要: 我们希望在高DPI屏幕上使用大图像,以确保它们看起来锋利清晰. 等会再谈

### 神奇的元标记

为了确保我们的页面在手机上正确渲染,我们必须在我们的网页上添加以下元标记: HTML:

```html
<meta
  name="viewport"
  content="width=device-width, initial-scale=1"
>
```

此标签随每个 HTML 骨架和锅炉板在那里。 它在生成一个应用软件时默认包含在创建-反应-应用等工具中.

但它到底在做什么?

这个标记是苹果公司发明的,用来禁用浏览器制作的一些"优化". Android也很快地采纳了它,而且 [making its way](https://www.w3.org/TR/css-device-adapt-1/#viewport-meta) 输入 CSS 规格。

当iPhone发布时,移动网站并不存在. 因此,Safari将使网站 *as if* 它是一个桌面浏览器窗口,宽度为980px,然后缩放到它的320px宽屏幕上。

这给了用户30,000英尺的页面视图, 当他们看到他们感兴趣的内容时, 他们可以按到分区, 就像一个迷你地图。

我们不希望移动浏览器再这样做. 在现代的网页上,网页的构建期望在狭义的移动屏幕上被浏览.

`width=device-width` 指示浏览器设置视门宽度,以匹配设备的宽度(因此,320px而不是980px). `initial-scale=1` 说我们应该开始 在1x放大。

> 其他选择
>
> 这个元标记还允许我们通过设置分钟/最大比例来限制用户的缩放能力,或者完全使其失效.
>
> 这在构建某些类型的应用时可能有用. 例如,如果我们在建立Google地图, 我们想要禁用用户缩放, 这样我们就可以执行我们自己的抓取手势。 但是这是99.9%的应用不需要的逃生舱,不应该使用. 缩放是一个关键的浏览器功能,使其失效或受到限制将使我们的产品更难获得.
