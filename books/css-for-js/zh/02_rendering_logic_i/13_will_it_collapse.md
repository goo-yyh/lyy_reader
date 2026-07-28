# 它会折叠吗？

建立外边距折叠直觉的最好方法，是先预测具体结果，再一次只改变一个条件。

对下面每个情况回答两个问题：

1. 哪些 margin 会加入同一个折叠集合？
2. 最终间隔是多少，或者 margin 会出现在哪里？

除非题目另有说明，都假设采用从左向右的横排书写模式。

## 情况一：常规流兄弟

```html
<style>
  .one {
    margin-block-end: 32px;
  }

  .two {
    margin-block-start: 20px;
  }
</style>

<div class="one">One</div>
<div class="two">Two</div>
```

## 情况二：Flex 列中的同一组 margin

```html
<style>
  .stack {
    display: flex;
    flex-direction: column;
  }

  .one {
    margin-block-end: 32px;
  }

  .two {
    margin-block-start: 20px;
  }
</style>

<div class="stack">
  <div class="one">One</div>
  <div class="two">Two</div>
</div>
```

## 情况三：第一个子元素

```html
<style>
  .before {
    height: 10px;
    background: silver;
  }

  .card {
    background: lavender;
  }

  .card h2 {
    margin: 24px 0 0;
  }
</style>

<div class="before"></div>
<section class="card">
  <h2>Card title</h2>
</section>
```

这 24px 在视觉上位于淡紫色背景内部，还是卡片外部？

## 情况四：一像素内边距

沿用上一题的 HTML，但加入：

```css
.card {
  padding-block-start: 1px;
}
```

现在标题的 24px 外边距出现在哪里？

## 情况五：格式化上下文边界

回到情况三，去掉 padding，再加入：

```css
.card {
  display: flow-root;
}
```

它与情况四有何不同？

## 情况六：空块

```html
<style>
  .before {
    margin-block-end: 30px;
  }

  .spacer {
    margin-block-start: 20px;
    margin-block-end: 40px;
  }

  .after {
    margin-block-start: 10px;
  }
</style>

<div class="before">Before</div>
<div class="spacer"></div>
<div class="after">After</div>
```

两个包含文本的盒子之间有多少空间？

## 情况七：正、负外边距

```html
<style>
  .before {
    margin-block-end: 40px;
  }

  .spacer {
    margin-block-start: 10px;
    margin-block-end: -24px;
  }

  .after {
    margin-block-start: -12px;
  }
</style>

<div class="before">Before</div>
<div class="spacer"></div>
<div class="after">After</div>
```

折叠结果是多少？

## 情况八：竖排书写

```html
<style>
  .columns {
    writing-mode: vertical-rl;
  }

  .one {
    margin-block-end: 18px;
  }

  .two {
    margin-block-start: 30px;
  }
</style>

<div class="columns">
  <div class="one">第一列</div>
  <div class="two">第二列</div>
</div>
```

间隔出现在哪个物理方向？大小是多少？

## 解答

### 情况一

第一个盒子的 32px 块结束外边距，与第二个盒子的 20px 块起点外边距折叠。两者都是正值，因此较大值胜出。间隔为 **32px**。

### 情况二

两个盒子都是 Flex 项。Flex 项的外边距不会折叠，所以两者相加，间隔为 **52px**。

### 情况三

section 没有块起点边框、内边距、行内内容或新的格式化上下文。第一个子元素的块起点外边距会穿过它折叠。

24px 间隔出现在淡紫色背景**外部**，位于 `.before` 与卡片之间。即使共享外边距最终在父元素外部实现，声明本身仍属于标题。

### 情况四

1px 内边距把父元素的块起点边缘与标题外边距隔开。卡片会紧接在 `.before` 后面开始，而标题位于淡紫色盒子内部向下 **25px** 的位置：1px padding 加 24px margin。

### 情况五

`display: flow-root` 建立块格式化上下文，因此子元素外边距无法与父元素折叠。卡片同样紧接在 `.before` 后开始，而 24px 外边距留在卡片内部。

与情况四不同，这里没有添加内边距，所以内容偏移是 24px，而不是 25px。如果目标只是建立格式化边界，而不是增加真实盒模型空间，应使用 `flow-root`。

### 情况六

空的 `.spacer` 没有边框、内边距、内容、高度或生效的最小高度，因此它的起点和结束外边距彼此折叠，并继续与 `.before`、`.after` 的相接外边距合并。

折叠集合包含 `30px`、`20px`、`40px` 和 `10px`。它们都是正值，所以最大值胜出，间隔为 **40px**。

### 情况七

空 spacer 再次连接了四条外边距。最大正值是 40px，最负值是 -24px。-12px 不会继续重复相减；只有最负的成员影响结果。

最终为 `40px + -24px`，也就是 **16px**。

### 情况八

在 `vertical-rl` 中，块轴从右向左水平推进。因此，相接的块外边距会在两列之间形成水平间隔，并折叠为较大的 **30px**。

### 有意识地验证

把任意一题复制到一个小文档中并检查盒子，然后一次只改一个变量：

- 加入 `padding-block-start: 1px`。
- 加入 `display: flow-root`。
- 把父元素改为 `display: flex`。
- 为这个空块设置 `min-block-size: 1px`。
- 把一个正外边距改为负值。

如果结果与预测不同，先找出哪条边不再相接，再继续修改其他变量。这样建立的模型，比死记孤立截图更可靠。
