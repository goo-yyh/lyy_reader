# 易读的文字样式

排版本身就是布局。字体度量决定行盒，行长影响眼睛移动的距离，对齐方式则影响读者寻找下一行起点。

## 控制行长

过宽的正文很难扫读：

![行宽过大的文章](../../images/07_typography_and_media_06_01_screenshot_of_a_wikipedia_article_about_orange_shirt_day_a_canadian_event_raising_awareness_about_the_indian_residential_school_system_the_text_is_very_wide_since_it_was_taken_on_a_large_screen.png)

应限制最大行长，同时允许内容栏继续收缩：

```css
.prose {
  inline-size: min(100%, 68ch);
  margin-inline: auto;
  padding-inline: 1rem;
}
```

`1ch` 以当前字体中数字 `0` 的前进宽度为基准。它只是实用近似值，不代表一行一定有多少字符：比例字体中的字母宽度不同，换字体也会改变结果。

拉丁字母长文可以从 `60ch` 到 `70ch` 附近开始，再结合真实语言、字体、字号和阅读场景测试。中日韩文字与紧凑界面标签需要独立判断，不能直接套用英文字符数规则。

## 字号与行高

使用无单位行高，让后代继承比例而不是固定长度：

```css
html {
  font-size: 100%;
}

body {
  line-height: 1.55;
}

h1 {
  font-size: clamp(2rem, 1.25rem + 3vw, 4rem);
  line-height: 1.05;
  text-wrap: balance;
}
```

正文通常比大标题需要更宽松的行距。不要给文字容器固定高度：页面缩放、翻译文本、回退字体和用户字体设置都可能增加行数。

`rem` 会让组件尺寸继续关联根字号。`clamp()` 可以让展示型文字响应式缩放，但它的最小值和最大值仍必须保证可读。

## 文字对齐不等于盒子对齐

`text-align` 会在每个行盒中定位行内内容；Flexbox 和 Grid 的对齐属性则是在布局容器中定位盒子。

```html
<section class="text-centered">
  <p>A paragraph whose individual lines are centered.</p>
</section>

<section class="box-centered">
  <p>A start-aligned paragraph whose box is centered.</p>
</section>
```

```css
.text-centered {
  text-align: center;
}

.box-centered {
  display: grid;
  justify-items: center;
}

.box-centered p {
  max-inline-size: 35ch;
  text-align: start;
}
```

加上边框之后，两者区别会更清楚：

![文字对齐与盒子对齐的比较](../../images/07_typography_and_media_06_02_the_code_playground_result_from_above_with_a_pink_border_around_each_paragraph.png)

如果界面可能使用从右到左或垂直书写模式，应优先使用 `text-align: start` 和 `end`，而不是物理方向的 `left` 与 `right`。居中正文的每一行起点都不同，更难扫读；它更适合短标题、标签或简短邀请语。

## 用克制的样式保持层级

可靠的正文节奏不需要复杂规则：

```css
.prose {
  color: hsl(220deg 15% 18%);
  font-size: 1rem;
  line-height: 1.65;
}

.prose :is(h2, h3) {
  margin-block: 2em 0.6em;
  line-height: 1.2;
  text-wrap: balance;
}

.prose p,
.prose ul,
.prose ol,
.prose blockquote {
  margin-block: 0 1em;
}

.prose :where(a) {
  color: hsl(220deg 75% 40%);
  text-decoration-thickness: 0.1em;
  text-underline-offset: 0.16em;
}
```

不能只靠颜色识别链接。下划线能提供形状线索，基于 `currentColor` 的装饰在高对比度主题中也能继续工作。

## 练习：稳健的阅读面板

面板应从 `320px` 到宽桌面都保持易读；文章盒子居中，但正文不居中；标题在限制范围内缩放。

```html
<main class="reading-panel">
  <article>
    <h1>Small decisions make durable interfaces</h1>
    <p>
      A readable measure, an honest line height, and predictable alignment do
      more for comprehension than decorative complexity.
    </p>
    <p>
      Resize the viewport and increase browser text size. No sentence should be
      clipped, and the reading column should never become uncomfortably wide.
    </p>
  </article>
</main>
```

```css
.reading-panel {
  padding: clamp(1rem, 5vw, 4rem);
  background: hsl(210deg 30% 96%);
}

.reading-panel article {
  inline-size: min(100%, 65ch);
  margin-inline: auto;
  font-size: clamp(1rem, 0.94rem + 0.25vw, 1.125rem);
  line-height: 1.65;
  text-align: start;
}

.reading-panel h1 {
  max-inline-size: 18ch;
  font-size: clamp(2rem, 1.4rem + 3vw, 3.75rem);
  line-height: 1.05;
  text-wrap: balance;
}
```
