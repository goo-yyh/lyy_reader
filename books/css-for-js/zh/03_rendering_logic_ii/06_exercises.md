# 定位练习

这些练习综合了常规流、包含块、绝对定位与 inset 计算。建议先独立完成，再查看解答。

## 1. 气泡边框

在不改变文档流的前提下还原下面的装饰：

![一个粉色盒子的左上角附着三个圆](../../images/03_rendering_logic_ii_06_01_a_pink_box_with_3_pink_circles_hung_in_the_top_left_corner.svg)

要求：

- `.box` 必须建立包含块。
- 每个圆都必须使用绝对定位。
- 圆的边框颜色应继承自容器。
- 圆心应落在盒子的上边框或左边框附近。

```html
<div class="box">
  <span class="circle big"></span>
  <span class="circle medium"></span>
  <span class="circle small"></span>
</div>
```

<details>
<summary>解答</summary>

```css
.box {
  position: relative;
  height: 150px;
  margin: 64px;
  border: 4px solid palevioletred;
  border-radius: 8px;
  color: palevioletred;
}

.circle {
  position: absolute;
  border: 4px solid currentColor;
  border-radius: 50%;
  background: white;
}

.big {
  top: -28px;
  left: -28px;
  width: 48px;
  height: 48px;
}

.medium {
  top: 22px;
  left: -20px;
  width: 28px;
  height: 28px;
}

.small {
  top: -14px;
  left: 28px;
  width: 18px;
  height: 18px;
}
```

`currentColor` 会让边框跟随 `.box` 的 `color`，主题只需修改一处即可改变整组装饰。负 inset 会有意把圆移到包含块的 padding 边缘之外。

</details>

## 2. 商品旗标

为下面的商品卡添加“New and Improved!”旗标。

![手表商品卡设计稿](../../images/03_rendering_logic_ii_06_02_mockup_of_a_watch.png)

要求：

- 旗标锚定在卡片上，而不是 viewport 上。
- 它的上边缘位于卡片 padding 边缘下方 8px。
- 它从卡片行内起始边伸出 8px。
- 行内结束侧圆角随旗标自身字号缩放。
- 放大文字时，旗标不能遮挡商品标题。

```html
<article class="product-card">
  <img
    class="product-photo"
    src="/images/watch.jpg"
    alt="Minimal wristwatch with a dark leather strap"
  >
  <p class="flag">New and Improved!</p>
  <h2>Novus Watch <span>Series IV</span></h2>
  <p>The pinnacle of fashion and technology.</p>
</article>
```

<details>
<summary>解答</summary>

```css
.product-card {
  position: relative;
  max-width: 20rem;
  margin-inline: auto;
  padding: 16px;
  border-radius: 8px;
  background: white;
  box-shadow: 0 2px 8px rgb(40 42 90 / 0.25);
}

.product-photo {
  display: block;
  width: 100%;
  height: auto;
}

.flag {
  position: absolute;
  top: 8px;
  left: -8px;
  margin: 0;
  padding-inline: 8px 16px;
  border-radius: 4px 1em 1em 4px;
  background: hsl(50deg 95% 85%);
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 2rem;
}

.product-card h2 {
  margin-block-start: 24px;
}
```

`1em` 跟随 `.flag` 的计算字号；`1rem` 则跟随根元素字号。标题拥有自己的间距，因此文字缩放后，脱离常规流的旗标也不会与它碰撞。

</details>

## 3. 找到真正的包含块

先预测标记会出现在哪里，再在不修改 `.marker` 的情况下，让它与内部面板的右上 padding 边缘对齐。

```html
<style>
  .page {
    position: relative;
    padding: 32px;
    border: 3px solid navy;
  }

  .panel {
    width: 240px;
    min-height: 120px;
    padding: 20px;
    border: 3px solid silver;
  }

  .marker {
    position: absolute;
    top: 0;
    right: 0;
    width: 24px;
    height: 24px;
    background: tomato;
  }
</style>

<main class="page">
  <section class="panel">
    <span class="marker"></span>
  </section>
</main>
```

<details>
<summary>解答</summary>

给 `.panel` 添加 `position: relative`：

```css
.panel {
  position: relative;
}
```

修改前，`.page` 是最近一个建立绝对定位包含块的祖先；修改后，`.panel` 成为最近的合格祖先。无需修改任何 inset。

</details>

## 复查清单

面对每个定位组件，都应能回答：

1. 盒子是否仍在常规流中？
2. 哪个祖先建立了它的包含块？
3. inset 使用哪条 box 边缘？
4. 哪个元素为不能被覆盖的内容预留空间？
5. 文字缩放、本地化或动态内容是否会让显式尺寸失效？
