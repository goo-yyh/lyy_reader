# Flexbox 中的图像

`<img>` 可以直接成为 Flex 项目。它的自然尺寸会参与 `flex-basis: auto`，而默认的 `flex-shrink: 1` 允许项目在空间不足时缩小。这种组合很有用，但当设计要求图稿保持固定尺寸时，也可能带来意外。

## 先决定图像能否伸缩

固定头像不应收缩：

```html
<div class="profile">
  <img
    class="avatar"
    src="/images/ada.jpg"
    alt=""
    width="256"
    height="256"
  />
  <div>
    <h2>Ada Lovelace</h2>
    <p>Mathematician and writer</p>
  </div>
</div>
```

```css
.profile {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.avatar {
  flex: none;
  inline-size: 5rem;
  block-size: 5rem;
  border-radius: 50%;
  object-fit: cover;
}

.profile > div {
  min-inline-size: 0;
}
```

`flex: none` 等价于 `0 0 auto`，头像会保持请求的尺寸。`min-inline-size: 0` 则允许文字栏收缩和换行，而不是强迫整行溢出。

装饰性或重复信息的头像可以使用空替代。如果头像是唯一显示人物姓名的位置，替代文本就必须能识别该人物。

## 让流式图像填满 Flex 项目

响应式编辑布局中，可以让包装元素参与伸缩，再让图像填满包装：

```html
<section class="feature">
  <figure class="feature__media">
    <img
      src="../../images/07_typography_and_media_01_cover.png"
      alt="Abstract typography and media shapes"
      width="1200"
      height="675"
    />
  </figure>

  <div class="feature__copy">
    <h2>Media belongs to layout</h2>
    <p>
      The wrapper controls the column. The image follows its wrapper without
      losing its natural proportion.
    </p>
  </div>
</section>
```

```css
.feature {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  align-items: center;
}

.feature__media {
  flex: 1 1 20rem;
  min-inline-size: 0;
  margin: 0;
}

.feature__media img {
  display: block;
  inline-size: 100%;
  block-size: auto;
}

.feature__copy {
  flex: 1 1 24rem;
  min-inline-size: 0;
}
```

包装元素是 Flex 项目，负责弹性尺寸；图像使用 `inline-size: 100%` 与 `block-size: auto`，因此渲染尺寸会跟随所在栏，同时保持固有比例。

## 统一视觉框架

卡片通常需要统一图像框架，即使原图比例不同：

```css
.card-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.card {
  flex: 1 1 15rem;
  min-inline-size: 0;
}

.card img {
  display: block;
  inline-size: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
```

Flexbox 决定卡片大小，`aspect-ratio` 决定图像盒子大小，`object-fit` 决定盒内裁切。三者承担不同职责。

如果 `inline-size` 与 `block-size` 都被固定，而图像仍使用默认 `object-fit: fill`，内容可能被拉伸。应有意选择 `cover` 或 `contain`。

## 自动最小尺寸

Flex 项目可能保留基于内容的自动最小尺寸。长 URL、不可断标题或图像自然宽度，都可能让整行比容器更宽。

应把重置应用到真正需要收缩的 Flex 项目：

```css
.media-object__body {
  min-inline-size: 0;
  overflow-wrap: anywhere;
}
```

不要把 `min-width: 0` 散落到所有后代。应检查究竟是哪一个直接 Flex 项目持有不需要的最小尺寸。

Flex 尺寸算法定义在 [CSS Flexible Box Layout](https://www.w3.org/TR/css-flexbox-1/) 中。

## 练习：响应式图书专题

构建一个能自然变成单栏的双栏专题。能容纳双栏时，图像不得小于 `18rem`；视口比它更窄时，图像仍必须适应视口。

```html
<main class="book-feature">
  <figure class="book-feature__art">
    <img
      src="../../images/07_typography_and_media_01_cover.png"
      alt="Colorful abstract cover for a typography guide"
      width="1200"
      height="675"
    />
  </figure>

  <section class="book-feature__reviews">
    <h1>Typography for resilient interfaces</h1>
    <blockquote>
      “A clear explanation of how content, metrics, and layout work together.”
    </blockquote>
    <button type="button">Read a sample</button>
  </section>
</main>
```

```css
.book-feature {
  display: flex;
  flex-wrap: wrap;
  gap: clamp(1.5rem, 5vw, 4rem);
  align-items: center;
}

.book-feature__art {
  flex: 1 1 18rem;
  min-inline-size: min(18rem, 100%);
  margin: 0;
}

.book-feature__art img {
  display: block;
  inline-size: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}

.book-feature__reviews {
  flex: 2 1 24rem;
  min-inline-size: 0;
}

.book-feature__reviews h1 {
  overflow-wrap: anywhere;
  text-wrap: balance;
}
```

`min-inline-size: min(18rem, 100%)` 会在可能时保住预期图稿宽度，又不会在更窄视口中溢出。
