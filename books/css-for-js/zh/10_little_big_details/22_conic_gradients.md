# 锥形渐变

`conic-gradient()` 会让颜色围绕中心点旋转。色标位置描述的是围绕该点的角度，而不是沿直线或半径的距离，因此锥形渐变适合制作色环、分段圆环和扇形光束。

## 基本语法

可选前导部分遵循下面的顺序：

```text
from <angle> at <position>
```

```html
<div class="wheel" aria-hidden="true"></div>

<style>
  .wheel {
    inline-size: 12rem;
    aspect-ratio: 1;
    border-radius: 50%;
    background-image: conic-gradient(
      from 45deg at 50% 50%,
      deeppink,
      gold,
      turquoise,
      slateblue,
      deeppink
    );
  }
</style>
```

`from 45deg` 会旋转零度接缝，`at 50% 50%` 则把中心放在正中间。

## 控制接缝

最后一种颜色会在零度接缝处与第一种颜色相遇。如果两者不同，接缝就会突然跳变。把起始颜色在末尾重复一次，可以得到连续混合：

```css
.smooth-wheel {
  background-image: conic-gradient(
    deeppink,
    coral,
    gold,
    coral,
    deeppink
  );
}
```

如果希望每条边界都保持清晰，可以为相邻颜色设置首尾相接的范围：

```css
.segments {
  border-radius: 50%;
  background-image: conic-gradient(
    deeppink 0% 33.333%,
    gold 33.333% 66.667%,
    slateblue 66.667% 100%
  );
}
```

如果这些分段表示数据，渐变只是一种视觉呈现。应同时用文字、表格或带无障碍语义的 SVG 提供数值，不能只依赖彩色扇区。

## 练习：匹配两个原点

重现下面目标中的方向与中心位置：

![从底部中心以九十度为起点的锥形渐变](../../images/10_little_big_details_22_01_conic_gradient_goal_1.png)

![从右侧附近以二百七十度为起点的锥形渐变](../../images/10_little_big_details_22_02_conic_gradient_goal_2.png)

### 解答

```css
.first-target {
  background-image: conic-gradient(
    from 90deg at 50% 100%,
    deeppink,
    gold,
    slateblue,
    deeppink
  );
}

.second-target {
  background-image: conic-gradient(
    from 270deg at 100% 25%,
    deeppink,
    gold,
    slateblue,
    deeppink
  );
}
```

修改 `from` 会旋转颜色序列，但不会移动中心；修改 `at` 之后的位置会移动中心本身，因此一部分圆周可能落到元素外部。
