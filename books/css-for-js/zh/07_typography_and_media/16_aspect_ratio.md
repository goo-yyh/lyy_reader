# 宽高比

宽高比等于宽度除以高度。`16 / 9` 表示行内尺寸每 16 个单位，盒子需要 9 个单位的块尺寸。

```css
.media-frame {
  inline-size: 100%;
  aspect-ratio: 16 / 9;
}
```

比例会为两个维度提供首选关系；至少有一个维度为自动值时，它最有用。

## 从一个维度计算盒子

```html
<img
  class="gallery-image"
  src="../../images/07_typography_and_media_01_cover.png"
  alt="Abstract typography and media shapes"
  width="1200"
  height="675"
/>
```

```css
.gallery-image {
  inline-size: min(100%, 36rem);
  aspect-ratio: 1;
  object-fit: cover;
}
```

行内尺寸已知，因此 `aspect-ratio: 1` 会计算出相等的块尺寸。之后，`object-fit: cover` 会把非正方形图像裁切到正方形盒子中。

如果两个轴都是确定尺寸，它们会胜出：

```css
.fixed {
  inline-size: 20rem;
  block-size: 10rem;
  aspect-ratio: 1; /* Does not override the two definite sizes. */
}
```

如果两个轴都没有可用尺寸或约束，仅有比例也不一定让盒子扩张。周围布局仍需提供宽度、Flex 增长、Grid 轨道尺寸或内容等基准。

## 自然比例与首选比例

图像通常会从文件获得自然比例。HTML 的 `width` 与 `height` 属性让浏览器在文件加载前就预留相同比例：

```html
<img src="/images/landscape.jpg" alt="A mountain lake" width="1600" height="900" />
```

这是保持布局稳定的最佳默认方式。属性描述固有尺寸，CSS 仍然可以把图像渲染为任意响应式大小。

替换元素可以把 `auto` 与回退比例组合：

```css
img {
  aspect-ratio: auto 16 / 9;
}
```

自然比例尚未知时，可以使用指定比例；图像提供自然比例后，`auto` 会让自然比例优先。

只有设计接受裁切或留白时，才应强制指定比例。否则应使用 `block-size: auto` 保持图像自然比例。

## 比例、内边距与边框

由 `box-sizing` 选中的盒子会参与比例计算：

```css
.poster {
  box-sizing: border-box;
  inline-size: 20rem;
  aspect-ratio: 3 / 4;
  padding: 1rem;
  border: 0.5rem solid;
}
```

使用 `border-box` 时，外部边框盒遵循 `3 / 4`。使用默认 `content-box` 时，内边距和边框会加在按比例计算的内容盒之外。

最小与最大尺寸仍会约束结果：

```css
.preview {
  inline-size: 100%;
  min-block-size: 12rem;
  max-block-size: 28rem;
  aspect-ratio: 16 / 9;
}
```

约束与比例冲突时，约束可能胜出。如果内容没有被允许换行、滚动或裁切，溢出内容也可能把盒子撑得更大。

详细尺寸规则定义在 [CSS Box Sizing](https://www.w3.org/TR/css-sizing-4/#aspect-ratio) 中。

## Flexbox 与 Grid

`aspect-ratio` 会参与自动尺寸计算，但不能取代布局：

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(14rem, 100%), 1fr));
  gap: 1rem;
}

.gallery img {
  display: block;
  inline-size: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
```

Grid 选择每条轨道的行内尺寸，比例推导图像块尺寸，`object-fit` 则处理盒子内部的像素。

在 Flexbox 中，基于内容的自动最小尺寸仍可能限制收缩。如果内容造成不需要的溢出，应在直接 Flex 项目上设置 `min-inline-size: 0`。

## 旧式百分比内边距回退

`aspect-ratio` 出现前，人们会利用百分比内边距。因为百分比内边距相对于包含块的行内尺寸解析，`56.25%` 的块起始内边距会产生宽度的 `9 / 16`：

```html
<div class="legacy-frame">
  <img src="/images/landscape.jpg" alt="A mountain lake" />
</div>
```

```css
.legacy-frame {
  position: relative;
  block-size: 0;
  padding-block-start: 56.25%;
}

.legacy-frame > img {
  position: absolute;
  inset: 0;
  inline-size: 100%;
  block-size: 100%;
  object-fit: cover;
}
```

包装元素拥有零内容高度，再加上百分比内边距：

| 渲染框架 | 盒模型 |
| --- | --- |
| ![图像上高亮显示的比例框架](../../images/07_typography_and_media_16_01_screenshot_of_the_results_pane_showing_the_image_with_a_green_box_overlay.png) | ![开发者工具中的框架内边距](../../images/07_typography_and_media_16_02_screenshot_of_the_developer_tools_box_visualization.png) |

这种回退会增加定位规则和包装复杂度，只应针对明确支持的旧引擎使用。现代代码应优先使用 `aspect-ratio`；如果比例只用于装饰，不支持的引擎直接使用图像自然高度即可。

## 练习：稳定的资料卡

```html
<article class="profile-card">
  <img
    src="../../images/07_typography_and_media_01_cover.png"
    alt="Abstract cover used as the profile artwork"
    width="1200"
    height="675"
  />
  <div>
    <h2>Media systems</h2>
    <p>Predictable boxes before every asset arrives.</p>
  </div>
</article>
```

```css
.profile-card {
  inline-size: min(100%, 22rem);
  overflow: hidden;
  border: 1px solid hsl(220deg 15% 80%);
  border-radius: 1rem;
}

.profile-card > img {
  display: block;
  inline-size: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.profile-card > div {
  padding: 1rem;
}
```

HTML 尺寸会在加载期间预留自然比例。CSS 有意把可见框架改成 `4 / 3`，`object-fit` 则让裁切可预测。
