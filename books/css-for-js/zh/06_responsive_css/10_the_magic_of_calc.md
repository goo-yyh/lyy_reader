# 使用 `calc()` 进行 CSS 运算

`calc()` 让 CSS 保留数值之间的关系，而不是把计算结果冻结下来：

```css
.panel {
  inline-size: calc(100% - 2rem);
  max-inline-size: 60rem;
}
```

当各项使用不同单位，或某些数值只有布局阶段才能确定时，这种能力最有价值。如果所有项都是同一单位的常量，预先计算结果通常更容易阅读。

CSS 数学遵循普通运算优先级。二元 `+` 和 `-` 两侧必须留空格；为所有运算符统一留空格是个好习惯。

```css
.gallery {
  --columns: 4;
  --gap: 1rem;

  inline-size: min(100%, 60rem);
  grid-template-columns: repeat(var(--columns), 1fr);
  gap: var(--gap);
}

.gallery__item {
  inline-size: calc(
    (100% - (var(--columns) - 1) * var(--gap))
    / var(--columns)
  );
}
```

Grid 声明本身已经解决了这个布局，因此手动计算项目宽度更适合用来理解运算，而不是实际采用。布局算法已经能准确表达关系时，就交给它处理。

## 混合自定义属性与单位

自定义属性可以明确展示输入：

```css
.card {
  --space: 1rem;

  padding: var(--space);
  border-radius: calc(var(--space) / 2);
  box-shadow:
    0 calc(var(--space) / 4)
    calc(var(--space) / 2)
    rgb(0 0 0 / 0.2);
}
```

现代 CSS 类型化运算支持 `+`、`-`、`*` 和 `/`，但结果类型必须是接收属性允许的类型。把 `1s` 与 `1px` 相加，或把两个长度相乘得到长度的平方，都无法生成普通 CSS 属性可用的长度。

不要把 CSS 当作单位换算注释：

```css
h2 {
  /* The design token is intentionally 1.5rem. */
  font-size: 1.5rem;
}
```

写成 `calc(24 / 16 * 1rem)` 只是隐藏了初始字号为 16 像素的假设，并不会让设计更无障碍。应直接选择合适的相对值，再用用户字号偏好进行测试。

## 计算颜色通道

角度会在色相环上循环，因此负角度和大于 360 度的角度都是有效的：

```css
:root {
  --root-hue: 10deg;
  --range: 35deg;

  --start-hue: calc(var(--root-hue) - var(--range));
  --end-hue: calc(var(--root-hue) + var(--range));
}

.banner {
  background: linear-gradient(
    120deg,
    hsl(var(--start-hue) 90% 55%),
    hsl(var(--end-hue) 90% 55%)
  );
}
```

如果要从既有颜色衍生新颜色，现代相对颜色语法会更直接：

```css
.button {
  --base: oklch(62% 0.2 250);
  background: var(--base);
  border-color: oklch(from var(--base) calc(l - 0.12) c h);
}
```

若需要兼容较旧的浏览器基线，可使用 `@supports` 提供回退；还要实际验证结果颜色，不能假定调整通道后对比度一定保持不变。

## 练习：生成式色块

根据索引、自定义属性、CSS 运算和渐变生成十六个色块。下面是三种可能的视觉方向：

![由重复色块生成的色卡构图](../../images/06_responsive_css_10_01_generative_art_example.png)

![由重复色块生成的窗格构图](../../images/06_responsive_css_10_02_generative_art_example.png)

![由重复色块生成的海滩配色构图](../../images/06_responsive_css_10_03_generative_art_example.png)

### 起始结构

```html
<div class="art" aria-label="A grid of sixteen colored tiles">
  <span style="--index: 0"></span>
  <span style="--index: 1"></span>
  <span style="--index: 2"></span>
  <span style="--index: 3"></span>
  <span style="--index: 4"></span>
  <span style="--index: 5"></span>
  <span style="--index: 6"></span>
  <span style="--index: 7"></span>
  <span style="--index: 8"></span>
  <span style="--index: 9"></span>
  <span style="--index: 10"></span>
  <span style="--index: 11"></span>
  <span style="--index: 12"></span>
  <span style="--index: 13"></span>
  <span style="--index: 14"></span>
  <span style="--index: 15"></span>
</div>
```

### 一种解法

```css
.art {
  --tile-size: clamp(2.5rem, 15vw, 5rem);

  display: grid;
  grid-template-columns: repeat(4, var(--tile-size));
  inline-size: fit-content;
  overflow: hidden;
  border-radius: 1rem;
}

.art span {
  --hue: calc(195deg + var(--index) * 4deg);

  inline-size: var(--tile-size);
  aspect-ratio: 1;
  background:
    linear-gradient(
      calc(120deg + var(--index) * 3deg),
      hsl(var(--hue) 80% 55%),
      hsl(calc(var(--hue) + 45deg) 90% 72%)
    );
  transform: rotate(calc((var(--index) - 7.5) * 0.35deg));
}
```

这道题没有唯一正确图像。应能解释每个变量控制什么；装饰性动态效果默认关闭；如果生成结果承载信息，还必须提供有意义的替代文本。

正式的运算与类型规则见 [CSS Values and Units](https://www.w3.org/TR/css-values-4/#calc-internal)。
