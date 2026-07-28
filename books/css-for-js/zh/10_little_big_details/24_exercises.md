# 渐变练习

这些练习会把渐变与定位、尺寸和对比度结合起来。先独立完成每项任务，再打开解答；比较重点应放在推理过程，而不只是最终数值。

## 1. 可读的图片标题

重现下面的构图：标题覆盖在照片底部，深色遮罩逐渐淡出，不出现明显的水平分界线。

![两只狗位于画面上方，底部覆盖“Dogs from Above”文字](../../images/10_little_big_details_24_01_two_dogs_floating_near_the_top_with_a_text_overlay_dogs_from_above.png)

要求：

- 裁切图片内容时保持宽高比。
- 把标题固定在底边。
- 使用多个中间透明度色标形成缓动式渐变。
- 保持文字对比度充足。

### 解答

```html
<figure class="photo-card">
  <img src="dogs.jpg" alt="Two dogs photographed from above">
  <figcaption>Dogs from Above</figcaption>
</figure>

<style>
  .photo-card {
    position: relative;
    inline-size: min(24rem, 100%);
    margin: 0;
    overflow: hidden;
    border-radius: 1rem;
    color: white;
  }

  .photo-card img {
    display: block;
    inline-size: 100%;
    aspect-ratio: 3 / 2;
    object-fit: cover;
  }

  .photo-card figcaption {
    position: absolute;
    inset: auto 0 0;
    display: flex;
    align-items: end;
    min-block-size: 62%;
    padding: 3rem 1rem 1rem;
    font: 700 1.4rem/1.2 system-ui;
    text-shadow: 0 1px 3px hsl(0deg 0% 0% / 0.8);
    background: linear-gradient(
      to bottom,
      hsl(0deg 0% 0% / 0) 0%,
      hsl(0deg 0% 0% / 0.03) 18%,
      hsl(0deg 0% 0% / 0.12) 38%,
      hsl(0deg 0% 0% / 0.32) 60%,
      hsl(0deg 0% 0% / 0.62) 82%,
      hsl(0deg 0% 0% / 0.82) 100%
    );
  }
</style>
```

额外色标近似了一条缓动曲线。对比度仍取决于允许出现的照片，因此应使用内容集合中最亮的图片测试，而不能假定遮罩永远足够。

## 2. 分层几何图案

用两个 `linear-gradient()` 图层创建一块对角线面板，再用两个 `radial-gradient()` 图层创建一块圆形面板。

![由对角线图层组成的装饰背景](../../images/10_little_big_details_24_02_decorative_background.png)

![由圆形图层组成的装饰背景](../../images/10_little_big_details_24_03_decorative_background.png)

### 解答

```html
<div class="pattern linear-slopes" aria-hidden="true"></div>
<div class="pattern radial-slopes" aria-hidden="true"></div>

<style>
  :root {
    --blue-base: hsl(230deg 40% 20%);
    --blue-middle: hsl(230deg 40% 25%);
    --blue-light: hsl(230deg 40% 30%);
  }

  .pattern {
    inline-size: min(32rem, 100%);
    aspect-ratio: 16 / 7;
    background-color: var(--blue-base);
  }

  .linear-slopes {
    background-image:
      linear-gradient(
        160deg,
        transparent 49.8%,
        var(--blue-light) 50%
      ),
      linear-gradient(
        200deg,
        transparent 49.8%,
        var(--blue-middle) 50%
      );
  }

  .radial-slopes {
    background-image:
      radial-gradient(
        circle at 100% 120%,
        var(--blue-light) 0 50%,
        transparent 50.2%
      ),
      radial-gradient(
        circle at 20% 110%,
        var(--blue-middle) 0 48%,
        transparent 48.2%
      );
  }
</style>
```

多个背景会按列表从前到后绘制：最先列出的渐变位于视觉最上层。交换顺序，就会改变哪一个形状遮住另一个。

## 3. 奖杯聚光灯

使用锥形渐变在奖杯后方创建扇形光束。聚光灯应从底部中心附近发散，并保持为纯装饰。

![锥形渐变前方的金色奖杯](../../images/10_little_big_details_24_04_a_gold_trophy_in_front_of_a_conic_gradient.png)

![奖杯聚光灯练习的解答预览](../../images/10_little_big_details_24_05_solution_preview.png)

### 解答

```html
<div class="trophy-stage">
  <span class="trophy" role="img" aria-label="Gold trophy">🏆</span>
</div>

<style>
  :root {
    --gold-dark: hsl(34deg 90% 42%);
    --gold: hsl(44deg 82% 68%);
    --gold-light: hsl(48deg 100% 88%);
  }

  .trophy-stage {
    display: grid;
    place-items: end center;
    inline-size: min(34rem, 100%);
    block-size: 20rem;
    overflow: hidden;
    border-radius: 100vmax 100vmax 8vmax 8vmax;
    background:
      conic-gradient(
        from 90deg at 50% 100%,
        var(--gold-dark) 0 50%,
        var(--gold) 62.5%,
        var(--gold-light) 75%,
        var(--gold) 87.5%,
        var(--gold-dark) 100%
      );
  }

  .trophy {
    font-size: 8rem;
    line-height: 1;
    transform: translateY(0.25em);
    filter: drop-shadow(0 0.2em 0.2em hsl(30deg 60% 20% / 0.3));
  }
</style>
```

锥形渐变会围绕 `at` 后声明的点旋转。把该点放在 `50% 100%`，色彩扇区就会从舞台底部中心向上展开。即使元素尺寸变化，`100vmax` 也能可靠地产生胶囊形的上部圆角。
