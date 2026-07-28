# 图像

`<img>` 是替换元素：浏览器先布局一个 HTML 盒子，再把外部图像绘制进去。良好的图像标记必须传达含义、预留空间，并能承受请求失败或延迟。

## 必要属性

```html
<img
  src="/images/team-at-work.jpg"
  alt="Two engineers reviewing a circuit board"
  width="1200"
  height="800"
/>
```

- `src` 指定默认图像资源；
- `alt` 提供适合当前上下文的文本替代；
- `width` 与 `height` 声明固有尺寸，让浏览器在字节到达前就为 `1200 / 800` 的宽高比预留空间。

CSS 仍然可以让图像流式缩放：

```css
img {
  display: block;
  max-inline-size: 100%;
  block-size: auto;
}
```

`display: block` 会消除行内图像从文字布局继承的基线空隙。CSS 改变行内尺寸时，`block-size: auto` 会保持固有比例。

## 根据用途编写替代文本

替代文本不是通用视觉说明，而是要在周围内容中替代图像的功能。

### 信息型图像

```html
<img
  src="/images/weather-map.png"
  alt="Heavy rain is forecast along the eastern coast"
  width="960"
  height="640"
/>
```

应包含读者在此处需要的信息。避免“某某图片”之类填充词；辅助技术已经会把元素宣布为图像。

### 装饰图像

```html
<img src="/images/flourish.svg" alt="" width="240" height="40" />
```

空的 `alt=""` 会有意把装饰图像移出无障碍树。省略 `alt` 则不同：用户代理可能暴露文件名，或把它当作缺少替代文本的图像。

判断依赖上下文。同一张城市天际线在横幅里可能是装饰，在旅行文章中可能提供信息，当它是链接唯一内容时还可能承担功能。作者必须根据它为什么出现来判断。

### 功能型图像

图像是链接或按钮唯一内容时，应描述操作或目标：

```html
<a href="/">
  <img src="/images/acme-mark.svg" alt="Acme home" width="160" height="48" />
</a>
```

如果旁边的可见文字已经为同一链接命名，应给相邻图像空替代，避免重复朗读。

### 复杂图像

图表中的数值很重要时，一句话不够：

```html
<figure>
  <img
    src="/images/quarterly-sales.png"
    alt="Quarterly sales rise each quarter"
    width="960"
    height="540"
  />
  <figcaption>
    Sales increased from $1.2 million in Q1 to $2.1 million in Q4. The following
    table contains every quarterly value.
  </figcaption>
</figure>
```

应在相邻 HTML 中用表格或结构化列表提供详细数值。可选择、可翻译的数据对所有人都有帮助。

WAI 在[装饰图像指南](https://www.w3.org/WAI/tutorials/images/decorative/)中记录了空替代模式。

## 加载与优先级

首屏之外的图像可以推迟网络与解码工作：

```html
<img
  src="/images/customer-story.jpg"
  alt="A baker placing bread on a cooling rack"
  width="1200"
  height="800"
  loading="lazy"
  decoding="async"
/>
```

不要懒加载首屏中可能最大的图像。对于唯一的关键主视觉，可以显式给出优先级提示：

```html
<img
  src="/images/hero.jpg"
  alt="A solar-powered house at sunrise"
  width="1600"
  height="900"
  fetchpriority="high"
/>
```

`loading`、`decoding` 和 `fetchpriority` 都是提示，浏览器仍会自行调度工作。把很多图像都标成高优先级会让提示失去意义，还可能延迟 CSS 或字体。

当前图像模型和加载属性定义在 [HTML Standard](https://html.spec.whatwg.org/multipage/images.html) 中。

## 选择 `<img>` 还是 CSS 背景

以下情况应使用 `<img>`：

- 图像承载内容；
- 需要替代文本或题注；
- 应可选择、可打印，或作为文档图像被发现；
- 会以自然尺寸参与布局；
- 是响应式图像选择的主体。

图像纯粹用于呈现时，例如纹理、边框效果或分层主视觉装饰，可以使用 CSS 背景。背景图像没有 `alt`，不贡献固有尺寸，也不一定会打印。

下面仪表盘中的标志属于内容，因为它用于识别产品：

![页眉中带有产品标志的仪表盘](../../images/07_typography_and_media_13_01_screenshot_of_a_web_application_dashboard_with_a_company_logo_in_the_top_left.png)

视觉复杂程度不会改变语义判断。一张装饰照片可以是背景；一个简单的单色状态符号也可能需要有意义的 HTML。

## 失败与用户偏好

应在阻止图像请求的情况下测试：

- 信息型图像要留下有用替代；
- 因为已预留尺寸，布局不应坍塌；
- 控件不能依赖背景图像提供标签；
- 图像缺失时，叠在图上的文字仍要易读；
- 深色、强制颜色和打印模式都需要有意设计的回退。

图像失败时可能会显示 `alt` 字符串，但它的渲染方式不能当作可靠布局表面。关键说明必须保留为真实文字。

## 练习：稳健的专题图片

```html
<figure class="feature-figure">
  <img
    src="../../images/07_typography_and_media_01_cover.png"
    alt="Abstract typography and media shapes"
    width="1200"
    height="675"
    loading="lazy"
    decoding="async"
  />
  <figcaption>
    Text, icons, and images all participate in layout and accessibility.
  </figcaption>
</figure>
```

```css
.feature-figure {
  max-inline-size: 48rem;
  margin-inline: auto;
}

.feature-figure img {
  display: block;
  inline-size: 100%;
  block-size: auto;
  border-radius: 0.75rem;
}

.feature-figure figcaption {
  margin-block-start: 0.5rem;
  color: hsl(220deg 10% 35%);
  font-size: 0.9rem;
}
```

尺寸属性预留空间，CSS 缩放图像，替代文本承载有用含义，题注则保持为普通文档文字。
