# 文字渲染

完全相同的 HTML 和 CSS，并不能保证文字逐像素一致。实际选中的字体文件、文字塑形引擎、操作系统、屏幕密度、缩放比例和栅格化器都会影响结果。

下面两张图是在 macOS 的两个浏览器中渲染同一篇文章：

| Safari | Chrome |
| --- | --- |
| ![Safari 中渲染的文章](../../images/07_typography_and_media_02_01_a_screenshot_of_a_wikipedia_article_taken_on_a_macos_computer_running_safari.png) | ![Chrome 中渲染的文章](../../images/07_typography_and_media_02_02_a_screenshot_of_a_wikipedia_article_taken_on_a_macos_computer_running_chrome.png) |

正常尺寸下差异很轻微；放大之后，字形间距和像素覆盖的细小差别会更明显：

| Chrome | Safari |
| --- | --- |
| ![Chrome 中放大的文字](../../images/07_typography_and_media_02_03_a_zoomed_in_screenshot_showing_a_chunk_of_text_in_chrome.png) | ![Safari 中放大的文字](../../images/07_typography_and_media_02_04_a_zoomed_in_screenshot_showing_a_chunk_of_text_in_safari.png) |

## 渲染流水线

可以把文字渲染拆成几个阶段来理解：

1. **字体匹配**根据 `font-family`、字重、字形和字宽请求，为每个字符选择字体面。
2. **文字塑形**把 Unicode 字符转换成已定位的字形，并应用书写系统规则、字偶距、连字和可变轴。
3. **行布局**确定行盒和可换行位置。
4. **栅格化**把矢量轮廓转换成屏幕像素，其中包括字体微调和抗锯齿。
5. **合成**再用颜色、透明度、变换以及页面的其他效果绘制这些像素。

即使在同一个单词中，回退字形也可能来自另一个字体族。主字体缺少表情、数学符号或其他书写系统的字符时，这种情况很常见。

## 字偶距、连字与字距

字偶距是字体内部的数据，用来调整特定字形组合之间的距离，例如 `A` 与 `V`。它不同于整体字距：`letter-spacing` 会对整段文字增加统一的间距调整。

```css
.body-copy {
  font-kerning: normal;
  font-variant-ligatures: common-ligatures;
}

.all-caps-label {
  letter-spacing: 0.06em;
}

.measurement-sample {
  font-kerning: none;
  font-variant-ligatures: none;
}
```

`font-kerning: normal` 会要求浏览器使用字体中的字偶距信息。`none` 适合受控测量或刻意设计的展示效果，但通常会让正文变差。应谨慎使用 `letter-spacing`：过大的正值或负值会降低可读性，也可能破坏连写型文字。

优先使用 `font-kerning`、`font-variant-ligatures` 这类高层属性，不要轻易直接写 `font-feature-settings`。高层属性可以独立参与层叠，也更清楚地表达意图。详细行为见 [CSS Fonts](https://www.w3.org/TR/css-fonts-4/)。

## 栅格化与抗锯齿

大多数 Web 字体保存的是矢量轮廓。显示之前，轮廓必须映射到有限的像素网格上。字体微调会把重要笔画对齐到网格，抗锯齿则使用部分覆盖的像素来柔化锯齿边缘。

| 无字体微调 | 有字体微调 |
| --- | --- |
| ![基础抗锯齿](../../images/07_typography_and_media_02_08_wiki_no_hinting.png) | ![结合字体微调的抗锯齿](../../images/07_typography_and_media_02_09_wiki_hinting.png) |

栅格化过程有一部分由平台控制。因此，两位用户即使拿到相同字体和相同行断点，也可能看到不同的笔画粗细或边缘处理。比较截图时，应固定操作系统、浏览器版本、设备像素比和缩放比例；跨平台的一像素差异并不一定是 CSS 缺陷。

## 不要强行统一字体平滑

`-webkit-font-smoothing` 和 `-moz-osx-font-smoothing` 都是非标准、平台限定的控制项。它们无法让所有浏览器以同样方式渲染文字，全局覆盖还可能让字形比设计者预期的更细。

应避免把下面的规则当成跨平台重置：

```css
/* Do not use this as a cross-platform reset. */
* {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

更可靠的做法是选择质量良好的字体、请求真实存在的字重，并测试对比度和可读性。不要仅为了模仿另一个平台的栅格化效果而使用更细的字重。

## 排查异常文字

当文字与设计不一致时：

1. 检查实际**渲染字体**，不要只看计算后的 `font-family`。
2. 确认请求的字重和字形确实存在，否则浏览器可能会合成。
3. 在可复现截图前等待 `document.fonts.ready`。
4. 检查缩放、设备像素比、变换和小数宽度。
5. 先比较行盒与字体度量，再比较边缘像素。

下面的检查可以区分字体已加载还是正在使用回退字体：

```js
await document.fonts.ready;

const loaded = document.fonts.check('700 1rem "Brand Sans"');
console.log({ loaded });
```

视觉一致性只能控制在一个范围内，无法承诺逐像素相同。真正可靠的契约是：文字易读、层级正确、布局稳定，并且首选字体不可用时仍有合适的回退。
