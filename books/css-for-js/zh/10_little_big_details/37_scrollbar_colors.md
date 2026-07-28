# 滚动栏颜色

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/10.03-scrollbar-colors

滚动条的造型有些争议.

有些人觉得滚动条不应该被触摸, 认为这是网络的原生部分, 我们不应该通过对滚动条的创意来颠覆用户的期望。

然而,在对卷轴条样式进行曲折的两种不同方式之间有着重要的区别:

1. 我们可以把卷轴条做成一个设计说明。
2. 我们可以调整滚动条,使其符合我们应用的主题,帮助它融入其中。

如果我们离平台默认太远,一些用户可能不承认这是一个功能性滚动条. 他们可能认为那是边界 甚至没有试图用它来导航 因此,有些人说,这是一个潜在的无障碍问题。

尽管如此,我相信可以使用自定义滚动条样式来改善用户体验. 例如,在这个课程平台上,我使用自定义滚动条样式来帮助滚动条"blend in",防止它引起太多的注意.

而非自定义滚动条样式:

![This platform's sidebar with a loud white scrollbar](../../images/10_little_big_details_37_01_this_platform_s_sidebar_with_a_loud_white_scrollbar.png)

通过选择更隐蔽的颜色,侧边栏与应用程序混合. 仍可明显识别为卷轴条,但并非垄断用户的焦点.

## 检查滚动条

在我们开始向卷轴上喷出颜色之前, 让我们学一些术语!

滚动条由至少两个组件组成: *thumb* 页:1 *track*:

![Annotated scrollbar](../../images/10_little_big_details_37_02_annotated_scrollbar.svg)

每个操作系统都有自己的滚动条,而这个滚动条将仅仅用于所有的应用. 这意味着滚动条通常不是浏览器专用的,而是OS专用的.

以下是当前macOS和Windows的滚动条:

马科斯

![scrollbar across macOS browsers](../../images/10_little_big_details_37_03_scrollbar_across_macos_browsers.png)

窗口

![scrollbar across Windows 10 browsers](../../images/10_little_big_details_37_04_scrollbar_across_windows_10_browsers.png)

关于滚动条厚度,没有普遍的标准。 历史上,它们一直徘徊在12px和17px宽之间,但我们不应该对其宽度作任何假设.

在移动设备上滚动有点不同. 在移动中,没有可见的滚动条 。 当拖动屏幕时,右侧边缘会显示一个拇指,以提供您在页面上的上下文。

正如我们讨论过的 [overflow lesson](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/14-overflow), macOS 将模仿这个“ 移动风格的” 浮动滚动条, 如果你使用一个支持的外围, 比如一个轨道板或魔法鼠标:

## 改变颜色

那个 CSS 规格确实提供了微量 CSS 属性改为 tweak 滚动条颜色 :

```css
body {
  scrollbar-color: color1 color2;
}
```

`scrollbar-color` 接受两个颜色值。 第一色为拇指,第二色为赛道.

不幸的是,这些属性目前只在Firefox中得到支持. 对于所有其他浏览器,我们需要依赖遗留的供应商前置替代品.

他们的工作有点不同。 而不是独有的地产,我们用熟悉的 `background-color` 属性,但应用到全局伪元素:

```css
::-webkit-scrollbar {
  /* Track color */
  background-color: color2;
}

::-webkit-scrollbar-thumb {
  /* Thumb color */
  background-color: color1;
}
```

通过结合两种风格,我们实现了 [fantastic browser support](https://caniuse.com/css-scrollbar). . IE 不见了, 但对于一个像卷条颜色的好东西来说, 这当然不是问题.

我们可以把它们组装成一个完整的工作演示:

```html
html {
  --color-thumb: red;
  --color-track: white;

  /* Official styles (Firefox) */
  scrollbar-color:
    var(--color-thumb)
    var(--color-track);
  scrollbar-width: thin;
}

/* Vendor prefix for other browsers */
::-webkit-scrollbar {
  background-color: var(--color-track);
}
::-webkit-scrollbar-thumb {
  background-color: var(--color-thumb);
}

body {
  padding: 24px;
  background: white;
}
p {
  line-height: 1.5;
  margin-bottom: 24px;
}
```

在Firefox上,最终结果是一个具有新颜色的本土外观滚动条. 但在其他浏览器上,我们得出了不同的结果:

火花

![The above playground, captured on Firefox](../../images/10_little_big_details_37_05_the_above_playground_captured_on_firefox.png)

颜色

![The above playground, captured on Chrome](../../images/10_little_big_details_37_06_the_above_playground_captured_on_chrome.png)

为何非Firefox卷轴栏如此clunky和8位? 嗯,通过指定一个定制的颜色, 我们重新设置了它的所有本土属性。 这就像操作系统如何与 自己的按钮样式, 那些在您调整边框或背景时消失。

好消息是这样的: CSS 属性可以在 `-webkit-scrollbar` 伪元素!

通过使用 `border` 和 `border-radius`,我们可以创建一个 大致相同的浏览器:

```html
html {
  --background: hsl(210deg, 15%, 6.25%);
  --text: hsl(210deg, 10%, 90%);
  --gray-300: hsl(210deg, 10%, 40%);
  --gray-500: hsl(210deg, 8%, 50%);

  /* Official styles (Firefox) */
  scrollbar-color:
    var(--gray-300)
    var(--background);
  scrollbar-width: thin;
}

::-webkit-scrollbar {
  width: 10px;
  background-color: var(--background);
}
::-webkit-scrollbar-thumb {
  border-radius: 1000px;
  background-color: var(--gray-300);
  border: 2px solid var(--background);
}
/*
  Little bonus: on non-Firefox browsers,
  the thumb will light up on hover!
*/
::-webkit-scrollbar-thumb:hover {
  background-color: var(--gray-500);
}

body {
  padding: 24px;
  background: var(--background);
  color: var(--text);
}
p {
  line-height: 1.5;
  margin-bottom: 24px;
}
```

我们不能用 `padding` 要增加拇指周围的空间, 但我们可以用一个匹配音轨颜色的边框来伪造它 。

页:1 `:hover` 伪选手允许我们亮亮鼠标上的颜色 。

## 移动滚动条样式

在我的实验中,我们不能在iOS上调整滚动条样式. 尽管在iOS safari中支持属性,但似乎没有效果.

在Android,滚动条的样式与你预期的一样有效.

但问题在于: *should* 我们用移动滚动条吗?

在移动设备上,滚动条不占用任何空间;拇指浮在内容之上. 而且相当无礼. 如果我们的目标是创建一个 混合的滚动条,我们的习惯 CSS 可能伤害大于伤害!

因此,我在媒体查询中将滚动条样式包裹起来:

```css
@media (pointer: fine) {
  html {
    scrollbar-color: /* ... */;
  }

  ::-webkit-scrollbar {
    /* ... */
  }
  ::-webkit-scrollbar-thumb {
    /* ... */
  }
}
```

不幸的是,没有"只有移动设备"的媒体查询. 我认为最好的选择是使用 `pointer: fine`我们的滚动条样式不会被应用到没有鼠标/履带板的电脑使用者身上。 但鉴于自定义滚动条样式是一种化妆品增强,我认为我们不需要百分之百的准确度。

使用此课程的以往版本 `min-device-width`,此后已经贬值, `min-width`,这不如 `pointer: fine`感谢Discord用户Darmovys的建议!
