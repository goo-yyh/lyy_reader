# 宽度算法

普通块看起来经常会填满包含块，但它的初始 `width` 是 `auto`，而不是 `100%`。

加入外边距后，这个区别就很明显：

```html
<style>
  h1 {
    width: 100%;
    margin-inline: 16px;
    background: chartreuse;
  }
</style>

<h1>Hello World</h1>
```

在横排书写模式中，常规流普通块的实际宽度受到一条类似下面的等式约束：

```text
margin-left + border-left + padding-left + width
+ padding-right + border-right + margin-right
= containing block width
```

使用 `width: auto` 时，布局算法会根据剩余空间求解宽度。使用 `width: 100%` 时，宽度先根据包含块解析，再在外侧加上两个 16px 外边距，所以外部盒会溢出 32px。`box-sizing: border-box` 可以把内边距和边框包含到百分比尺寸中，但外边距始终位于尺寸之外。

`auto` 的行为取决于布局上下文。对于常规流中的非替换块，它通常会产生适应可用空间的行内尺寸；它并不意味着在所有场景中都等于“100%”。

`width` 是物理属性。对应的逻辑属性是 `inline-size`：在横排书写模式中映射为宽度，在竖排模式中映射为高度。

## 外在尺寸与内在尺寸

固定长度或百分比主要属于**外在尺寸**：它根据包含块等外部约束确定盒子大小。

内在尺寸则从盒子的内容出发。CSS 提供了三个很有用的尺寸关键字。

### `min-content`

`min-content` 使用内容在避免可避免溢出的前提下能够取得的最小行内尺寸。文本会在每个可用的软换行机会处换行：

```html
<style>
  h2 {
    width: min-content;
    background: fuchsia;
  }
</style>

<h2>This heading becomes very narrow</h2>
```

结果通常接近最长不可断片段的宽度。因此，一段很长的 URL 或标识符可能让 `min-content` 比预期更宽。`overflow-wrap`、`hyphens` 等属性会改变可用换行机会，也就会改变内在尺寸。

### `max-content`

`max-content` 使用内容在不发生软换行时偏好的行内尺寸：

```html
<style>
  h2 {
    width: max-content;
    background: mediumspringgreen;
  }
</style>

<h2>This heading stays on one line whenever the text itself allows it</h2>
```

盒子不会只因为容器更窄就主动收缩，因此可能溢出。它很适合较短标签或尺寸测量，却不适合作为任意内容的唯一尺寸规则。

### `fit-content`

`fit-content` 会在尊重可用空间的同时选择由内容决定的尺寸。其概念公式是：

```text
min(max-content, max(min-content, stretch-fit))
```

换成直白语言就是：

- 不小于 `min-content`。
- 内容需要空间时，优先采用可用的伸展尺寸。
- 不大于 `max-content`。

```html
<style>
  h2 {
    box-sizing: border-box;
    width: fit-content;
    max-width: 100%;
    padding: 0.5rem;
    background: peachpuff;
  }
</style>

<h2>Short</h2>
<h2>A heading that can wrap when its container becomes narrow</h2>
```

内容较短时，背景会像 `max-content` 一样贴合文字；内容较长时，盒子只增长到可用宽度，文字随之换行。如果最小内在尺寸本身就大于可用空间，仍然可能发生溢出。

[`fit-content` 属性文档](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/fit-content) 给出了正式公式，并说明了尺寸关键字与相关函数之间的区别。

## 替换元素拥有自然尺寸

图片、视频等替换元素可以提供自然宽度、自然高度和宽高比：

```css
img {
  display: block;
  max-inline-size: 100%;
  block-size: auto;
}
```

宽度为 auto 时，图片可以使用自然尺寸。`max-inline-size: 100%` 防止它比容器更宽，`block-size: auto` 则在行内尺寸受限时保留内在宽高比。

## 最小与最大约束

`min-width`、`max-width` 或对应的逻辑属性可以约束偏好尺寸：

```html
<style>
  .panel {
    inline-size: 50%;
    min-inline-size: 12rem;
    max-inline-size: 24rem;
    margin-inline: auto;
    border: 2px solid hotpink;
  }
</style>

<div class="panel">Resizable content</div>
```

面板以包含块的一半为目标，不会窄于 12rem，也不会宽于 24rem。

约束发生冲突时：

1. 最小尺寸会覆盖偏好尺寸。
2. 最大尺寸也会覆盖偏好尺寸。
3. 如果最小尺寸大于最大尺寸，最小尺寸胜出。

借助这些约束，组件可以把流体尺寸和可读范围结合起来，而不必假设唯一的视口或内容长度。

## 练习

假设一个标题具有：

- 160px 的 `min-content` 宽度
- 620px 的 `max-content` 宽度
- 480px 的可用伸展空间

下面每条声明分别请求多大的实际宽度？

```css
.a {
  width: min-content;
}

.b {
  width: max-content;
}

.c {
  width: fit-content;
}
```

### 解答

- `.a` 请求 160px。
- `.b` 请求 620px，因此会溢出 480px 的可用空间。
- `.c` 请求 480px，即 `min(620, max(160, 480))`。

padding、border、`box-sizing` 以及 min/max 约束还会继续影响最终外部尺寸，但内在宽度选择就是以上结果。
