# 缓动渐变

只有两个色标的渐变会以恒定空间速率变化。正如运动可以随时间加速或减速，渐变也可以在某一区域缓慢变化，在另一区域快速变化。

![均匀颜色过渡与空间缓动过渡的对比图](../../images/10_little_big_details_23_01_visualization_of_the_gradient_changing_colors.svg)

起始颜色和结束颜色保持不变，变化的只是中间颜色的分布。

## 为什么遮罩容易暴露线性插值

简单的透明到深色遮罩会以恒定速率增加 Alpha，因此常常形成一条可见色带。在照片上，从几乎透明到明显变暗的边界可能显得很突兀：

![用于比较线性遮罩与缓动遮罩的两张狗照片](../../images/10_little_big_details_23_02_two_upside_down_dog_heads.jpg)

加入多个中间色标，可以近似一条缓动曲线：

```css
.caption-overlay {
  background-image: linear-gradient(
    to bottom,
    hsl(0deg 0% 0% / 0) 0%,
    hsl(0deg 0% 0% / 0.02) 20%,
    hsl(0deg 0% 0% / 0.08) 40%,
    hsl(0deg 0% 0% / 0.2) 60%,
    hsl(0deg 0% 0% / 0.45) 80%,
    hsl(0deg 0% 0% / 0.8) 100%
  );
}
```

这些位置均匀分布，但 Alpha 起初增加得很慢，接近末尾时增长更快，因此形成空间上的渐入曲线。

## 颜色提示只能做局部调整

颜色提示可以移动两个色标之间的中点：

```css
.early-midpoint {
  background-image: linear-gradient(
    to right,
    deeppink,
    30%,
    gold
  );
}
```

当一侧颜色需要占据更多空间时，这种写法很有用；但单个提示无法描述任意缓动曲线。如果完整变化过程很重要，应使用多个显式色标。

## 构造并检查色标

制作可复用遮罩时：

1. 先确定文字可读所需的最终透明度。
2. 在多个位置采样一条缓动曲线。
3. 把每个采样值转换为 Alpha 色标。
4. 在允许出现的最亮、最复杂图片上检查渐变。
5. 只在仍有可见色带的位置增加或移动色标。

色标并非越多越好。六到十个位置合理的色标通常足以形成平滑遮罩；加入几十个色标会让声明难以维护，却未必带来可见收益。

遮罩仍需要对比度测试。缓动可以去掉生硬过渡，却不能保证每个字形后方的最终背景都足够深。

## 完整标题示例

```html
<figure class="photo-card">
  <div class="photo-card__image" role="img" aria-label="Abstract aerial landscape"></div>
  <figcaption>Landscape from above</figcaption>
</figure>

<style>
  .photo-card {
    position: relative;
    inline-size: min(30rem, 100%);
    aspect-ratio: 3 / 2;
    margin: 0;
    overflow: hidden;
    border-radius: 1rem;
    color: white;
    background: hsl(190deg 55% 35%);
  }

  .photo-card__image {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at 25% 30%, gold, transparent 18%),
      linear-gradient(145deg, turquoise, royalblue 55%, rebeccapurple);
  }

  .photo-card figcaption {
    position: absolute;
    inset: auto 0 0;
    padding: 5rem 1.25rem 1.25rem;
    font: 700 1.4rem/1.2 system-ui;
    background-image: linear-gradient(
      to bottom,
      hsl(0deg 0% 0% / 0) 0%,
      hsl(0deg 0% 0% / 0.03) 22%,
      hsl(0deg 0% 0% / 0.12) 44%,
      hsl(0deg 0% 0% / 0.3) 66%,
      hsl(0deg 0% 0% / 0.58) 84%,
      hsl(0deg 0% 0% / 0.82) 100%
    );
  }
</style>
```
