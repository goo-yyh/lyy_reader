# 组合裁剪与阴影

把 `clip-path` 和 `filter: drop-shadow()` 应用到同一个元素时，经常看不到外部阴影。在渲染管线中，过滤后的结果随后还会被裁剪，因此裁剪路径之外的阴影会被移除。

应把裁剪放在子元素上，把滤镜放在不受裁剪的包装器上：

```html
<div class="shape-shadow">
  <div class="ticket">
    <h2>Admit one</h2>
  </div>
</div>
```

```css
.shape-shadow {
  display: inline-block;
  filter: drop-shadow(
    0 0.75rem 1rem hsl(220deg 40% 10% / 0.3)
  );
}

.ticket {
  padding: 2rem;
  color: white;
  background: rebeccapurple;
  clip-path: polygon(
    0.75rem 0,
    calc(100% - 0.75rem) 0,
    100% 0.75rem,
    100% calc(100% - 0.75rem),
    calc(100% - 0.75rem) 100%,
    0.75rem 100%,
    0 calc(100% - 0.75rem),
    0 0.75rem
  );
}
```

子元素生成被裁剪的轮廓，父元素的 `drop-shadow()` 会看到这份渲染轮廓，再在外部添加贴合形状的阴影。

包装器上的 `box-shadow` 会跟随它的矩形盒子，而不是裁剪后的票券。只有目标本来就是矩形阴影时才应使用它。

## 常见故障

- 带 `overflow: hidden`、`overflow: clip`、mask 或其他裁剪的祖先，仍可能截断父元素阴影。
- Filter 会创建层叠上下文，因此后代 `z-index` 不再直接与外部兄弟元素竞争。
- 包装器的布局盒仍是矩形；裁剪和滤镜不会让周围内容沿可见多边形环绕。
- 大面积、带动画的滤镜可能增加合成成本。

包装器应保持尽可能小，为模糊预留足够绘制空间，并在真实层叠与 overflow 上下文中测试组件。
