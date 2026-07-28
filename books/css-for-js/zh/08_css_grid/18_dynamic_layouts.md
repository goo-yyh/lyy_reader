# 动态布局

独立嵌套网格会分别计算自己的轨道。这通常是正确行为，但当不同行的卡片需要共享图文边界时，就会产生问题。

![A yellow pufferfish artwork](../../images/08_css_grid_18_01_a_big_yellow_pufferfish.jpg)

## 为什么相同分数看起来仍不相等

```css
.card {
  display: grid;
  grid-template-columns: 2fr 1fr;
}
```

这个比例会在每张卡片内部单独计算。文本列中的长而不可断行标题可能增大该轨道的自动最小值，留给图片的空间就会减少。内容较短的兄弟卡片则会进行另一套计算。

把分数改成 `66% 34%` 虽然会强制比例，却可能导致文本溢出。基于内容的弹性本身很有价值；真正缺少的是卡片之间的协调。

![A card whose text needs more width than the forced ratio provides](../../images/08_css_grid_18_02_screenshot_showing_the_fourth_card_the_machine_image_is_nice_and_wide_but_the_te.png)

## 把共享轨道移到父级

父级可以为每一列视觉卡片拥有一对轨道。每张卡片跨过一组图文轨道，再通过 subgrid 采用它们。

```html
<section class="works">
  <article class="work">
    <div class="art art-a" role="img" aria-label="Yellow organic form"></div>
    <div class="copy">
      <h2>Organic Study</h2>
      <p>A compact investigation of shape and reflected light.</p>
    </div>
  </article>

  <article class="work">
    <div class="art art-b" role="img" aria-label="Pink folded surface"></div>
    <div class="copy">
      <h2>Folded Surface</h2>
      <p>Layered planes create a soft architectural rhythm.</p>
    </div>
  </article>

  <article class="work">
    <div class="art art-c" role="img" aria-label="Blue circular forms"></div>
    <div class="copy">
      <h2>Blue Orbit</h2>
      <p>Repeated circles explore scale and negative space.</p>
    </div>
  </article>

  <article class="work">
    <div class="art art-d" role="img" aria-label="Dense mechanical study"></div>
    <div class="copy">
      <h2>Infinite Instrument Panel</h2>
      <p>A dense arrangement of switches, keys, and indicators.</p>
    </div>
  </article>
</section>
```

```css
.works {
  display: grid;
  grid-template-columns:
    minmax(8rem, 2fr) minmax(min-content, 1fr)
    minmax(8rem, 2fr) minmax(min-content, 1fr);
  gap: 1rem;
}

.work {
  grid-column: span 2;
  display: grid;
  grid-template-columns: subgrid;
  min-width: 0;
  border: 1px solid #aaa;
}

.art {
  min-height: 12rem;
  background: linear-gradient(135deg, #ffd43b, #f08c00);
}

.art-b {
  background: linear-gradient(135deg, #fcc2d7, #cc5de8);
}

.art-c {
  background: radial-gradient(circle, #74c0fc 20%, #1864ab 21% 45%, #0b2239 46%);
}

.art-d {
  background: repeating-linear-gradient(45deg, #495057 0 8px, #adb5bd 8px 16px);
}

.copy {
  min-width: 0;
  padding: 1rem;
}

.copy h2 {
  overflow-wrap: anywhere;
}

@media (width < 42rem) {
  .works {
    grid-template-columns: minmax(8rem, 2fr) minmax(0, 1fr);
  }
}
```

宽屏下，父级第 1–2 条轨道组成左侧卡片列，第 3–4 条轨道组成右侧卡片列。后续行中的卡片复用同一对轨道，因此它们的图文边界会对齐。

窄屏下，父级只有一对轨道。每张卡片都跨过这两条轨道，因此四张卡片共享同一边界。

## 内容会改变什么

文本轨道使用 `minmax(min-content, 1fr)`。较长标题可以提高相关轨道的最小值，于是配对的图片轨道会分到更少自由空间，但卡片仍然被容纳在布局中。

这是一种有意义的动态行为：

- 内容决定自己真正需要的最小值；
- 可用空间决定弹性余量；
- 共享这些父轨道的所有卡片都会看到相同结果。

如果允许长单词断行，可以让文本轨道使用 `minmax(0, 1fr)`，再加 `overflow-wrap: anywhere`。这相当于把产品决策从“保留 min-content”改为“允许更多换行”。

## 有意识地限制共享范围

Subgrid 只会协调覆盖相同父轨道的卡片。在桌面四轨道布局中，左右卡片列可以拥有不同边界，因为它们使用的是不同轨道对。

如果页面上所有卡片都必须使用同一边界，应只设置一对父轨道并把卡片排成一列，或给图片轨道使用固定设计令牌。不要让共享网格超出真实关系范围。

## 何时独立网格更合适

以下情况应保持每张卡片独立：

- 卡片本来就需要不同的比例；
- 跨行对齐没有视觉含义；
- 集合使用任意的瀑布流式放置；
- 响应式断点会彻底改变卡片内部结构。

Subgrid 的价值在于让内容贡献进入共享尺寸计算，而不是让所有嵌套布局都发生全局耦合。
