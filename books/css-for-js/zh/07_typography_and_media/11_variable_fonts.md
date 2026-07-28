# 可变字体

静态字体文件只代表一个字体面。可变字体则保存一块设计空间，其中的多个**轴**可以从一个文件生成大量相关字体面。

字重是最熟悉的轴：

![较重字重的 Recursive](../../images/07_typography_and_media_11_01_recursive_thick.png)

![较轻字重的 Recursive](../../images/07_typography_and_media_11_02_recursive_thin.png)

轮廓由字体自身插值，浏览器并不是简单地增减像素。

## 注册轴

五个常见轴拥有标准四字符标签：

| 标签 | 含义 | 优先使用的 CSS |
| --- | --- | --- |
| `wght` | 字重 | `font-weight` |
| `wdth` | 字宽 | `font-stretch` |
| `slnt` | 倾斜角度 | `font-style: oblique` |
| `ital` | 斜体开关 | `font-style: italic` |
| `opsz` | 光学尺寸 | `font-optical-sizing` |

只要有高层属性，就应优先使用：

```css
.headline {
  font-weight: 725;
  font-stretch: 92%;
  font-style: normal;
  font-optical-sizing: auto;
}
```

高层属性能表达意图、独立参与层叠，并参与字体匹配。`font-variation-settings` 是低层逃生口，主要用于自定义轴。

## 声明可变字体面

应描述文件真正支持的范围：

```css
@font-face {
  font-family: "Recursive Variable";
  src: url("/fonts/recursive-variable.woff2") format("woff2");
  font-weight: 300 1000;
  font-style: normal;
  font-display: swap;
}

body {
  font-family: "Recursive Variable", system-ui, sans-serif;
}
```

有了范围，`font-weight: 640` 这样的请求就能匹配这个字体面。不能因为 `100 900` 很常见就随意声明；应检查字体元数据并使用真实范围。

正常与斜体变化空间可以位于同一文件，也可以位于不同文件。声明必须符合资源实际内容：

```css
@font-face {
  font-family: "Literata Variable";
  src: url("/fonts/literata-italic-variable.woff2") format("woff2");
  font-weight: 200 900;
  font-style: italic;
  font-display: swap;
}
```

## 自定义轴

字体设计者可以定义随性程度、等级或等宽比例等轴。它们的标签和范围由具体字体决定：

![可变字体的五个控制项](../../images/07_typography_and_media_11_03_screenshot_of_sliders_showing_the_5_axes_that_this_font_supports.png)

```css
.friendly {
  font-variation-settings:
    "CASL" 0.9,
    "MONO" 0;
}
```

每个标签都是带引号、区分大小写的四字符字符串。超出字体范围的值会被限制或由字体实现处理，所以必须读取字体元数据，不能猜测。

`font-variation-settings` 是一整份列表。后续声明会替换整个列表，不会只修改一个轴：

```css
.label {
  --casual: 0;
  --mono: 0;
  font-variation-settings:
    "CASL" var(--casual),
    "MONO" var(--mono);
}

.label--friendly {
  --casual: 1;
}

.label--code {
  --mono: 1;
}
```

如果后代会修改这些变量，也要把设置声明应用到后代。已经继承的计算值不会根据子元素的自定义属性重新求值：

```css
.variable-scope,
.variable-scope :where(*) {
  font-variation-settings:
    "CASL" var(--casual, 0),
    "MONO" var(--mono, 0);
}
```

## 光学尺寸与等级

使用 `font-optical-sizing: auto` 后，包含 `opsz` 轴的字体可以根据实际字号调整细节。小字可能获得更结实的笔画和间距，展示文字则可以使用更精细的细节。

自定义等级轴通常能改变笔画粗细，同时比 `wght` 更少影响字形宽度。它可以在深色主题中增强文字，且不引发太多回流——但前提是该字体确实定义了此轴。等级不是字重的通用替代。

## 动画与交互

可变轴可以平滑插值：

```css
.button {
  font-weight: 550;
  transition: font-weight 160ms ease;
}

.button:hover,
.button:focus-visible {
  font-weight: 700;
}

@media (prefers-reduced-motion: reduce) {
  .button {
    transition: none;
  }
}
```

改变字重或字宽可能改变文字尺寸和周围布局。大幅轴动画应只用于短展示文字，控件要为所有状态保留足够空间，并尊重减少动态效果的偏好。

## 文件大小取舍

一个可变文件通常比许多静态字体面更高效，但并非总是如此。应比较：

- 删除未使用轴后的可变文件；
- 产品实际使用的静态字重和字形；
- 两种方案的语言子集；
- 跨路由的缓存复用。

可变字体会提高灵活性，也能避免多个字体面在不同时间加载完成，但它仍然需要证明自己的传输成本合理。

轴模型与优先级规则定义在 [CSS Fonts](https://www.w3.org/TR/css-fonts-4/#font-rend-props) 中。

## 练习：有表现力的页脚

使用一个可变字体面，把普通页脚改造成层级更清晰的版本：

| 起点 | 目标 |
| --- | --- |
| ![普通深色页脚](../../images/07_typography_and_media_11_04_a_dark_site_footer_with_white_text.png) | ![使用不同字重和字形的页脚](../../images/07_typography_and_media_11_05_a_dark_site_footer_with_tweaks_to_a_lot_of_the_font_weights_colors_and_styles.png) |

```html
<footer class="site-footer">
  <section>
    <h2>Build thoughtfully.</h2>
    <p>Interfaces should remain useful when optional polish disappears.</p>
  </section>

  <nav aria-label="Footer">
    <a href="/principles">Principles</a>
    <a href="/patterns">Patterns</a>
    <a href="/about">About</a>
  </nav>
</footer>
```

```css
@font-face {
  font-family: "Recursive Variable";
  src: url("/fonts/recursive-variable.woff2") format("woff2");
  font-weight: 300 1000;
  font-display: swap;
}

.site-footer {
  --casual: 0;
  --mono: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: space-between;
  padding: clamp(2rem, 8vw, 6rem);
  color: hsl(270deg 25% 96%);
  background: hsl(270deg 25% 12%);
  font-family: "Recursive Variable", system-ui, sans-serif;
}

.site-footer,
.site-footer :where(*) {
  font-variation-settings:
    "CASL" var(--casual),
    "MONO" var(--mono);
}

.site-footer h2 {
  --casual: 1;
  max-inline-size: 12ch;
  margin: 0;
  font-size: clamp(2rem, 5vw, 4rem);
  font-weight: 850;
  line-height: 0.95;
}

.site-footer nav {
  --mono: 1;
  display: grid;
  align-content: start;
  gap: 0.75rem;
  font-weight: 575;
}

.site-footer a {
  color: inherit;
}
```
