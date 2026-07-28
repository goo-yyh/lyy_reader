# 图像的适应与定位

图像拥有自然尺寸，`<img>` 元素则拥有 CSS 内容盒。当两者宽高比不同时，`object-fit` 决定图像数据如何放入盒子。

![一份 400 × 300 的图像资源](../../images/07_typography_and_media_14_01_blank_image_showing_its_own_measurements_400_by_300.png)

```html
<img
  class="thumbnail"
  src="../../images/07_typography_and_media_14_01_blank_image_showing_its_own_measurements_400_by_300.png"
  alt="A diagram labelled 400 by 300"
  width="400"
  height="300"
/>
```

```css
.thumbnail {
  inline-size: 18rem;
  block-size: 10rem;
  object-fit: cover;
}
```

CSS 盒子的比例是 `18 / 10`，图像比例是 `4 / 3`，因此必须决定如何适配。

## `object-fit` 的取值

```css
.fill {
  object-fit: fill;
}

.contain {
  object-fit: contain;
}

.cover {
  object-fit: cover;
}

.natural {
  object-fit: none;
}

.smaller-only {
  object-fit: scale-down;
}
```

- `fill` 是初始值，会在两个轴上独立拉伸，因此可能扭曲图像；
- `contain` 保持比例并显示完整图像，必要时留下空白；
- `cover` 保持比例并填满盒子，裁掉溢出的部分；
- `none` 按自然尺寸绘制，不缩放；
- `scale-down` 会从 `none` 和 `contain` 的结果中选择较小者。

`object-fit` 改变的是被渲染对象，不是元素尺寸。边框、背景和布局大小仍属于 `<img>` 盒子。

产品照片和编辑型图像中，如果完整对象很重要，应优先使用 `contain`。只有允许裁切时，才用 `cover` 生成形状统一的缩略图。

## 使用 `object-position` 选择焦点

默认位置是 `50% 50%`，也就是居中。主体位于其他位置时，可以移动裁切窗口：

```css
.portrait {
  inline-size: 16rem;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  object-position: 65% 30%;
}
```

第一个分量用于水平定位，第二个用于垂直定位。关键字有时更清楚：

```css
.portrait {
  object-position: right top;
}
```

可复用图像数据可以暴露焦点：

```html
<img
  class="crop"
  style="--focal-x: 72%; --focal-y: 28%"
  src="/images/musician.jpg"
  alt="A cellist performing on stage"
  width="1200"
  height="800"
/>
```

```css
.crop {
  inline-size: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  object-position: var(--focal-x, 50%) var(--focal-y, 50%);
}
```

如果裁切会移除理解图像所必需的信息，只移动位置还不够。应通过 `<picture>` 的艺术指导提供专门裁切版本，或直接显示完整图像。

尺寸算法定义在 [CSS Images](https://www.w3.org/TR/css-images-4/#the-object-fit) 中。

## `background-size` 相关但不等价

CSS 背景中的 `background-size: cover` 与 `background-position` 使用近似的适配模型，但仍应先做语义选择：

- 内容图像：使用 `<img>` 与 `object-fit`；
- 装饰图层：使用 `background-image` 与 `background-size`。

仅为了裁切而切换成背景，会丢掉图像语义、替代文本、自然尺寸和响应式图像能力。

## 练习：可伸缩装饰曲线

下面的 SVG 应横跨整个主视觉宽度、固定在底部，并对称裁切而不变形：

```html
<section class="hero">
  <div class="hero__content">
    <h1>Design systems that bend without breaking</h1>
    <p>Stable content, flexible presentation.</p>
  </div>

  <img
    class="hero__swoops"
    src="../../images/07_typography_and_media_14_03_decorative_blue_swoops.svg"
    alt=""
  />
</section>
```

```css
.hero {
  position: relative;
  display: grid;
  min-block-size: 28rem;
  place-items: center;
  overflow: clip;
  color: white;
  background: hsl(225deg 70% 35%);
}

.hero__content {
  position: relative;
  z-index: 1;
  max-inline-size: 40rem;
  padding: 2rem;
  text-align: center;
}

.hero__swoops {
  position: absolute;
  inset: auto 0 0;
  inline-size: 100%;
  block-size: 45%;
  object-fit: cover;
  object-position: center bottom;
  pointer-events: none;
}
```

SVG 可以缩放而不会产生栅格模糊。曲线不增加内容，因此 `alt=""` 是正确选择；`pointer-events: none` 则防止装饰层挡住交互。
