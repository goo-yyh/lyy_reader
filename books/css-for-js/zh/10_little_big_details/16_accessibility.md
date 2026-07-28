# 无障碍颜色

无障碍颜色需要分别检查两个问题：

1. 关键文字、控件和图形能否与背景区分？
2. 不依赖颜色时，所有含义是否仍然可获得？

通过其中一项，并不代表另一项也自动通过。

## 对比度要求

WCAG 对比度范围从相同颜色的 `1:1` 到黑白之间的 `21:1`。对于 WCAG 2.2 AA 级，常见最低要求如下：

| 内容 | 最低对比度 |
| --- | ---: |
| 普通文字 | 4.5:1 |
| 符合“大文本”条件的文字 | 3:1 |
| 关键控件边界、状态与图形对象 | 3:1 |

AAA 级把普通文字目标提高到 `7:1`，把符合条件的大文本提高到 `4.5:1`。这些数字是最低阈值，而不是设计目标；细字重、屏幕反光、低质量显示器和复杂背景都可能要求更高对比度。

应测量最终合成出来的真实颜色。透明度、渐变、图片、滤镜和混合模式都可能让结果不同于源令牌。

## 图片上的文字

一张图片没有唯一的代表性背景色：

![明暗区域交错的鲜红草莓篮](../../images/10_little_big_details_16_01_vibrant_red_strawberries_in_baskets.jpg)

取色工具可以检查文字后方的具体像素：

![在草莓图片上定位像素的取色器](../../images/10_little_big_details_16_02_strawberry_photo_with_a_color_picker_overlay.png)

应检查可能出现的最亮与最暗区域，而不只是平均颜色：

![正在检查草莓明亮高光区域的取色器](../../images/10_little_big_details_16_03_strawberry_photo_with_a_color_picker_overlay.png)

如果无法控制每一张图片，应在文字后方加入可预测的表面：

```html
<figure class="hero">
  <div class="hero__art" role="img" aria-label="Baskets of fresh strawberries"></div>
  <figcaption>Fresh strawberries available today</figcaption>
</figure>

<style>
  .hero {
    position: relative;
    max-inline-size: 36rem;
    min-block-size: 18rem;
    margin: 0;
    overflow: hidden;
    border-radius: 1rem;
    color: white;
    background: hsl(355deg 70% 35%);
  }

  .hero__art {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at 30% 35%, hsl(350deg 90% 65%), transparent 18%),
      radial-gradient(circle at 65% 45%, hsl(350deg 80% 50%), transparent 24%),
      hsl(350deg 65% 32%);
  }

  .hero figcaption {
    position: absolute;
    inset: auto 0 0;
    padding: 4rem 1.25rem 1.25rem;
    font: 700 1.5rem/1.2 system-ui;
    background: linear-gradient(
      to bottom,
      transparent,
      hsl(0deg 0% 0% / 0.82)
    );
  }
</style>
```

![通过深色遮罩支撑白色文字可读性的草莓横幅](../../images/10_little_big_details_16_04_vibrant_red_strawberries_in_baskets.jpg)

文字阴影可以改善局部边缘分隔，但不能可靠地替代具有足够对比度的背景。

## 不要只用颜色编码含义

不同人对颜色的感知不同，显示设备或用户设置也可能消除颜色差异。模拟色环展示了多种视觉条件如何压缩或合并色相：

![典型视觉与多种色觉模拟下的色环对比](../../images/10_little_big_details_16_05_color_wheel_with_simulated_colors.png)

错误字段不能只依赖红色边框。还应增加程序化状态、图标或文字线索，以及与控件关联的说明：

```html
<label for="email">Email address</label>
<input
  id="email"
  type="email"
  aria-invalid="true"
  aria-describedby="email-error"
>
<p id="email-error" class="error">
  <span aria-hidden="true">⚠</span>
  Enter an address in the form name@example.com.
</p>

<style>
  input[aria-invalid="true"] {
    border: 2px solid hsl(5deg 72% 42%);
    background:
      linear-gradient(hsl(5deg 80% 96%), hsl(5deg 80% 96%));
  }

  .error {
    color: hsl(5deg 72% 35%);
    font-weight: 650;
  }

  @media (forced-colors: active) {
    input[aria-invalid="true"] {
      border-color: Mark;
    }
  }
</style>
```

即使无法分辨红色，消息仍会明确指出问题。`aria-invalid` 以程序化方式暴露状态，`aria-describedby` 则把说明与字段关联起来。

## 测试完整系统

对于每个组件：

- 计算所有文字与控件状态的对比度；
- 在渐变和真实图片对比最低的位置测试；
- 模拟多种色觉差异，但不要把模拟当成用户测试的替代品；
- 启用强制颜色，检查边界、焦点和状态是否仍然可见；
- 缩放文字，确认重排不会让线索与对应控件分离。

自动检查可以发现许多简单色彩组合的问题，却未必能判断文字后方的最终像素，也无法总是判断颜色是否是含义的唯一载体。应把自动检查与视觉、键盘检查结合起来。
