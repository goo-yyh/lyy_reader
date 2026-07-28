# 推导流体排版公式

可以从两个设计点推导流体公式：

- 视口宽度为 `20rem` 时，标题应为 `2rem`；
- 视口宽度为 `80rem` 时，标题应为 `4rem`。

把首选字号看成一条直线：

```text
font size = intercept + slope × viewport width
```

## 第一步：计算斜率

```text
slope = (4rem - 2rem) / (80rem - 20rem)
      = 2 / 60
      = 0.033333
```

因为 `1vw` 是视口宽度的 1%，所以把斜率乘以 100 即可得到视口系数：

```text
viewport coefficient = 0.033333 × 100 = 3.333vw
```

## 第二步：计算截距

代入最小设计点：

```text
intercept = 2rem - 0.033333 × 20rem
          = 1.333rem
```

## 第三步：加上边界

```css
.heading {
  font-size: clamp(
    2rem,
    1.333rem + 3.333vw,
    4rem
  );
}
```

视口为 `20rem` 时，首选表达式约等于 `2rem`；视口为 `80rem` 时，约等于 `4rem`。超出这段区间后，`clamp()` 会保持相应边界。

## 可复用计算

设最小字号为 `Fmin`，最大字号为 `Fmax`，最小视口为 `Wmin`，最大视口为 `Wmax`：

```text
slope = (Fmax - Fmin) / (Wmax - Wmin)
vw coefficient = slope × 100
intercept = Fmin - slope × Wmin
```

四个设计值要使用一致单位。`rem` 很方便，因为它能让字号、阈值和截距一起响应用户的初始字号。

除非经过仔细测试，否则应避免负的字体相对截距。`10vw - 2rem` 这样的表达式会在用户增大默认字号时反而变小，完全逆转预期关系。最小边界或许能防止文字小到无法阅读，但使用正的相对项更容易理解。

## 练习

创建一个公式，让字号从 `24rem` 视口下的 `1.5rem` 平滑增长到 `72rem` 视口下的 `3rem`。

### 解法

```text
slope = (3 - 1.5) / (72 - 24) = 0.03125
vw coefficient = 3.125vw
intercept = 1.5 - 0.03125 × 24 = 0.75rem
```

```css
.exercise-heading {
  font-size: clamp(
    1.5rem,
    0.75rem + 3.125vw,
    3rem
  );
}
```

只做足以提高可维护性的舍入，随后检查两个端点和中间位置的实际计算值。
