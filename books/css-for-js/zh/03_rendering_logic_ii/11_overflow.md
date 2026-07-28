# 溢出

当内容延伸到盒子外部时，就产生了溢出。它可以分为：

- **墨水溢出**，例如阴影绘制到边框之外；
- **可滚动溢出**，例如文字或子盒子需要更多布局空间。

`overflow` 系列属性决定可滚动溢出是保持可见、被裁剪，还是能通过滚动访问。

## 为什么会溢出

块盒子通常会沿块轴增长，因此固定高度或最大高度是常见诱因：

```html
<style>
  .summary {
    max-height: 6rem;
    border: 3px solid;
  }
</style>

<div class="summary">
  <strong>Name:</strong>
  Pablo Diego José Francisco de Paula Juan Nepomuceno María de los
  Remedios Cipriano de la Santísima Trinidad Ruiz y Picasso
</div>
```

其他原因还包括固定宽度子元素、不可断开的字符串、媒体固有尺寸、transform、负 margin，以及 Flexbox 或 Grid 的最小尺寸规则。

可见溢出不会让后面的兄弟元素预留额外空间：

```html
<div class="summary">Long content that exceeds the maximum height…</div>
<p>This paragraph still starts after the summary's used box.</p>
```

因此溢出可能覆盖后续内容。正确处理并不总是裁剪；首先应判断容器应该增长、换行、滚动，还是确实需要隐藏多余部分。

## 五种取值

`overflow` 是 `overflow-x` 和 `overflow-y` 的简写。

| 值 | 是否裁剪 | 用户能否滚动 | 脚本/焦点能否滚动 | 是否为滚动容器 |
| --- | --- | --- | --- | --- |
| `visible` | 否 | 没有局部滚动器 | 否 | 否 |
| `hidden` | 是 | 没有普通滚动条/手势 | 是 | 是 |
| `clip` | 是 | 否 | 否 | 否 |
| `scroll` | 是 | 是 | 是 | 是 |
| `auto` | 需要时 | 需要时 | 是 | 是 |

### `visible`

这是初始值。内容可以绘制到 padding 边缘之外：

```css
.callout {
  overflow: visible;
}
```

当阴影或装饰等溢出是有意设计的，并且不会让内容难以阅读或造成意外的文档滚动时，可以使用它。

### `auto`

当盒子只应在内容放不下时获得滚动机制，应使用 `auto`：

```css
.log {
  max-height: 16rem;
  overflow: auto;
  overscroll-behavior: contain;
}
```

通常还需要约束尺寸；否则块元素往往会继续增长，而不是产生溢出。

### `scroll`

无论当前是否真的溢出，`scroll` 都会创建滚动机制：

```css
.results {
  height: 16rem;
  overflow-y: scroll;
  scrollbar-gutter: stable;
}
```

滚动条呈现取决于操作系统和输入设置。`scrollbar-gutter: stable` 可以为传统滚动条预留沟槽空间，减少布局跳动，但覆盖式滚动条的外观仍可能不同。

![传统滚动条可能在两条轴上都可见](../../images/03_rendering_logic_ii_11_01_visible_scrollbars_in_both_directions.png)

### `hidden`

`hidden` 会在 padding box 处裁剪并关闭普通用户滚动，但元素仍是滚动容器：

```html
<style>
  .strip {
    width: 12rem;
    overflow: hidden;
    white-space: nowrap;
  }
</style>

<div class="strip" id="strip">
  One two three four five six seven eight
</div>

<script>
  document.querySelector('#strip').scrollLeft = 80;
</script>
```

脚本、片段导航、`scrollIntoView()` 或焦点移动仍能改变它的滚动位置。这个区别会同时影响行为和粘性定位。

### `clip`

`clip` 会在**溢出裁剪边缘**裁剪，并禁止任何机制产生滚动：

```css
.decorative-frame {
  overflow: clip;
  overflow-clip-margin: 4px;
}
```

与 `hidden` 不同，`clip` 不会创建滚动容器，也不会建立新的格式化上下文。如果还需要包含浮动或隔离 margin 折叠，可以配合 `display: flow-root`：

```css
.cropped-component {
  display: flow-root;
  overflow: clip;
}
```

如果可聚焦内容或必要内容可能跑出可视区域，就不要使用 `clip`，因为没有滚动机制能把它重新显示出来。

## 分轴取值存在计算值联动

下面的写法看起来像“横向隐藏、纵向保持可见”：

```css
.wrapper {
  overflow-x: hidden;
  overflow-y: visible;
}
```

但它不会这样计算。当一条轴既不是 `visible` 也不是 `clip` 时，另一条轴上的 `visible` 会计算为 `auto`。同理，`clip` 与可滚动值配对时可能计算为 `hidden`。

非滚动组合可以使用 `clip` 与 `visible` 表达：

```css
.decorative-band {
  overflow-x: clip;
  overflow-y: visible;
}
```

应测试具体设计并检查计算值。如果内容可交互，即使只裁剪一条轴，也可能让焦点或点击目标不可达。

## 格式化上下文副作用

对于块容器，`auto`、`scroll` 和 `hidden` 会建立独立的块格式化上下文。这样可以防止浮动伸入滚动器，也避免每一步滚动都重新环绕内容。

这个副作用不同于：

- 为定位后代建立包含块；
- 建立层叠上下文；
- 成为滚动容器。

不要混用这些术语。

## 选择溢出处理方式

1. 所有内容都应可见时，让盒子增长。
2. 对不可断开的文本使用 `overflow-wrap: anywhere`。
3. 用 `max-width: 100%; height: auto` 约束媒体。
4. 对必须允许收缩的 Flex/Grid 子项使用 `min-width: 0`。
5. 对需要独立滚动的内容使用 `auto`。
6. 只有在允许程序化滚动时才使用 `hidden`。
7. 对有意且非交互的裁剪使用 `clip`。
8. 绝不要仅为了去掉滚动条而隐藏必要内容。

精确取值定义见 [CSS Overflow](https://www.w3.org/TR/css-overflow-3/#overflow-properties)。
