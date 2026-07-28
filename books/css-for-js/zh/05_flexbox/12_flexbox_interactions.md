# Flexbox 与其他布局机制的交互

Flexbox 并不会孤立运行。定位、溢出、外边距和堆叠分别与 Flex 格式化上下文存在明确的交互规则。

## 绝对定位与固定定位子元素会离开 Flex 布局

Flex 容器中绝对定位的直接子元素会脱离常规流，不再作为 Flex 项目参与布局：

```html
<section class="page-row">
  <main>Main content</main>
  <button class="help-button" type="button">
    Help
  </button>
</section>
```

```css
.page-row {
  display: flex;
}

.page-row main {
  flex: 1;
}

.help-button {
  position: fixed;
  inset-inline-end: 1rem;
  inset-block-end: 1rem;
}
```

`main` 是唯一在流的 Flex 项目。即使为 `.help-button` 添加 `flex` 声明，也不会改变它的尺寸，更不会在 Flex 行中为它预留位置。

`position: fixed` 通常以视口为包含块。某些祖先元素（包括设置了变换的元素）可以建立不同的包含块，因此“固定”控件应放进真实应用外壳中测试。

绝对定位徽标通常以一个经过定位的 Flex 项目作为包含块：

```css
.card {
  position: relative;
  display: flex;
  align-items: center;
}

.badge {
  position: absolute;
  inset-block-start: 0.5rem;
  inset-inline-end: 0.5rem;
}
```

`.card` 仍是父容器中的 Flex 项目，同时也是自身在流子元素的 Flex 容器。`.badge` 相对 `.card` 定位，不占用 Flex 空间。如果徽标不能遮挡内容，应明确预留内边距。

如果 Flex 容器中绝对定位的子元素把所有 inset 都设为 `auto`，Flexbox 对齐可能影响它的静态位置矩形。这是专门的回退规则，生产定位不应依赖它来代替明确的 inset。

[Flexbox 规范的绝对定位子元素章节](https://www.w3.org/TR/css-flexbox-1/#abspos-items)定义了这项行为。

## 相对定位仍保留项目的流内位置

`position: relative` 不会把 Flex 项目移出常规流：

```css
.status {
  position: relative;
  inset-block-start: 0.25rem;
}
```

Flexbox 先把 `.status` 放到正常位置，定位布局再以偏移后的坐标绘制它；兄弟项目仍会为原始位置保留空间。因此，较大的相对偏移可能产生视觉重叠，却不会改变 Flex 计算。

## 粘性定位仍参与常规流

粘性元素会先参与 Flex 布局，再在滚动容器越过指定 inset 时进入吸附状态：

```css
.article-layout {
  display: flex;
  align-items: stretch;
  gap: 2rem;
}

.table-of-contents {
  flex: 0 0 14rem;
  align-self: flex-start;
  position: sticky;
  top: 1rem;
}
```

默认的交叉轴拉伸可能让侧边栏与文章同高，从而没有可供移动的空间。`align-self: flex-start` 让它的交叉轴尺寸重新由内容决定。显式设置 `height: fit-content` 可以产生类似结果，但对齐声明更直接地说明了为什么这个项目不应拉伸。

粘性定位相对于最近具有滚动机制的祖先工作，并不总是相对于视口。祖先的溢出设置、滚动范围不足，以及没有设置 `top` 等 inset，都是粘性定位看似失效的常见原因。

## Flex 项目的外边距不会折叠

相邻 Flex 项目之间的外边距不会折叠。Flex 容器的外边距也不会与其 Flex 项目的外边距折叠：

```html
<section class="column">
  <p>First paragraph.</p>
  <p>Second paragraph.</p>
  <p>Third paragraph.</p>
</section>
```

```css
.column {
  display: flex;
  flex-direction: column;
}

.column p {
  margin-block: 1rem;
}
```

两个段落之间的垂直间距是 `2rem`，而不是 `1rem`，因为两侧外边距都会保留。如果这段空间表达的是兄弟项目之间的关系，应优先在容器上使用 `gap`：

```css
.column {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.column p {
  margin: 0;
}
```

Flex 项目**内部**的后代元素如果参与普通块级格式化上下文，它们之间的外边距仍可能折叠。不折叠规则针对 Flex 项目本身，而不是所有后代。

## Flex 项目无需定位即可使用 z-index

Flex 项目的 `z-index` 只要不是 `auto`，即使 `position` 仍为 `static`，也会参与 Flex 项目堆叠并建立堆叠上下文：

```html
<section class="overlap">
  <div class="first"></div>
  <div class="second"></div>
</section>
```

```css
.overlap {
  display: flex;
}

.first,
.second {
  width: 6rem;
  height: 6rem;
}

.first {
  z-index: 2;
  background: slateblue;
}

.second {
  z-index: 1;
  margin-inline-start: -1.5rem;
  margin-block-start: 1.5rem;
  background: deeppink;
}
```

第一个项目会绘制在第二个项目上方，不需要再设置 `position: relative`。堆叠上下文仍会限制后代的堆叠范围；提高某个后代的 `z-index`，无法让它逃离祖先堆叠上下文并压过无关上下文。

## 练习：由第一栏决定高度

创建两个等宽栏目。第一栏决定容器高度；第二栏内容更多，必须在这个高度内独立滚动。

```html
<section class="comparison">
  <article class="column summary">
    <h2>Summary</h2>
    <p>This column determines the section's height.</p>
    <p>Its content remains in normal flow.</p>
  </article>

  <div class="column scroll-shell">
    <div
      class="scroll-content"
      role="region"
      aria-label="Alphabet list"
      tabindex="0"
    >
      <ol>
        <li>Item A</li>
        <li>Item B</li>
        <li>Item C</li>
        <li>Item D</li>
        <li>Item E</li>
        <li>Item F</li>
        <li>Item G</li>
        <li>Item H</li>
        <li>Item I</li>
        <li>Item J</li>
      </ol>
    </div>
  </div>
</section>
```

```css
.comparison {
  display: flex;
  align-items: stretch;
  gap: 2rem;
  overflow: hidden;
  border: 3px solid hotpink;
}

.column {
  flex: 1 1 0;
  min-width: 0;
}

.summary {
  padding: 1rem;
}

.scroll-shell {
  position: relative;
}

.scroll-content {
  position: absolute;
  inset: 0;
  overflow: auto;
  padding: 1rem;
}
```

绝对定位的 `.scroll-content` 不参与 section 的固有高度计算。因此，在流的摘要栏会决定 Flex 行的交叉轴尺寸，而拉伸对齐让 `.scroll-shell` 获得相同高度。定位子元素填满这个外壳，并在内部滚动。

这套方案有意识地组合了两种布局模式：Flexbox 建立等宽栏目与交叉轴尺寸；定位布局让长内容退出固有高度计算；溢出属性提供滚动。除了指针滚轮操作，还应测试滚动区域的键盘访问能力与可见焦点。
