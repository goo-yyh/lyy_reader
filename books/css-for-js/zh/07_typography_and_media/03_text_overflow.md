# 文字换行与溢出

文字通常会在**软换行机会**处折行，这些机会由 Unicode、内容语言和 CSS 共同决定。英文中的空格是常见换行点，其他书写系统则有各自的规则；只有当一行放不下内容时，浏览器才会真正换行。

```html
<p>
  The annual plan costs <span class="nowrap">$10 USD</span> per month.
</p>
```

```css
.nowrap {
  white-space: nowrap;
}
```

只有当几个部分确实不可分割时，才应创建不换行组合。`&nbsp;` 可以连接很短的词组，但对可复用组件而言，CSS 的意图更清楚。不要用不换行空格制造缩进。

## 长单词与标识符

URL、哈希、文件名和用户生成的标识符可能没有合适的换行点。正文应先按正常规则换行，再为异常长字符串增加紧急断点：

```css
.prose {
  overflow-wrap: anywhere;
}
```

`overflow-wrap: anywhere` 允许浏览器在无法容纳的不可分割序列中选择断点。这些额外断点也会参与元素的最小内容尺寸计算，因此元素可以在 Grid 或 Flexbox 中继续收缩。

较早的 `break-word` 会产生近似的视觉换行，但它的紧急断点不会影响最小内容尺寸。在狭窄布局轨道里，这个区别很重要：

```css
.legacy-behavior {
  overflow-wrap: break-word;
}

.flex-child {
  min-inline-size: 0;
  overflow-wrap: anywhere;
}
```

`word-break: break-all` 更激进，即使存在更好的换行位置，也可能拆开普通单词。它只适合数据型字符串，不适合正文。`word-break: keep-all` 可以阻止中日韩文字内部换行；只有内容语言和设计确实需要时才应使用。

这些规则定义在 [CSS Text](https://www.w3.org/TR/css-text-4/) 中。

## 连字符断词

自动断词会在符合语言规则的位置插入一个视觉连字符。插入的符号并不属于复制后的文本：

```html
<html lang="en">
  <body>
    <p class="article-copy">
      Antidisestablishmentarianism is deliberately long.
    </p>
  </body>
</html>
```

```css
.article-copy {
  hyphens: auto;
  overflow-wrap: anywhere;
}
```

语言声明不可缺少，因为不同语言使用不同词典和断词规则。不同浏览器和已安装语言数据仍可能产生不同结果，所以保留 `overflow-wrap` 作为安全网很有价值。

如果要明确提供一个可断开位置，可以插入软连字符 `&shy;`。它通常不可见，只在单词于此处断开时显示。不要在普通正文中手工插入可见的 `-`，否则它会进入复制和搜索结果。

## 平衡标题与舒适正文

短标题在各行宽度更平衡时通常更好看；较长正文则适合减少突兀的末行，而不是反复平衡整个段落：

```css
h1,
h2 {
  text-wrap: balance;
}

p {
  text-wrap: pretty;
}
```

这些值属于呈现增强。浏览器退回普通换行时，布局仍必须易读；也不要对很长的内容使用 `balance`，因为平衡算法的搜索范围有限，还会产生额外工作。

## 单行省略

单行省略需要同时满足四个条件：

1. 盒子的行内尺寸受到约束；
2. 禁止换行；
3. 裁掉溢出内容；
4. 请求 `text-overflow: ellipsis`。

```css
.one-line {
  max-inline-size: 18rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
```

在 Flexbox 或 Grid 中，项目可能因为内容而拒绝继续变窄。需要重置它的自动最小尺寸：

```css
.row {
  display: flex;
  gap: 0.75rem;
}

.row__label {
  min-inline-size: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
```

`text-overflow` 只改变绘制结果，不会修改 DOM 字符串。被遮住的文字仍然存在，但键盘、触摸和屏幕放大用户都需要可靠的查看方式。不要只依赖 `title` 属性。可以在获得焦点时恢复换行、提供明确的展开按钮，或在相邻详情区域显示完整值。

## 多行截断

目前稳定的跨浏览器写法仍使用带前缀的兼容语法：

```css
.three-lines {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
}
```

标准化的 `line-clamp` 简写定义在 [CSS Overflow](https://www.w3.org/TR/css-overflow-4/#propdef-line-clamp) 中，但在各实现继续收敛期间，带前缀形式仍是实用基线。可以渐进升级：

```css
@supports (line-clamp: 3) {
  .three-lines {
    display: block;
    line-clamp: 3;
  }
}
```

被截断的 Flex 项目不应被拉伸到人为指定的高度：

```css
.flex-card {
  display: flex;
}

.flex-card__summary {
  align-self: flex-start;
  min-block-size: 0;
}
```

截断适合预览，不适合操作说明、错误信息、法律文本，以及做决定时必须查看的数据。

## 练习：稳健的文章卡片

创建一张卡片：标题保持单行，摘要最多显示三行；卡片必须能在网格中收缩，并通过原生折叠区域提供完整文本。

```html
<article class="card">
  <h2 class="card__title">
    A deliberately long title that may not fit in a narrow card
  </h2>

  <p class="card__excerpt">
    Good truncation preserves the layout without pretending that hidden
    information has disappeared. A reader must still have a clear route to the
    complete content.
  </p>

  <details>
    <summary>Read the complete excerpt</summary>
    <p>
      Good truncation preserves the layout without pretending that hidden
      information has disappeared. A reader must still have a clear route to
      the complete content.
    </p>
  </details>
</article>
```

```css
.card {
  min-inline-size: 0;
  max-inline-size: 22rem;
  padding: 1rem;
  border: 1px solid;
  border-radius: 0.75rem;
}

.card__title {
  overflow: hidden;
  text-overflow: ellipsis;
  text-wrap: nowrap;
}

.card__excerpt {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
}
```
