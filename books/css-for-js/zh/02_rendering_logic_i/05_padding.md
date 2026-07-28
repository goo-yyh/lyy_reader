# 内边距

内边距是元素内容与边框之间的空间。它属于元素自己的盒子，因此会扩大可点击区域和背景绘制区域：

```css
.button {
  padding: 12px 20px;
  background-color: tomato;
}
```

默认情况下，背景会绘制到内边距中，并延伸到边框下方。因此，padding 很适合给按钮、卡片或输入框内部的文字留出呼吸空间。margin 的职责不同：它用于把整个盒子与相邻盒子分开。

可以按物理方向设置内边距：

```css
.physical {
  padding-top: 20px;
  padding-right: 32px;
  padding-bottom: 40px;
  padding-left: 16px;
}
```

也可以按相对于内容流的方向设置：

```css
.logical {
  padding-block-start: 20px;
  padding-inline-end: 32px;
  padding-block-end: 40px;
  padding-inline-start: 16px;
}
```

当 `direction` 或 `writing-mode` 改变时，逻辑属性仍会保持间距与阅读方向之间的关系。

## 选择单位

padding 接受非负长度和百分比。常见选择包括：

- `px`：保持稳定的 CSS 像素距离
- `rem`：随根元素字号变化
- `em`：随组件自身字号变化
- `%`：随包含块的行内尺寸变化

没有哪一种单位在所有场景中都天然更无障碍或更正确。浏览器页面缩放会缩放 CSS 像素；用户字号偏好则会直接影响 `rem`，通常也会影响 `em`。应根据间距需要响应的因素选择单位，并测试文字缩放、页面缩放、窄屏以及较长的翻译文本。

使用 `em` 的按钮可以让内边距随标签文字一起缩放：

```css
.button {
  font-size: 1rem;
  padding-block: 0.65em;
  padding-inline: 1em;
}

.button.large {
  font-size: 1.25rem;
}
```

大号变体无需重复间距值，就能同时得到更大的文字和按比例扩大的内边距。

### 百分比内边距

百分比 padding 有一条重要规则：四个方向的百分比都根据包含块的**行内尺寸**解析。在常见的横排书写模式中，这个尺寸就是宽度——即使设置的是 `padding-top` 或 `padding-bottom`。

```html
<style>
  .container {
    inline-size: 400px;
  }

  .box {
    padding-block-start: 25%;
    border: 2px solid;
  }
</style>

<div class="container">
  <div class="box"></div>
</div>
```

块起点内边距是 100px，因为它等于容器 400px 行内尺寸的 25%。容器尺寸改变后，这个内边距也会改变。

过去，人们曾利用这条规则制造固定宽高比；如今用 `aspect-ratio` 表达意图更加直接：

```css
.thumbnail {
  aspect-ratio: 16 / 9;
}
```

## 简写语法

`padding` 简写可以接受一到四个值：

```css
.one-value {
  /* all four sides */
  padding: 16px;
}

.two-values {
  /* top/bottom | left/right */
  padding: 16px 24px;
}

.three-values {
  /* top | left/right | bottom */
  padding: 12px 24px 20px;
}

.four-values {
  /* top | right | bottom | left */
  padding: 8px 16px 24px 32px;
}
```

有四个值时，从顶部开始按顺时针方向依次应用。

![Illustration of a clock with labeled physical directions.](../../images/02_rendering_logic_i_05_01_illustration_of_a_clock_with_labeled_cardinal_directions.png)

逻辑简写不需要记忆时钟顺序：

```css
.logical-card {
  /* block-start | block-end */
  padding-block: 12px 20px;

  /* inline-start | inline-end */
  padding-inline: 16px 24px;
}
```

padding 不能为负数，`auto` 也不是合法的 padding 值。

## 简写会重置所有长写属性

一条简写声明会写入它包含的所有属性，即使源码中没有逐边列出：

```css
.box {
  padding: 48px;
  padding-block-end: 0;
}
```

第二条声明只改变块结束侧。交换声明顺序，结果就不同了：

```css
.box {
  padding-block-end: 0;
  padding: 48px;
}
```

此时，后面的简写会把四边都重置为 48px，块结束侧也不例外。同样的原则还适用于 `margin`、`border`、`background` 等简写。

## 练习

判断横排书写模式下最终的内边距：

```css
.card {
  padding-block: 12px 20px;
  padding-inline: 1rem 2rem;
  padding: 24px;
  padding-inline-end: 0;
}
```

从左向右和从右向左的文字会有什么不同？

### 解答

后面的 `padding: 24px` 会重置四个方向，因此前两条声明不再影响结果。

在从左向右的文字中，行内结束侧是右边。按上、右、下、左的顺序，最终物理值是 `24px 0 24px 24px`。

在从右向左的文字中，行内结束侧是左边。最终物理值是 `24px 24px 24px 0`。
