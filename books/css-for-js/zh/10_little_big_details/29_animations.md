# 为裁剪路径制作动画

当结构兼容时，基本 `clip-path` 形状可以插值。对于 `polygon()`，起始与结束状态应包含数量相同、顺序对应的点。

```html
<button class="shape-button" type="button">
  <span class="shape-button__icon" aria-hidden="true"></span>
  <span class="visually-hidden">Play</span>
</button>
```

```css
.shape-button__icon {
  display: block;
  inline-size: 2rem;
  aspect-ratio: 1;
  background: currentColor;
  clip-path: polygon(
    10% 0%,
    90% 50%,
    90% 50%,
    10% 100%
  );
  transition: clip-path 180ms ease-out;
}

.shape-button:hover .shape-button__icon,
.shape-button:focus-visible .shape-button__icon {
  clip-path: polygon(
    0% 0%,
    100% 0%,
    100% 100%,
    0% 100%
  );
}
```

视觉上的三角形仍声明了四个点，只是中间两个位于同一位置。因此，它可以插值成四角正方形，而不必在过渡中增减点。

点的顺序也要保持一致。如果一个多边形按顺时针前进，另一个却在不相关的角之间跳跃，中间形状就可能扭转并穿过自身。

## 关键帧

关键帧可以经过多个兼容轮廓：

```css
@keyframes pulse-shape {
  0%,
  100% {
    clip-path: polygon(50% 0%, 100% 100%, 50% 82%, 0% 100%);
  }

  50% {
    clip-path: polygon(50% 12%, 88% 88%, 50% 100%, 12% 88%);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .status-mark[data-active='true'] {
    animation: pulse-shape 900ms ease-in-out infinite;
  }
}
```

在减少动态效果模式中，应保留有意义的最终形状或状态，但不执行重复插值。状态含义不能只靠移动传达。

## 焦点与点击目标

裁剪后的可见区域可能小于布局盒，外部部分不能作为可靠指针目标。应让语义按钮保持足够大，并裁剪装饰性子元素，而不是可聚焦元素。这样也能避免焦点轮廓被裁成同一个形状。

## 性能

动画裁剪的渲染路径取决于形状、浏览器、硬件、元素尺寸和周围效果。不要把 `will-change: transform` 当成无关的图层提升技巧；这种行为依赖引擎，可能增加内存消耗，却没有改善真实裁剪动画。

如果性能分析表明预先准备确实有帮助，应提示真正变化的属性，并限制其生命周期：

```css
.shape-button__icon {
  will-change: clip-path;
}

@media (prefers-reduced-motion: reduce) {
  .shape-button__icon {
    transition: none;
    will-change: auto;
  }
}
```

对于小图标，`will-change` 可能完全没有必要。应在浏览器性能工具中测量绘制与合成工作；如果涉及很多元素，空闲时移除提示；帧时间不稳定时则优先简化形状或缩短动态效果。
