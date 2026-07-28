# 用滤镜处理颜色

颜色滤镜函数会转换元素中每一个已渲染像素，包括文字、边框、背景、图片和后代元素。因此，它们适合改变整个元素的状态；如果只需要修改一个 CSS 颜色，作用范围就可能过大。

## 核心函数

- `brightness(1)` 保持原亮度，小于或大于 `1` 的值会让结果变暗或变亮。
- `contrast(1)` 保持原对比度。
- `saturate(1)` 保持原饱和度，而 `grayscale(1)` 会移除全部颜色。
- `hue-rotate(60deg)` 会让色相沿色环旋转。
- `sepia(1)` 会应用完整的棕褐色转换。

```css
.muted-preview {
  filter: brightness(0.95) contrast(1.08) saturate(0.7);
}
```

对于其中多数函数，百分比和数值是等价的：`120%` 等同于 `1.2`。但并非所有函数都能互换这两种写法，应检查所用函数的具体语法。

## 交互状态

滤镜可以同时调整渐变、图片和文字，而不必分别重建每一种颜色：

```html
<button class="action" type="button">Save changes</button>

<style>
  .action {
    padding: 0.75rem 1rem;
    border: 0;
    border-radius: 0.5rem;
    color: white;
    background: linear-gradient(135deg, rebeccapurple, deeppink);
    filter: brightness(1) saturate(1);
    transition: filter 160ms ease-out;
  }

  .action:is(:hover, :focus-visible) {
    filter: brightness(1.12) saturate(1.08);
  }

  .action:active {
    filter: brightness(0.9) saturate(1);
  }

  @media (prefers-reduced-motion: reduce) {
    .action {
      transition: none;
    }
  }
</style>
```

必须保留清晰的键盘焦点指示。仅改变亮度很容易被忽略，也未必满足焦点外观要求。

## 色相旋转

`hue-rotate()` 会移动每个像素的色相，同时保持 Alpha 通道不变。`60deg` 表示沿色环旋转六十度：

![展示六十度色相旋转的色环](../../images/10_little_big_details_03_01_color_wheel_showing_a_60_degree_increase.png)

该操作基于颜色矩阵，因此结果并不完全等同于直接选择新的 HSL 色相。复杂图稿还可能包含肤色、品牌色或状态色，这些颜色不应一起旋转。应把它用于可控的装饰资源，并检查完整结果，不要假定每个像素转换后仍能保持原意。

颜色滤镜不能代替无障碍测试。它可能降低对比度，或抹去用户依赖的差异，因此要检查每一种交互状态，也不能只靠滤镜后的颜色传达状态。
