# 可变字体

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/11-variable-fonts

在使用web字体时,每个重量和样式都是自己的文件. 如果你想有三种重量(常规、中度和粗体)和两种样式(常规和斜体),就需要 **six** 不同字体文件。 拥有这么多文件是隐形/无样式文本的配方,正如我们在上一课中看到的.

幸运的是,一丝不苟的新技术已经来到我们手中: **variable fonts**.

具有可变字体的想法是,该字体有参数可以调整以控制输出. 最明显的例子是字体重量:

哔哔

字体加权

此字体叫做 [Recursive](https://www.recursive.design/)这字体不错

用标准字体,我们需要选择2或3个重量。 有可变字体 *hundreds of valid values*.

请注意, 文本并非只是变厚了, 字体实际上会改变, 仿佛它是为每个值定制的 :

![](../../images/07_typography_and_media_11_01_recursive_thick.png)

![](../../images/07_typography_and_media_11_02_recursive_thin.png)

字体权重是一个"轴"的例子,本质上是一个可以在指定范围内滑动的变量. 有5个标准化轴,但字体设计师也可以添加定制轴. 这个字体Reursive定义了5个轴(2个标准和3个自定义):

鬼怪队

字体加权

倾斜

单

临时

诅咒

打开

关

确保尝试这种“意外”滑动。 这是 *wild*.

字体设计师们正在玩乐,并打造惊人的字体. [Decovar](https://v-fonts.com/fonts/decovar)由大卫·贝洛(David Berlow)提供一套不同的茎和骨架. 你可以用它来写一些赞美和难以辨认的话:

> 浏览器支持
>
> 喜讯! 可变字体为 [supported on all major browsers](https://caniuse.com/variable-fonts).
>
> Internet Explorer可以预测是缺失的. 但是,我们总是可以指明一个不可变的退步。 或者,我们可以简单地为IE用户使用本地设置的替代品.

## Google 字体上的可变字体

令人高兴的是,Google字体最近增加了对可变字体的支持! 你当然可以 [view a full list of supported fonts](https://fonts.google.com/variablefonts),以及 [learn how to use them](https://developers.google.com/fonts/docs/css2) 在他们的文件。

我写这封信时,他们的文件很不幸 *super* ⊿拜肈

以下是如何从 Google 字体中正确绘制可变字体:

> 视频跳过 。

影片的最后一段:

```html
<link rel="preconnect" href="https://fonts.gstatic.com">
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Raleway:ital,wght@0,100..900;1,100..900&display=swap"
>
```

## 从零开始的可变字体

这是最新消息 `@font-face` 语句 :

```css
@font-face {
  font-family: 'Recursive';
  src:
    url('/fonts/recursive-variable.woff2') format('woff2 supports variations'),
    url('/fonts/recursive-variable.woff2') format('woff2-variations');
  font-weight: 300 1000;
  font-display: fallback;
}
```

如果我们想使用"custom"的变体,如"caucal",我们需要表明这是一种特殊的版本. `.woff2` 格式。 最初是用 `woff2-variations`,但更新为 `woff2 supports variations`在这个过渡时期,我们需要提供两者。

也通知,我们规定 *two numbers* (单位:千美元) `font-weight`。这是该可变字体支持的字体权重范围。 我们正在明确这一点 `@font-face` 语句应适用于300至1000之间的任何字体重量,包含。

### 使用可变字体

关于字体的重量,事情是好的和直截了当的. 我们可以用 `font-weight`和往常一样,但现在我们可以选择我们范围内的任何价值:

```css
.hello {
  font-weight: 777;
}
```

但是,我们如何具体说明定制的变体,比如"诅咒"或"偶然"? 新的 `font-variation-settings` 属性可以帮助:

```html
<style>
  .fun-heading {
    color: deeppink;
    font-variation-settings:
      "CRSV" 1,
      "CASL" 0.9;
  }
</style>

<h2>
  This is a serious heading
</h2>

<h2 class="fun-heading">
  This one, not so much!
</h2>
```

`font-variation-settings` 接受以逗号分隔的设置列表。 每个设置会调整一个轴(用引号写成四字母字符串),和一个值(总是一个数字).

我们还可以利用这个属性设置“内置”字体属性,例如字体重量和字体样式:

```css
/* This rule: */
.with-settings {
  font-variation-settings:
    "wght" 725,
    "wdth" 125,
    "slnt" -10;
}

/* …is equivalent to this rule: */
.without-settings {
  font-weight: 725;
  font-stretch: 125%;
  font-style: oblique -10deg;
}
```

这么说 **I recommend using the standard properties.** `font-weight: 725` 感觉我比 `font-variation-settings: "wght" 725`。似乎有些可变字体没有执行 `font-variation-settings` 正确,它更中弹或失弹。

其实,我看 `font-variation-settings` 作为我们定制的方法 *non-standard* 字体方面,就像我们在上面看到的诅咒/意外选项。

每个字体都有它自己的轴和范围,所以你需要查阅每个字体的文档,以确定你的选项. 对于递归,此信息是可用的 [on their homepage](https://www.recursive.design/):

![Screenshot of sliders showing the 5 axes that this font supports](../../images/07_typography_and_media_11_03_screenshot_of_sliders_showing_the_5_axes_that_this_font_supports.png)

## 练习

### 站点页脚

在这个课中,我们看到了一些我们用可变字体可以做的野生和创造性的事情. 很容易被一些更荒诞的应用程序 用于变形字体,但必须记住,它们是 *immensely practical* 临Τ

对于此练习,我们将使用可变字体来更新一个网站页脚,从此:

![A dark site footer with white text](../../images/07_typography_and_media_11_04_a_dark_site_footer_with_white_text.png)

...为了这个:

![A dark site footer with tweaks to a lot of the font weights, colors, and styles](../../images/07_typography_and_media_11_05_a_dark_site_footer_with_tweaks_to_a_lot_of_the_font_weights_colors_and_styles.png)

因为我们使用的是可变字体,所以可以使用许多不同的字体重量和样式,而不需要为每个字体下载单独的字体文件.

您可以在 Figma 上找到设计 :

- https://www.figma.com/file/KbQfipRhstSKwc0EUbnJ71/Variable-Fonts-Exercise

这项工作是作为自己的存放处存在的。 更多指令可在 README.md 中找到:

- https://github.com/css-for-js/variable-fonts-exercise

**Solution:**

> 视频跳过 。

[View the solution](https://github.com/css-for-js/variable-fonts-exercise/compare/solution) 打开 Github.

> 一个小更正
>
> 在视频中,你可能注意到 我应用了我的全球 CSS 使用通配符选择器(`*`):
>
> ```css
> * {
>   --color-gray-100: hsl(270deg 25% 96%);
>   --color-gray-300: hsl(270deg 17% 84%);
>   --color-gray-500: hsl(270deg 17% 72%);
>
>   font-family: 'Raleway', sans-serif;
> }
> ```
>
> 这已经改变了。 在更新版的工作中,我转而适用 CSS 根变量 `html` 标签 :
>
> ```css
> html {
>   --color-gray-100: hsl(270deg 25% 96%);
>   --color-gray-300: hsl(270deg 17% 84%);
>   --color-gray-500: hsl(270deg 17% 72%);
> }
> ```
>
> **Ultimately, both of these approaches work, but there's a subtle difference.** 更适合我们全球 CSS 根上的变量 `html` 标记。
>
> 如果你好奇的话,我们来调查一下区别:
>

>
> 原因是 **inheritance.**
>
> 如果我有这样的设置:
>
> ```html
> <style>
>   * {
>     --color-primary: black;
>   }
>   aside {
>     --color-primary: red;
>   }
>   strong {
>     color: var(--color-primary);
>   }
> </style>
>
> <aside>
>   <strong>Warning:</strong> alien invasion imminent.
> </aside>
> ```
>
> **What color do you think that “Warning” text is?**
>
> 好吧,让我们来考虑一下: `--color-primary` 黑色的,但我们已经 *overwritten* 该值在 `aside` 选择器。 对于 `<aside>` 元素, `--color-primary` 将红色。
>
> 那个 `<strong>` 标记在 `<aside>`,所以它会继承 红色为 `--color-primary`是吗?
>
> **Afraid not.** 色将黑.
>
> 通配符选择器( E)`*`)可以认为是每个可能有效的选择器的备用. 所以,就像我们这样做:
>
> ```css
> div, span, aside, strong, em /* And so on, for all valid selectors */ {
>   --color-primary: black;
> }
> aside {
>   --color-primary: red;
> }
> ```
>
> 值为 `--color-primary` 只有在孩子没有说明自己的价值时 才会被孩子继承 当我们使用通配符选择器时,我们指定一个值 *every tag*编辑 `strong` 元素获得自己的 `--color-primary: black`所以它不会继承 `red` 从其父母那里 `aside`.
>
> 我们甚至不需要谈论具体性;最低具体性选择者总是会赢得继承.
>
> 当我们使用 `html` 相反,它就像一个美丽的瀑布。 我们在顶端应用这个财产, 它流经我们树的所有层。 当我们 `aside` 套装 `--color-primary`,它为这批 DOM 影响所有后代的树:
>
> ```html
> <style>
>   html {
>     --color-primary: black;
>   }
>   aside {
>     --color-primary: red;
>   }
>   strong {
>     color: var(--color-primary);
>   }
> </style>
>
> <aside>
>   <strong>Warning:</strong>
>   alien invasion imminent.
> </aside>
> ```
>
> **In general, this is what we want.** 它让我们改变 CSS 块的变量 DOM 不需要每个后代的微观管理 所以,虽然它不使一个 *huge* 不同的是,这被视为更好的做法。
>
> 再快一点,我们可以用 `html` 和 `:root` 互换 亦无分别.
>
> `:root` 指向 DOM。在适当的结构中 HTML 文档,这总是 `<html>` 标记。 这样 `:root` 本质上是: `html`我喜欢用 `html` 因为这对我来说是毫无意义的抽象, 但归根结底,一切都是一样的。
