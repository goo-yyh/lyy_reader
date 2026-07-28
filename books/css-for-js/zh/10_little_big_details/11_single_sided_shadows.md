# 单边阴影

模糊阴影通常会出现在元素四周。`box-shadow` 可选的扩展半径可以在应用模糊之前收缩阴影，再通过偏移只把某一部分移入可见区域。

完整参数顺序是：

```text
box-shadow: x-offset y-offset blur-radius spread-radius color
```

正扩展值会放大阴影形状，负扩展值会缩小它：

```css
.expanded {
  box-shadow: 0 0 0 0.5rem hsl(220deg 20% 20% / 0.2);
}

.contracted {
  box-shadow: 0 0 0 -0.5rem hsl(220deg 20% 20% / 0.2);
}
```

## 只露出一条边

先使用接近模糊半径的负扩展值，再把剩余阴影移向需要显示的边：

```html
<article class="raised-edge">
  <h2>Single lower edge</h2>
  <p>The upper and side shadows are contracted out of view.</p>
</article>

<style>
  .raised-edge {
    --blur: 0.75rem;
    --spread: calc(-1 * var(--blur));
    --offset-y: 0.9rem;

    max-inline-size: 24rem;
    padding: 1.25rem;
    border-radius: 0.75rem;
    background: white;
    box-shadow:
      0 var(--offset-y) var(--blur) var(--spread)
      hsl(220deg 30% 15% / 0.35);
  }
</style>
```

负扩展并不是把阴影真正裁成单边，而是缩小阴影源形状；偏移决定哪一部分仍然可见。具体平衡会受到元素尺寸、圆角、模糊半径和背景的共同影响。

如果只想露出右边，可以改用水平偏移：

```css
.right-edge {
  box-shadow:
    0.9rem 0 0.75rem -0.75rem
    hsl(220deg 30% 15% / 0.35);
}
```

阴影偏移采用物理坐标。如果目标一侧具有“行内末端”一类语义，应为不同书写方向提供相应令牌或规则。

`drop-shadow()` 滤镜没有扩展参数，因此这种收缩技巧只适用于 `box-shadow`。如果阴影必须跟随非矩形内容的 Alpha 轮廓，则应改用 `drop-shadow()`。
