# 块方向与行内方向

CSS 有两条相对于内容流的轴：**行内轴（inline axis）**和**块轴（block axis）**。它们源自文字与段落在文档中的推进方式。

![A sheet of paper showing several paragraphs and a heading.](../../images/02_rendering_logic_i_03_01_a_sheet_of_paper_showing_the_lyrics_to_the_fresh_prince_of_bel_air_written_across_several_paragraphs_with_the_title_will_s_story.png)

在横排英文中，字符和单词沿一行从左向右前进，这就是**行内轴**；各行和段落再从上向下堆叠，这就是**块轴**。

![The same page annotated with its block and inline directions.](../../images/02_rendering_logic_i_03_02_the_same_page_as_earlier_but_with_animated_annotations_labels_show_the_block_direction_vertical_and_the_inline_direction_horizontal.png)

![Illustration of people waiting side by side in a line.](../../images/02_rendering_logic_i_03_17_illustration_of_people_waiting_in_line_as_if_at_a_bank_or_store.png)

很容易把“行内就是水平、块就是垂直”记成固定规则，但它只适用于横排书写模式。每条轴对应的物理方向取决于 `writing-mode` 和 `direction`：

- 当 `writing-mode: horizontal-tb` 且文字从左向右时，行内起点在左侧，块起点在顶部。
- 当 `writing-mode: horizontal-tb` 且文字从右向左时，行内起点变到右侧，块起点仍在顶部。
- 当 `writing-mode: vertical-rl` 时，行内轴通常从上向下，而一列列内容沿块轴从右向左推进。

因此，这两条轴描述的是内容流，而不是固定的屏幕坐标。

## 逻辑属性

物理属性直接指定一个固定方向：

```css
.card {
  margin-top: 24px;
  padding-left: 16px;
  border-right: 1px solid;
  width: 40rem;
}
```

逻辑属性则根据元素的书写模式描述同一个盒子：

```css
.card {
  margin-block-start: 24px;
  padding-inline-start: 16px;
  border-inline-end: 1px solid;
  inline-size: 40rem;
}
```

在从左向右的横排文字中，常见映射关系是：

- `block-start` → 上
- `block-end` → 下
- `inline-start` → 左
- `inline-end` → 右
- `inline-size` → 宽度
- `block-size` → 高度

书写模式或文字方向改变后，这些映射也会改变。因此，逻辑属性很适合多语言界面，也适合可能改为竖排显示的组件。

逻辑简写可以简洁地表达对称间距：

```css
.article {
  max-inline-size: 65ch;
  margin-inline: auto;
  padding-block: 2rem;
  padding-inline: 1.25rem;
}
```

`margin-inline` 同时设置行内轴两侧，`padding-block` 同时设置块轴两侧。margin、padding、border、尺寸、定位偏移以及部分圆角属性都提供了同一套逻辑词汇。

浏览器默认样式经常使用逻辑声明，原因也在这里。段落的默认间距可以不假设哪个物理方向才是“下方”：

```css
p {
  display: block;
  margin-block: 1em;
  margin-inline: 0;
}
```

物理属性和逻辑属性并不是两套互不相关的间距。它们最终会映射到同一组实际边；如果两条声明指向同一边，就在映射完成后由层叠决定胜负：

```css
.example {
  margin-left: 8px;
  margin-inline-start: 16px;
}
```

在从左向右的横排文字中，两条声明都设置左外边距，所以后者胜出；在从右向左的文字中，它们会设置不同的边。因此，在同一规则里混用两套坐标会增加理解难度；一个组件最好统一采用其中一套。

现代浏览器已经广泛支持逻辑属性。完整的属性映射可以参考 [MDN 的逻辑属性指南](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Logical_properties_and_values)。

## 练习

看下面这个可复用提示框：

```css
.notice {
  border-inline-start: 4px solid rebeccapurple;
  padding-inline-start: 1rem;
  margin-block: 2rem;
}
```

在以下环境中，边框和间距分别位于哪里？

1. 从左向右的横排英文
2. 从右向左的横排阿拉伯文
3. `writing-mode: vertical-rl`

### 解答

1. 在从左向右的横排文字中，边框和内边距位于左侧，外边距位于上、下两侧。
2. 在从右向左的横排文字中，边框和内边距移到右侧，块轴外边距仍位于上、下两侧。
3. 在 `vertical-rl` 中，行内起点通常位于顶部，所以边框和内边距移到顶部；块轴改为水平方向，因此 `margin-block` 会在左、右两侧留出空间。

这条规则表达的是同一个语义意图——强调阅读行的起点——却没有把它绑定到某个物理方向。
