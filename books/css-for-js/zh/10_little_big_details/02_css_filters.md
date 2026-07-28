# CSS 滤镜

`filter` 属性会在元素及其后代完成渲染后，对结果应用一个或多个图形操作。常用函数包括 `blur()`、`brightness()`、`contrast()`、`grayscale()`、`hue-rotate()`、`opacity()`、`saturate()`、`sepia()` 和 `drop-shadow()`。

```css
.thumbnail {
  filter: saturate(1.15) contrast(1.05);
}
```

多个函数从左到右依次计算，因此顺序可能改变结果：

```css
.first {
  filter: brightness(1.4) contrast(0.8);
}

.second {
  filter: contrast(0.8) brightness(1.4);
}
```

不需要滤镜时，计算值为 `none`。如果要在有滤镜和无滤镜状态之间稳定过渡，应在两端声明彼此兼容的函数，而不是突然增加或删除不同函数：

```css
.card {
  filter: brightness(1) saturate(1);
  transition: filter 180ms ease-out;
}

.card:hover {
  filter: brightness(1.08) saturate(1.15);
}

@media (prefers-reduced-motion: reduce) {
  .card {
    transition: none;
  }
}
```

滤镜改变的是元素合成后的视觉结果，不会改变布局几何或底层内容。被模糊的秘密仍然存在于 DOM 中；看似透明的控件也依然可以交互，除非另行修改其行为。

覆盖大面积视口的滤镜和较大的模糊半径可能带来高昂的重绘成本。应在有代表性的设备上用真实内容测试，尽量缩小滤镜作用区域，也不要因为可能启用合成加速就认定所有滤镜都很便宜。

`filter` 与 `backdrop-filter` 的作用对象不同：前者处理元素及其后代，后者处理透过该元素可见的后方像素。
