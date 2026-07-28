# 渐变基础

CSS 渐变属于生成图像。凡是接受 `<image>` 值的位置都可以使用它，包括 `background-image`、mask、通过 `border-image` 创建的边框，以及支持图像的列表标记等。

三个核心家族描述不同几何关系：

- `linear-gradient()` 沿直线改变颜色。
- `radial-gradient()` 从中心向外，以圆或椭圆改变颜色。
- `conic-gradient()` 围绕中心角度改变颜色。

```css
.samples {
  --start: hsl(250deg 90% 60%);
  --end: hsl(330deg 90% 60%);
}

.linear {
  background: linear-gradient(135deg, var(--start), var(--end));
}

.radial {
  background: radial-gradient(circle at 30% 25%, var(--end), var(--start));
}

.conic {
  background: conic-gradient(from -45deg, var(--start), var(--end), var(--start));
}
```

渐变没有自己的固有尺寸，而是根据所在绘制区域生成。因此，除非明确长度或 background sizing 对它进行约束，否则元素尺寸变化也会改变渐变坐标系统。

## 色标、过渡与硬边

色标会把颜色与位置配对：

```css
.banner {
  background: linear-gradient(
    to right,
    navy 0 25%,
    rebeccapurple 25% 70%,
    hotpink 70% 100%
  );
}
```

相邻颜色使用同一边界会产生硬边；色标之间留出距离则会产生插值过渡。增加中间色标还可以塑造过渡在视觉上的缓动。

重复渐变函数会平铺已定义区间：

```css
.stripes {
  background: repeating-linear-gradient(
    135deg,
    hsl(220deg 25% 18%) 0 0.75rem,
    hsl(220deg 25% 24%) 0.75rem 1.5rem
  );
}
```

## 颜色插值

渐变中间颜色会在某个颜色空间中计算，并不只是“两个可见颜色各取一半”。现代渐变语法可以明确请求颜色空间：

```css
.vivid {
  background: linear-gradient(
    in oklch,
    oklch(65% 0.25 25deg),
    oklch(70% 0.2 300deg)
  );
}
```

当端点之间的路径很重要时，应有意识地选择颜色空间；如果产品浏览器目标需要，则提供更简单的回退。

渐变属于视觉绘制，而不是内容。纯装饰渐变不需要替代文字，但覆盖其上的文字必须在整个渲染区域和每种响应式状态下保持足够对比度。
