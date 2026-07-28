# 边框半径

`border-radius` 会用四分之一椭圆圆化每个角。一个角可以拥有不同的水平和垂直半径：

```html
<article class="card"></article>

<style>
  .card {
    inline-size: 18rem;
    block-size: 9rem;
    background: white;
    border-start-start-radius: 2.5rem 1.25rem;
  }
</style>
```

![作为椭圆一部分的圆角示意图](../../images/10_little_big_details_06_01_the_above_playground_with_a_visual_ellipse_to_show_the_corner.svg)

第一个半径沿水平轴延伸，第二个沿垂直轴延伸。`2rem` 这样的单值会同时提供两者。

## 百分比

水平百分比相对于盒子宽度解析，垂直百分比则相对于高度解析。因此，在非正方形盒子上，相同百分比会产生椭圆而不是圆：

```css
.portrait {
  inline-size: 18rem;
  block-size: 9rem;
  border-radius: 50%;
}
```

当值为 `50%` 时，水平直径跨越整个宽度，垂直直径跨越整个高度，最终形成完整椭圆。

![百分之五十圆角半径把长方形变成椭圆](../../images/10_little_big_details_06_04_the_above_playground_with_a_visual_ellipse_to_show_the_corner.svg)

结果必须是圆时，应使用正方形宽高比：

```css
.avatar {
  inline-size: 8rem;
  aspect-ratio: 1;
  border-radius: 50%;
}
```

对于长度会随标签变化的胶囊形元素，使用大于短边的半径：

```css
.pill {
  padding: 0.5rem 1rem;
  border-radius: 100vmax;
}
```

如果相邻半径会互相重叠，浏览器会按比例缩小它们。正因为存在这种归一化，极大数值也能安全解析为可能的最大圆角端部。

## 简写语法

不使用斜杠时，一到四个值会按与 margin 相同的扩展规则顺时针分配给四角：

```css
.box {
  /* top-left, top-right, bottom-right, bottom-left */
  border-radius: 1rem 2rem 3rem 4rem;
}
```

斜杠会把水平半径与垂直半径分开：

```css
.blob {
  border-radius:
    45% 55% 35% 65%
    /
    60% 35% 65% 40%;
}
```

斜杠两侧的四个值都从左上角开始顺时针排列。这套完整语法可以创建有机形状，但应保持为装饰；关键内容或点击目标不能依赖不可预测的轮廓。

逻辑角属性可以适配书写模式：

```css
.callout {
  border-start-start-radius: 1rem;
  border-start-end-radius: 1rem;
}
```

只有当“左上角”确实属于图形本身，而不是阅读方向时，才应使用物理角属性。

## 裁剪后代

圆角会裁剪元素自身的背景和边框，但发生 overflow 的后代仍可能绘制到圆角之外。组件确实需要这一边界时，应明确裁剪：

```css
.media-card {
  border-radius: 1rem;
  overflow: clip;
}

.media-card img {
  display: block;
  inline-size: 100%;
}
```

裁剪也可能截断阴影、焦点环、popover 和定位后代。应把它应用到真正拥有视觉裁切的最小包装器，而不是自动应用到每个圆角容器。

测试大号文字、长标签、不同书写模式和嵌套背景。最可靠的圆角，是能够保留组件内容与交互边界的最简单取值。
