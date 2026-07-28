# 外边距折叠规则

外边距折叠并不是“附近的 margin 都会合并”这样一条泛化规则。它是块布局中的特定机制。可靠的分析方法是依次确认：

1. 哪些块轴外边距边缘彼此相接
2. 这些盒子是否参与同一个块格式化上下文
3. 边缘之间是否有边框、内边距、行盒、间隙清除或确定尺寸

## 折叠沿块轴发生

在常见的 `horizontal-tb` 书写模式中，块轴外边距就是物理上的上、下外边距：

```html
<style>
  p {
    margin-block: 24px;
  }
</style>

<p>Paragraph one</p>
<p>Paragraph two</p>
```

间隔为 24px，因为第一个段落的块结束外边距会与第二个段落的块起点外边距折叠。

行内轴外边距不会折叠。因此，在横排文字中，左、右外边距会正常相加。

更精确的规则针对块轴，而不是永远固定的垂直方向。在 `writing-mode: vertical-rl` 中，块从右向左水平推进，因此对应的物理右、左块外边距可以折叠：

```html
<style>
  .vertical {
    writing-mode: vertical-rl;
  }

  .vertical p {
    margin-block: 24px;
  }
</style>

<div class="vertical">
  <p>第一段</p>
  <p>第二段</p>
</div>
```

使用逻辑属性可以让规则始终跟随当前书写模式。

## 只有块布局参与者会折叠

折叠发生在块格式化上下文中、参与常规流的块级盒相接外边距之间。下面几类情况不参与：

- 浮动盒和绝对定位盒的外边距不会折叠。
- Flex 项之间的外边距不会折叠。
- Grid 项之间的外边距不会折叠。
- 行内级盒与 inline-block 盒的外边距不会折叠。

例如：

```html
<style>
  .stack {
    display: flex;
    flex-direction: column;
  }

  .stack > p {
    margin-block: 24px;
  }
</style>

<div class="stack">
  <p>Paragraph one</p>
  <p>Paragraph two</p>
</div>
```

两个 Flex 项各贡献 24px，因此两个边框盒之间的空间是 48px。

这里有一个细微区别：块级 Flex 或 Grid **容器**仍然在父级布局中扮演外部角色，它自己的外侧 margin 仍可能与常规流块兄弟折叠。Flex/Grid 阻止的是容器与其项目之间，以及项目彼此之间的折叠。

## 情况一：相邻兄弟

最常见的折叠发生在一个常规流块的块结束外边距，与下一个常规流块兄弟的块起点外边距之间：

```css
.first {
  margin-block-end: 32px;
}

.second {
  margin-block-start: 20px;
}
```

如果两条边相接，折叠结果是 32px。

这里的“相邻”指生成盒与格式化上下文，而不只是元素节点在 DOM 中紧挨着。为了越过浮动而应用到后一个块上的 clearance，会阻止其块起点外边距与前一个兄弟的块结束外边距折叠；插入的行盒也会隔开外边距。反过来，位于两个兄弟之间的空块，可能让自身起点和结束外边距折叠，并一起加入同一个折叠集合。

内容应使用有语义的元素，间距应交给 CSS。`<br>` 表示文本内部的换行，不是间距组件。

## 情况二：父元素与第一个或最后一个子元素

仅仅嵌套一层并不会形成屏障。如果父元素与第一个参与常规流的块子元素之间，没有块起点边框、内边距、行内内容或 clearance，父元素的块起点外边距可以与子元素的块起点外边距折叠：

```html
<style>
  .card {
    background: lavender;
  }

  .card h2 {
    margin-block-start: 32px;
  }
</style>

<section class="card">
  <h2>Card title</h2>
</section>
```

标题外边距可能穿过 section 折叠。它不会在标题上方生成一块紫色背景空间，而是出现在 section 外部，让整个 section 移动。

块结束侧也有类似规则。当满足以下条件时，父元素的块结束外边距可以与最后一个常规流块子元素的块结束外边距折叠：

- 两者之间没有块结束边框或内边距
- 父元素高度为 auto，而且没有生效的最小高度
- 没有其他内容或 clearance 隔开两条边

这种行为并不意味着 margin “只属于兄弟”，也不意味着声明被移动到了父元素。子元素的计算外边距仍在子元素上；只是布局算法把相接的外边距边缘放入了同一个折叠集合。

### 阻止父子折叠的屏障

在两条边之间添加实际材料，就能让它们不再相接：

```css
.card {
  padding-block-start: 1px;
}
```

块起点边框也可以：

```css
.card {
  border-block-start: 1px solid transparent;
}
```

两种方法都会真实改变盒模型。只有设计本身确实需要这条内边距或边框时才应使用。

第一个块子元素之前的行内内容会生成行盒，同样能隔开起点外边距。在块结束侧，确定的 `height` 或非零 `min-height` 可能在子元素与父元素边缘之间留下内容盒空间，从而阻止最后一个子元素的折叠。

## 情况三：空块

当中间没有任何分隔物时，一个空块自己的块起点和块结束外边距可以彼此折叠：

```html
<style>
  .spacer {
    margin-block-start: 20px;
    margin-block-end: 40px;
  }
</style>

<p>Before</p>
<div class="spacer"></div>
<p>After</p>
```

如果 `.spacer` 没有边框、内边距、行内内容、高度或生效的最小高度，两条外边距会折叠。它们还可能继续与相接的段落外边距合并，形成一个包含多条 margin 的集合。

只为视觉间距创建空元素通常是设计异味；应把间距规则放在真实的布局关系上。不过，元素也可能因为条件渲染而变空，所以仍然需要理解这个情况。

## 块格式化上下文形成边界

建立新**块格式化上下文（BFC）**的盒子，会阻止自身外边距与常规流子元素外边距折叠。

最明确的工具是 `display: flow-root`：

```css
.card {
  display: flow-root;
}

.card h2 {
  margin-block-start: 32px;
}
```

现在标题外边距会留在卡片内部。

很多其他特性也会建立块格式化上下文，包括浮动、绝对定位、inline-block、`contain: layout`，以及把块的 `overflow` 设为 `auto`、`scroll` 或 `hidden` 等值。

如果并不打算裁剪内容，就不要只为了修复外边距折叠而使用 `overflow: hidden`。它可能隐藏焦点环、阴影和其他溢出内容。`overflow: clip` 本身不会建立块格式化上下文；如果既要裁剪又要格式化边界，可以与 `display: flow-root` 结合。

[块格式化上下文指南](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Display/Block_formatting_context) 列出了完整的触发条件以及它们的其他影响。

## 两条以上的外边距也能合并

父子规则和兄弟规则可以组合：

```html
<style>
  header {
    margin-block-end: 10px;
  }

  header h1 {
    margin-block-end: 20px;
  }

  section {
    margin-block-start: 30px;
  }

  section p {
    margin-block-start: 40px;
  }
</style>

<header>
  <h1>My project</h1>
</header>
<section>
  <p>Hello world</p>
</section>
```

如果没有边框、内边距、内容或格式化上下文边界隔开这些边，四条 margin 都可以属于同一个折叠集合。只有正值时，最大值胜出，所以实际间隔是 40px，而不是 100px。

零仍然是一个 margin 值，也可以参与集合。因此，第一个子元素的正外边距可能出现在自身 margin 为零的父元素之外。

## 正值与负值

任意折叠集合都可以用下面的公式计算：

```text
largest positive margin (or 0)
+ most negative margin (or 0)
```

例如：

- `24px` 与 `40px` 折叠为 `40px`。
- `-12px` 与 `-30px` 折叠为 `-30px`。
- `40px` 与 `-12px` 折叠为 `28px`。
- `10px`、`50px`、`-20px`、`-30px` 折叠为 `20px`。

只有最大的正值和最负的负值影响结果。其他 margin 仍然属于折叠集合，却不会继续加到实际尺寸上。

```html
<style>
  header {
    margin-block-end: -20px;
  }

  header h1 {
    margin-block-end: 10px;
  }

  section {
    margin-block-start: -10px;
  }

  section p {
    margin-block-start: 30px;
  }
</style>

<header>
  <h1>My project</h1>
</header>
<section>
  <p>Hello world</p>
</section>
```

最大正值是 30px，最负值是 -20px，所以折叠结果为 10px。

## 调试清单

遇到意外间距时：

1. 确认盒子处于普通块布局中。
2. 根据当前书写模式，把物理方向换算成块轴和行内轴。
3. 找出所有相接 margin，包括父元素和空块的 margin。
4. 查找边缘之间的边框、内边距、行盒、clearance、高度或格式化上下文。
5. 使用正负值公式化简折叠集合。
6. 临时为可疑父元素添加 `display: flow-root`。如果结果改变，就说明父子折叠参与其中。

浏览器开发者工具会显示每条声明的 margin，而不是生成一条简化后的“折叠 margin”声明。应当把盒子高亮结果与这套布局模型结合起来分析。

更精炼、接近规范的总结可以参考 [MDN 的外边距折叠指南](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model/Margin_collapsing)。
