# 印刷风格布局

书籍和杂志常使用连续文字流、较窄的行长、段首缩进、首字下沉和受控分页。CSS 为这些模式提供了专门工具；Flexbox 与 Grid 并不能替代所有排版能力。

![双页印刷风格布局](../../images/07_typography_and_media_04_01_screenshot_of_a_book_style_layout_with_2_columns_on_separate_bound_pages.png)

## 多栏布局

多栏布局会把一条连续内容流分割到多个栏中：

```css
.article {
  column-width: 18rem;
  column-count: 2;
  column-gap: 3rem;
  column-rule: 1px solid hsl(220deg 10% 75%);
}
```

`column-width` 是目标值，不是保证不变的轨道宽度。浏览器会判断能容纳多少栏，且不超过 `column-count`，然后分配可用空间。因此布局无需断点也能适应宽度变化。

内容会先向下填满一栏，再从下一栏顶部继续，所以段落可能被拆开：

![跨栏拆分的段落](../../images/07_typography_and_media_04_02_screenshot_of_the_text_above_with_squares_over_each_paragraph_showing_how_the_third_one_is_spread_across_multiple_columns.png)

当一个内容单元需要保持完整时，可以请求避免拆分：

```css
.article figure,
.article blockquote,
.article .note {
  break-inside: avoid;
}
```

![尽量保持完整的段落](../../images/07_typography_and_media_04_03_screenshot_of_the_text_above_with_squares_over_each_paragraph_three_in_the_first_column_two_in_the_second.png)

分段规则只是请求，并非绝对保证。如果某个项目比整栏还高，浏览器仍然只能拆分它或让它溢出。

标题可以跨越所有栏：

```css
.article > h1 {
  column-span: all;
}
```

默认的 `column-fill: balance` 会尽量让最后一组栏高度接近。当多栏容器具有确定高度时，`column-fill: auto` 会按顺序填充各栏。

多栏布局最适合边界明确的编辑型内容。不要让读者为了跟随屏幕上的高栏而反复上下滚动。在窄屏中，让目标栏宽自然把布局收敛为单栏即可。

完整格式化模型见 [CSS Multi-column Layout](https://www.w3.org/TR/css-multicol-1/)。

## 用浮动实现文字环绕

浮动不应再承担整页布局，但当正文需要环绕插图时，它仍是正确工具：

```html
<article class="story">
  <figure class="story__figure">
    <div class="placeholder" role="img" aria-label="A cat looking out a window">
      Illustration
    </div>
    <figcaption>A quiet observer.</figcaption>
  </figure>

  <p>
    The floated figure occupies one side of the line box. Following inline
    content uses the remaining space, then returns to the full measure beneath
    the figure.
  </p>
  <p>
    The article establishes a new formatting context so that its background
    and border contain the float.
  </p>
</article>
```

```css
.story {
  display: flow-root;
}

.story__figure {
  float: inline-start;
  inline-size: min(40%, 12rem);
  margin: 0 1rem 0.75rem 0;
}

.placeholder {
  display: grid;
  min-block-size: 8rem;
  place-items: center;
  background: hsl(210deg 30% 90%);
}
```

`display: flow-root` 无需增加清除浮动的标记，就能让容器包住浮动项。若布局应跟随书写方向，可使用 `float: inline-start` 或 `inline-end`。

非矩形环绕还可以在浮动项上使用 `shape-outside`。仍应保留矩形回退，因为这个形状只影响行布局，本身不会绘制或裁切元素：

```css
.portrait {
  float: inline-start;
  inline-size: 12rem;
  aspect-ratio: 1;
  border-radius: 50%;
  shape-outside: circle(50%);
  margin-inline-end: 1.25rem;
}
```

## 段首缩进与首字下沉

印刷正文通常取消段落之间的垂直空隙，并缩进同一小节中除第一段之外的段落：

```css
.chapter p {
  margin-block: 0;
}

.chapter p + p {
  text-indent: 2em;
}
```

相邻兄弟选择器不会缩进标题后的第一段。`text-indent` 作用于排版后的第一行，并跟随书写模式；它比给 `::first-letter` 增加外边距更准确。

首字下沉可以先使用浮动作为回退：

```css
.chapter__lede::first-letter {
  float: inline-start;
  margin-inline-end: 0.12em;
  font-size: 3.8em;
  font-weight: 700;
  line-height: 0.8;
}

@supports (initial-letter: 3) {
  .chapter__lede::first-letter {
    float: none;
    margin-inline-end: 0.2em;
    font-size: inherit;
    line-height: inherit;
    initial-letter: 3;
  }
}
```

首字下沉应只是装饰。底层字符必须仍是普通文本，才能让选择、复制和屏幕阅读器保留完整句子。

## 两端对齐与断词

两端对齐会调整间距，使两侧边缘对齐。它需要足够的行长和良好断词，否则会产生显眼的空白“河流”：

```css
.book-copy {
  max-inline-size: 65ch;
  text-align: justify;
  text-align-last: start;
  hyphens: auto;
}
```

应设置文档语言以支持断词。狭窄栏、界面文字和包含大量标识符的内容，通常更适合起始侧对齐。

## 真正的打印页面

屏幕上的书籍风格与真正的打印样式表不是一回事。打印页面使用分页媒体和分段控制：

```css
@page {
  size: A4;
  margin: 18mm;
}

@media print {
  nav,
  .toolbar,
  .no-print {
    display: none;
  }

  article {
    color: black;
    background: white;
  }

  h1,
  h2,
  h3 {
    break-after: avoid-page;
  }

  figure,
  table,
  pre {
    break-inside: avoid-page;
  }

  p {
    orphans: 3;
    widows: 3;
  }
}
```

`orphans` 请求分页前至少保留多少行，`widows` 请求分页后至少保留多少行。不同打印引擎实现有差异，因此必须检查打印预览，并导出一份有代表性的 PDF 验证。

## 练习：双页阅读界面

把下面的语义标记排成双栏阅读界面。标题应跨越两栏，后续段落需要缩进，并防止注释被拆开：

```html
<article class="book">
  <h1>The Clockwork Garden</h1>
  <p class="lede">
    At dawn, every brass flower turned east and opened with a quiet click.
  </p>
  <p>
    Mara recorded each movement, looking for the one bloom that kept its own
    time.
  </p>
  <aside class="note">
    Field note: the smallest flower was seven minutes slow.
  </aside>
  <p>
    By evening she understood that the garden was not measuring the sun. It was
    counting down.
  </p>
</article>
```

一份完整解法如下：

```css
.book {
  column-width: 18rem;
  column-count: 2;
  column-gap: 4rem;
  max-inline-size: 64rem;
  margin-inline: auto;
  padding: clamp(1.5rem, 5vw, 4rem);
  color: hsl(35deg 25% 18%);
  background: hsl(40deg 45% 94%);
}

.book > h1 {
  column-span: all;
  margin-block-start: 0;
  text-align: center;
}

.book p {
  margin-block: 0;
  line-height: 1.7;
}

.book p + p {
  text-indent: 2em;
}

.book .note {
  break-inside: avoid;
  margin-block: 1rem;
  padding: 0.75rem;
  border-inline-start: 0.25rem solid currentColor;
}
```

![双页阅读界面的参考效果](../../images/07_typography_and_media_04_04_screenshot_of_a_book_style_layout_with_2_columns_on_separate_bound_pages.png)
