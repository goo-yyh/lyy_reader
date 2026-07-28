# CSS Transform

Transform 会在正常布局完成定位后，改变元素的坐标系。它可以移动、旋转、缩放或倾斜渲染出来的盒子，而不会要求周围内容重新布局。

```css
.card {
  transform: translateY(-8px) rotate(-2deg) scale(1.03);
}
```

元素占据的布局位置仍然不变。这让 transform 很适合制作动效，但也意味着放大的元素可能覆盖相邻内容。

## Transform 函数

### 位移

`translateX`、`translateY` 和 `translate` 用来移动渲染后的元素。长度使用常规 CSS 单位。百分比位移相对于元素自己的 transform 参考盒，而不是父元素：

```css
.popover {
  left: 50%;
  transform: translateX(-50%);
}
```

`left` 先把浮层的布局位置移到父元素中点，transform 再把它向左移动自身宽度的一半。

### 缩放

`scale` 围绕 transform 原点改变元素的渲染尺寸：

```css
.thumbnail {
  transform: scale(0.92);
}
```

负缩放值会沿对应轴镜像。缩放为零会让渲染平面完全收起，也可能让插值或指针行为变得意外，因此动画端点通常更适合使用一个很小的正值。

文本和边框会作为变换结果的一部分被光栅化。大幅缩放可能暴露模糊或像素取整问题；如果文字清晰度很重要，应让原始渲染尺寸接近最终尺寸。

### 旋转与倾斜

旋转可以使用 `deg`、`rad` 或 `turn` 等角度单位：

```css
.dial {
  transform: rotate(0.125turn);
}
```

`skewX` 和 `skewY` 会剪切坐标系。倾斜适合装饰性表面，但也会扭曲文字。可以给外层添加倾斜，再给子元素添加反向倾斜，从而保持文字可读：

```css
.label {
  transform: skewX(-12deg);
}

.label > span {
  display: inline-block;
  transform: skewX(12deg);
}
```

## 顺序与组合

一组 transform 函数最终会组合成一个矩阵。交换函数顺序可能改变视觉结果，因为后续运算会使用已经变换过的坐标系：

```css
.first {
  transform: translateX(80px) rotate(30deg);
}

.second {
  transform: rotate(30deg) translateX(80px);
}
```

这两个元素不会停在同一点。如果不同状态需要分别控制位移、旋转和缩放，独立属性可以减少相互覆盖：

```css
.chip {
  translate: 0 0;
  rotate: 0deg;
  scale: 1;
}

.chip[data-selected='true'] {
  translate: 0 -4px;
  scale: 1.04;
}
```

独立属性和 `transform` 属性之间仍然存在规定好的组合顺序。混合两种写法时，应检查最终的计算后 transform。

## Transform 原点与参考盒

`transform-origin` 选择旋转和缩放围绕的点：

```css
.door {
  transform-origin: left center;
  transform: rotateY(-18deg);
}
```

默认原点是参考盒中心。`transform-box` 控制使用哪个盒作为参考，这对 SVG 尤其重要：

```css
.svg-icon {
  transform-box: fill-box;
  transform-origin: center;
}
```

SVG transform 在历史上存在一些浏览器差异。应测试实际 SVG 结构；如果变换承担关键含义，还要保留可见的未变换后备状态。

## 布局、堆叠与包含块

非 `none` 的 transform 会创建堆叠上下文。它还可能建立定位后代使用的包含块，包括 `position: fixed` 的后代。因此，一个本应固定在视口上的子元素，可能会改为依附变换后的祖先。

Transform 会影响命中测试：可点击区域会跟随渲染后的元素。如果同一个元素既监听 `:hover` 又移动到指针之外，就可能产生闪烁。应保持交互命中区域静止，只变换它的子元素。

非替换行内盒不能可靠地作为独立盒参与 transform。需要变换一段行内文字时，应使用 `inline-block` 或其他布局模式。

## 练习

创建一个按钮：鼠标悬停或键盘聚焦时，按钮表面向上移动 `4px` 并旋转 `-1deg`。命中区域不能移动；请求减弱动态效果的用户应立即看到状态变化。

## 解答

```html
<button class="lift-button">
  <span class="lift-button__surface">Save changes</span>
</button>
```

```css
.lift-button {
  padding: 0;
  border: 0;
  border-radius: 0.75rem;
  background: #17324d;
  cursor: pointer;
}

.lift-button__surface {
  display: block;
  padding: 0.75rem 1rem;
  border-radius: inherit;
  color: white;
  background: #2867a3;
  transform: translateY(0) rotate(0);
  transition: transform 180ms ease-out;
}

.lift-button:is(:hover, :focus-visible) .lift-button__surface {
  transform: translateY(-4px) rotate(-1deg);
}

.lift-button:focus-visible {
  outline: 3px solid #ffbf47;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .lift-button__surface {
    transition-duration: 0.01ms;
  }
}
```

按钮本身提供稳定的指针和焦点区域，只有内部表面发生移动，因此悬停条件不会因为动画而自行失效。
