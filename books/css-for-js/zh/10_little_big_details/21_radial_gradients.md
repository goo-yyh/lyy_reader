# 径向渐变

`radial-gradient()` 从一个中心点开始，以同心圆或同心椭圆向外扩展。它与其他 CSS 渐变一样接受色标，并生成一幅图像。

## 形状、尺寸与位置

第一个逗号之前的前导部分可以指定：

- `circle` 或 `ellipse`；
- `closest-side`、`farthest-corner` 或明确半径等尺寸；
- 以及 `at` 关键字之后的中心位置。

```html
<div class="spotlight" aria-hidden="true"></div>

<style>
  .spotlight {
    inline-size: min(28rem, 100%);
    aspect-ratio: 16 / 9;
    background-image: radial-gradient(
      circle 8rem at 30% 35%,
      hsl(48deg 100% 92%) 0%,
      hsl(42deg 100% 65%) 35%,
      hsl(260deg 55% 28%) 100%
    );
  }
</style>
```

该示例创建一个半径为 `8rem` 的圆，圆心位于 `30% 35%`。百分比相对于渐变盒计算。

## 圆形与椭圆

未指定形状时，默认值是椭圆，适合填满矩形表面：

```css
.soft-vignette {
  background-image: radial-gradient(
    ellipse at center,
    transparent 45%,
    hsl(220deg 30% 10% / 0.75) 100%
  );
}
```

如果水平和垂直半径必须相等，则使用 `circle`：

```css
.sunset {
  background-image: radial-gradient(
    circle at 50% 100%,
    white 0%,
    yellow 8%,
    gold 18%,
    coral 32%,
    skyblue 70%
  );
}
```

这里的中心位于底边中点，因此颜色会向上、向外辐射。

## 控制结束形状

尺寸关键字说明最终渐变形状延伸到哪里：

```css
.near-edge {
  background: radial-gradient(
    circle closest-side at 25% 40%,
    white,
    royalblue
  );
}

.far-corner {
  background: radial-gradient(
    circle farthest-corner at 25% 40%,
    white,
    royalblue
  );
}
```

`closest-side` 延伸到盒子最近的边，`farthest-corner` 延伸到最远的角。两个组件必须精确一致时，明确尺寸更合适；需要自然适应尺寸变化时，关键字更方便。

多个径向渐变可以用逗号分层，形成高光、圆点或光照效果。要记住，背景列表中最先写出的图像绘制在最上层。
