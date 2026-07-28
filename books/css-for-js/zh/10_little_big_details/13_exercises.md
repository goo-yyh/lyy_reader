# 阴影练习

请先独立完成每项任务，再阅读解答。解答都是可独立运行的示例，可以复制到空白 HTML 文档中进行比较。

## 1. 为整个工具提示添加阴影

创建一个工具提示，让阴影同时跟随矩形气泡和三角形指针：

![阴影同时覆盖气泡与三角形指针的工具提示](../../images/10_little_big_details_13_01_a_tooltip_with_a_shadow_that_covers_the_entire_thing.png)

要求：

- 使用伪元素构造指针。
- 对组合后的轮廓只应用一个阴影。
- 保持提示文字可读，并把指针作为装饰。

### 解答

```html
<p class="tooltip" role="tooltip">Saved to your library</p>

<style>
  .tooltip {
    position: relative;
    inline-size: max-content;
    max-inline-size: 18rem;
    padding: 0.75rem 1rem;
    border-radius: 0.5rem;
    color: white;
    background: hsl(225deg 25% 18%);
    filter: drop-shadow(
      0 0.4rem 0.55rem hsl(225deg 30% 10% / 0.35)
    );
  }

  .tooltip::after {
    position: absolute;
    inset: 100% auto auto 1.25rem;
    inline-size: 1rem;
    block-size: 0.6rem;
    background: inherit;
    clip-path: polygon(0 0, 100% 0, 50% 100%);
    content: "";
  }
</style>
```

`filter: drop-shadow()` 会依据最终 Alpha 轮廓绘制，因此伪元素指针与气泡会投下连续阴影。如果对段落使用 `box-shadow`，阴影只会跟随它的矩形边框盒。

## 2. 构造剪贴簿卡片

重现下面的分层纸张效果。使用内阴影表现外围凹槽，使用外阴影抬起卡片，再用 `drop-shadow()` 处理非矩形心形贴纸。

![包含山景照片、心形贴纸和多层纸张的剪贴簿卡片](../../images/10_little_big_details_13_02_a_photo_of_a_girl_on_a_mountain_adorned_with_a_heart_sticker_and_a_couple_layers.png)

### 解答

```html
<div class="scrapbook">
  <figure class="photo-card">
    <div class="photo" role="img" aria-label="Stylized mountain landscape"></div>
    <figcaption>Mountain notes</figcaption>
    <span class="sticker" aria-hidden="true">♥</span>
  </figure>
</div>

<style>
  .scrapbook {
    inline-size: min(28rem, 90%);
    padding: 0.75rem;
    border-radius: 0.4rem;
    background: hsl(42deg 35% 86%);
    box-shadow:
      inset 0.1rem 0.2rem 0.45rem hsl(30deg 20% 20% / 0.28);
  }

  .photo-card {
    position: relative;
    margin: 0;
    padding: 0.75rem 0.75rem 1.75rem;
    border-radius: 0.2rem;
    background: hsl(45deg 45% 96%);
    box-shadow:
      0.15rem 0.25rem 0.55rem hsl(30deg 20% 20% / 0.3);
    transform: rotate(-1.5deg);
  }

  .photo {
    aspect-ratio: 4 / 3;
    background:
      linear-gradient(155deg, transparent 50%, hsl(140deg 30% 25%) 51%),
      linear-gradient(25deg, hsl(210deg 70% 70%) 45%, hsl(45deg 80% 80%) 46%);
  }

  .photo-card figcaption {
    margin-block-start: 0.75rem;
    font: 600 1rem/1.2 system-ui;
  }

  .sticker {
    position: absolute;
    inset: -1.5rem auto auto -1.25rem;
    color: deeppink;
    font-size: 4rem;
    line-height: 1;
    filter: drop-shadow(
      0.1rem 0.2rem 0.25rem hsl(330deg 40% 20% / 0.4)
    );
    transform: rotate(-12deg);
  }
</style>
```

每种阴影都表达不同的材质关系：包装元素向内凹，纸张向上抬起，心形阴影则跟随字形本身的轮廓。
