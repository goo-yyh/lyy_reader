# 使用 `clip-path` 裁剪

`clip-path` 定义元素哪些部分可以绘制。裁剪区域之外的像素会被隐藏，但元素仍保留原来的布局盒。

一个三角形可以由三个点描述：

```css
.triangle {
  inline-size: 12rem;
  aspect-ratio: 1;
  background: linear-gradient(135deg, coral, rebeccapurple);
  clip-path: polygon(
    50% 0%,
    100% 100%,
    0% 100%
  );
}
```

对于 CSS 盒上的基本形状，百分比通常在所选参考盒中计算。`0% 0%` 是左上角，`100% 100%` 是右下角。多边形会按声明顺序连接各点，最后一个点再连回第一个点。

## 基本形状

应选择最直接表达目标形状的函数：

```css
.avatar {
  clip-path: circle(50% at 50% 50%);
}

.spotlight {
  clip-path: ellipse(45% 35% at 50% 45%);
}

.cut-corners {
  clip-path: polygon(
    1rem 0,
    calc(100% - 1rem) 0,
    100% 1rem,
    100% calc(100% - 1rem),
    calc(100% - 1rem) 100%,
    1rem 100%,
    0 calc(100% - 1rem),
    0 1rem
  );
}

.cropped {
  clip-path: inset(1rem round 0.75rem);
}
```

`circle()`、`ellipse()`、`polygon()` 和 `inset()` 可以覆盖许多界面形状。SVG 裁剪引用和基于路径的形状适合更复杂的图形，但会引入新的坐标系统和兼容面，需要单独测试。

## 布局、命中测试与语义

裁剪改变的是绘制，而不是文档流。周围布局仍由未裁剪的盒子决定：

```css
.badge {
  inline-size: 10rem;
  block-size: 10rem;
  clip-path: circle(40%);
}
```

这个徽章仍占据 10×10rem 的布局盒。指针命中测试受裁剪区域限制，因此不可见的四角不能作为可靠点击目标。

裁剪不是语义隐藏机制。视觉上被裁掉的文字仍可能存在于无障碍树、搜索和复制行为中。不要用它隐藏本应不可用的内容。还要测试键盘焦点指示器：轮廓或阴影可能与控件一起被裁掉。

## 动画

兼容的形状可以插值：

```css
.menu-icon {
  clip-path: polygon(
    0 15%,
    100% 15%,
    100% 85%,
    0 85%
  );
  transition: clip-path 200ms ease-out;
}

.menu-icon[data-state='open'] {
  clip-path: polygon(
    15% 0,
    100% 85%,
    85% 100%,
    0 15%
  );
}
```

为了得到可预测的插值，两个多边形应包含数量相同且顺序对应的点。如果形状变化幅度很大或非常抢眼，还要尊重减少动态效果的偏好。

## 渐进增强

先提供可用矩形，再应用装饰性裁剪：

```css
.feature-image {
  border-radius: 1rem;
}

@supports (clip-path: polygon(0 0, 100% 0, 100% 100%)) {
  .feature-image {
    border-radius: 0;
    clip-path: polygon(0 0, 100% 8%, 92% 100%, 6% 92%);
  }
}
```

[MDN 的 `clip-path` 参考](https://developer.mozilla.org/en-US/docs/Web/CSS/clip-path)记录了参考盒、基本形状语法、SVG 来源和当前兼容性细节。
