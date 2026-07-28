# 响应式排版

响应式排版并不意味着所有文字都要在手机上缩小、在桌面上放大。它需要协调字号、行高、行长、间距、层级，以及由用户控制的缩放。

## 正文

正文可以从用户偏好的默认字号开始：

```css
html {
  font-family: system-ui, sans-serif;
  line-height: 1.5;
}

body {
  font-size: 1rem;
}

.prose {
  max-inline-size: 65ch;
}
```

不要假定 `1rem` 永远等于 16 个物理像素或 CSS 像素。它根据根元素字号解析，而根字号的初始值会反映浏览器设置。视口声明和设备像素映射能帮助浏览器给出合理默认值，但观看距离、屏幕密度、缩放和个人需求仍然各不相同。

![在正常观看距离下，手机与桌面显示器呈现相近的文章文字](../../images/06_responsive_css_14_01_a_hand_holding_a_phone_open_to_the_washington_post_in_front_of_a_desktop_monitor_showing_the_same_page.jpg)

![局部裁切图展示两块屏幕上相近的正文感知尺寸](../../images/06_responsive_css_14_02_cropped_snippets_from_the_last_photo_showing_how_the_text_from_both_sites_is_almost_identical_in_size.png)

除非测试发现真实需求，否则正文尺寸应保持稳定。对于宽屏文章，限制行长通常比放大每个段落更能改善阅读体验。

## 辅助文字

图注和元数据可以稍小，但不能用“难以辨认”来表达次要程度：

```html
<figure>
  <img src="/images/cat.jpg" alt="A cat resting beside a window">
  <figcaption>Figure 1: Afternoon rest</figcaption>
</figure>
```

```css
figcaption {
  margin-block-start: 0.5rem;
  color: color-mix(in oklab, currentColor 70%, transparent);
  font-size: 0.875rem;
  line-height: 1.4;
}
```

要验证对比度和 200% 文字缩放。视口变窄并不意味着标签应该继续缩小；允许换行通常更合适。

## 表单控件

许多控件默认使用用户代理自己的字体规则，因此应显式继承排版：

```css
button,
input,
select,
textarea {
  font: inherit;
}

input,
select,
textarea {
  font-size: 1rem;
}
```

过小的表单文字难以阅读，在部分移动 Safari 配置中还可能触发聚焦自动缩放。不要为了阻止这一行为而禁用页面缩放。应采用可读的输入字号、足够大的目标尺寸、可见标签，并为屏幕键盘留出空间。

## 标题

很大的展示标题放在窄行长中会显得局促。如果层级只有少量明确状态，可以直接使用断点：

```css
h1 {
  max-inline-size: 18ch;
  font-size: 2rem;
  line-height: 1.05;
  text-wrap: balance;
}

@media (width >= 50em) {
  h1 {
    font-size: 3.5rem;
  }
}
```

如果尺寸应该渐进变化，则适合使用有边界的流体值：

```css
h1 {
  font-size: clamp(2rem, 1.25rem + 3vw, 4rem);
}
```

评估结果时要使用字体的真实度量。不同字体、字重、文字系统和可变字体光学尺寸，即使数值字号相同，视觉大小也可能差异很大。
