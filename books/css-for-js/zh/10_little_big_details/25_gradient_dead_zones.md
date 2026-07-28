# 避免渐变中点浑浊

两种鲜艳的端点颜色之间，可能出现灰暗或浑浊的区域。问题不在端点本身，而在于插值路径经过了低彩度颜色。

为了兼容既有 Web 内容，由命名颜色、十六进制、`rgb()` 或 `hsl()` 颜色构成的传统渐变会在伽马编码 sRGB 中插值。在矩形颜色空间里，相距较远的色相之间采用直线路径时，可能穿过低饱和度中心：

![穿过低饱和度中心的色环直线插值路径](../../images/10_little_big_details_25_01_color_wheel_with_a_line_between_both_colors.svg)

基于色相的极坐标空间可以改为沿色环移动，从而保留更多彩度：

![沿鲜艳色相弯曲前进的色环插值路径](../../images/10_little_big_details_25_02_color_wheel_with_a_line_between_both_colors.svg)

## 加入有意选择的中间色

兼容范围较广的做法，是手动选择一种或多种中间颜色：

```css
.vivid-fallback {
  background-image: linear-gradient(
    to right,
    hsl(320deg 85% 55%),
    hsl(20deg 95% 58%) 45%,
    hsl(55deg 95% 55%)
  );
}
```

中间色会主动控制路径，而不是让浏览器直接连接两个端点。需要检查完整渐变，因为过度饱和的中间色也可能形成新的色带。

## 选择插值颜色空间

现代渐变语法可以显式指定插值颜色空间：

```css
.perceptual {
  background-image: linear-gradient(
    in oklab to right,
    oklch(65% 0.24 330),
    oklch(82% 0.2 85)
  );
}

.chroma-preserving {
  background-image: linear-gradient(
    in oklch longer hue to right,
    oklch(65% 0.24 330),
    oklch(82% 0.2 85)
  );
}
```

Oklab 是为更均匀的感知变化设计的矩形空间。Oklch 是极坐标空间，会分别插值明度、彩度和色相。它的色相关键字决定沿色环采用哪条路径：

- `shorter hue` 使用较短圆弧，也是极坐标空间的默认方式。
- `longer hue` 使用较长圆弧。
- `increasing hue` 和 `decreasing hue` 强制采用一个角度方向。

颜色最丰富的路线未必就是正确路线。状态渐变、品牌渐变或数据色阶可能要求经过特定中间色相，或要求明度保持单调变化。

## 提供回退

先写传统声明，再写增强声明。无法解析第二个值的浏览器会保留第一个：

```css
.hero {
  background-image: linear-gradient(
    to right,
    deeppink,
    coral,
    gold
  );
  background-image: linear-gradient(
    in oklch longer hue to right,
    oklch(65% 0.24 330),
    oklch(82% 0.2 85)
  );
}
```

最后还要检查色域与对比度。高彩度中间色可能被映射到显示器可用色域，而视觉漂亮的过渡仍可能在文字后方产生不可读颜色。
