# 用 `min()`、`max()` 与 `clamp()` 约束数值

仅使用百分比宽度，往往会在两个极端同时失效：

```css
.article {
  inline-size: 65%;
  margin-inline: auto;
}
```

![按百分比设置的文章在宽屏上变得过宽，不便阅读](../../images/06_responsive_css_12_01_clamping_values_65_percent_wide.png)

![同一篇百分比宽度文章在手机上变得过窄](../../images/06_responsive_css_12_02_clamping_values_65_percent_thin.png)

比较函数可以直接在值内部表达约束：

- `min(a, b)` 选择较小的结果。
- `max(a, b)` 选择较大的结果。
- `clamp(最小值, 首选值, 最大值)` 把首选结果限制在上下界之间。

```css
.article {
  inline-size: min(100% - 2rem, 70ch);
  margin-inline: auto;
}

.card {
  padding: clamp(1rem, 3vw, 2rem);
}
```

第一条规则的意思是：“两侧至少各留一 rem 空间，但增长到适合阅读的行长后就停止。”它避免了硬编码 `min-width` 把窄视口撑出横向溢出：

![固定宽度的内容加上页面内边距后超出视口](../../images/06_responsive_css_12_03_a_screenshot_showing_how_a_500px_column_with_8px_of_padding_on_each_side_overflows_a_500px_viewport.png)

如果 padding 与 border 必须包含在声明尺寸内，`box-sizing: border-box` 仍然很重要。

## 理解 `clamp()`

```css
.panel {
  inline-size: clamp(20rem, 65%, 50rem);
  max-inline-size: 100%;
}
```

首选值位于上下界之间时直接使用首选值；低于下界时使用最小值；超过上界时使用最大值。如果声明的最小值反而大于最大值，`clamp()` 会偏向最小值，因此应让上下界在逻辑上保持正确顺序。

单独的 `max-inline-size: 100%` 又增加了一层包含块安全约束。缺少它时，`20rem` 下界仍可能溢出不足 `20rem` 的容器。

这些都是值函数，因此只要结果类型符合属性要求，就能用在相应位置：

```css
.badge {
  border-width: clamp(0.125rem, 0.5vw, 0.375rem);
  border-radius: min(1rem, 10%);
}
```

用于文字时，上下界应采用相对单位，并为缩放保留足够范围：

```css
h1 {
  font-size: clamp(2rem, 1.4rem + 3vw, 4.5rem);
}
```

只有视口项并不会在所有缩放模式下都与文字同比增长。必须验证文字能放大到至少 200%，并且在窄宽度下不会裁切或相互覆盖。

## 练习：有韧性的 Hero

Hero 应占小视口高度的约 80%，当所需空白达到 `31.25rem` 后不再继续增长；如果字号放大或新增内容需要更多空间，它仍应自然变高。

![大幅太空图片上叠有文字的 Hero](../../images/06_responsive_css_12_04_an_example_of_a_hero_with_some_text_over_a_large_space_photo.png)

不要使用固定 `height`，否则放大的内容可能与后续区块相撞：

![放大的 Hero 文字溢出并覆盖后续内容](../../images/06_responsive_css_12_05_a_version_of_the_exercise_with_very_large_text_overflowing_and_making_a_big_mess.png)

同时还要限制高屏幕上的空白：

![很高的屏幕在标题周围留下过多空白](../../images/06_responsive_css_12_06_a_large_desktop_screen_with_a_bunch_of_dead_space_around_the_heading.png)

### 解法

```html
<header class="hero">
  <div>
    <h1>Words and Things</h1>
    <p>A collection of letters and symbols.</p>
  </div>
</header>

<main>
  <p>The article continues after the hero.</p>
</main>
```

```css
.hero {
  box-sizing: border-box;
  display: grid;
  place-items: center;
  min-block-size: min(80svh, 31.25rem);
  padding: clamp(2rem, 8vmin, 6rem) 1rem;
  background:
    linear-gradient(rgb(0 0 0 / 0.4), rgb(0 0 0 / 0.4)),
    url("/images/space.jpg") center / cover;
  color: white;
  text-align: center;
}

.hero > div {
  max-inline-size: 60ch;
}
```

`min-block-size` 建立了所需的宽松下限，却不会给内容施加上限。`min(80svh, 31.25rem)` 会选择较小的请求下限，因此 Hero 不会在高显示器上只剩大片空白。若内容需要更多高度，常规文档流仍会胜出。

精确的比较模型和文字尺寸无障碍说明见 [MDN `clamp()` 参考](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/clamp)。
