# 面向移动设备

早期网站经常被当作固定画布来设计。至今仍可访问的 [1996 年《空中大灌篮》网站](https://www.spacejam.com/1996/) 就是典型示例：页面采用表格布局，宽度被锁定在约 500 像素。

![星空背景和大量图标组成的早期定宽网站](../../images/06_responsive_css_02_01_screenshot_of_an_old_website_showing_a_number_of_icons_and_a_starry_background.jpg)

![开发者工具中高亮显示的定宽表格](../../images/06_responsive_css_02_02_screenshot_of_the_space_jam_website_showing_a_highlighted_html_element.png)

当网页需要同时运行在手机、平板、笔记本、大屏显示器、分屏窗口和嵌入式 WebView 中时，这种模型便无法继续成立。为手机单独返回一份 HTML 的“自适应设计”在产品形态确实不同的场景中仍有价值，但多数界面更适合从一份语义化文档出发，让布局根据可用空间自行调整。

## CSS 像素与设备像素

现代屏幕通常会用多个硬件像素呈现一个 CSS 像素。JavaScript 可以读取当前的比例：

```js
console.log(window.devicePixelRatio);
```

比例为 `3` 时，在当前缩放状态下，一个 CSS 像素对应一块三乘三的设备像素区域。CSS 布局仍然只使用 CSS 像素：

```css
.box {
  width: 50px;
  height: 50px;
  background: pink;
}
```

![把每个硬件像素都当作 CSS 像素后，页面小到无法阅读](../../images/06_responsive_css_02_03_the_new_york_times_website_on_an_iphone_but_impossibly_small_hard_to_read.png)

![一个 CSS 像素映射到三乘三设备像素的简化示意图](../../images/06_responsive_css_02_04_a_3x3_grid_showing_the_relationship_between_software_and_hardware_pixels.png)

这个比例并不是物理尺寸，而且会随显示缩放或浏览器缩放变化，因此不要用它乘算布局尺寸。它最实际的影响在于位图清晰度：使用响应式图片（`srcset`、`sizes` 或 `<picture>`），让高像素密度屏幕选择细节足够的文件，同时避免所有设备都下载最大资源。

## 视口声明

每份响应式 HTML 文档都应包含：

```html
<meta
  name="viewport"
  content="width=device-width, initial-scale=1"
>
```

`width=device-width` 要求浏览器让布局视口匹配设备以 CSS 像素计量的宽度；`initial-scale=1` 则让页面从设计预期的比例开始显示。缺少这条声明时，移动浏览器可能使用一个很宽的虚拟视口，再把桌面布局整体缩小，窄屏媒体查询也就无法按预期生效。

不要设置 `user-scalable=no`，也不要用过小的 `maximum-scale` 限制缩放。页面缩放是重要的无障碍能力。即使某类专业应用确实需要接管双指手势，也必须保留等效的内容放大方式，并依据无障碍要求验证这一决定。

[MDN 视口参考](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport) 还记录了 `viewport-fit`、虚拟键盘行为等选项；只有存在明确需求时才应加入它们。
