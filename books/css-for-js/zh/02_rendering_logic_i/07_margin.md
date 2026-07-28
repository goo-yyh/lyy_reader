# 外边距

外边距位于元素边框之外。它把盒子与周围内容分开，元素背景不会绘制到这个区域中。

margin 与 padding 一样，采用一到四个值的简写模式：

```css
.even {
  margin: 20px;
}

.vertical-and-horizontal {
  margin: 20px 12px;
}

.four-sides {
  margin: 8px 16px 24px 32px;
}
```

物理长写属性和逻辑长写属性都可以使用：

```css
.physical {
  margin-top: 10px;
  margin-right: 20px;
  margin-bottom: 30px;
  margin-left: 40px;
}

.logical {
  margin-block-start: 10px;
  margin-inline-end: 20px;
  margin-block-end: 30px;
  margin-inline-start: 40px;
}
```

与 padding 不同，margin 接受负值和 `auto` 关键字。百分比 margin 与百分比 padding 一样，根据包含块的行内尺寸解析。

## 负外边距

正外边距要求更多间隔；负外边距会缩小间隔，并可能让盒子彼此重叠。

先看一个带负块起点外边距的盒子：

```html
<style>
  .notice {
    margin-block-start: -24px;
    border: 2px solid deeppink;
  }
</style>

<main>
  <p>Content before the notice.</p>
  <aside class="notice">Important notice</aside>
  <p>Content after the notice.</p>
</main>
```

提示框会向前面的内容靠近。由于它仍然参与常规流，后面的段落会接在提示框新的外边距盒位置之后布局。

负块结束外边距的作用重点不同：

```css
.notice {
  margin-block-end: -24px;
}
```

提示框自身仍从普通位置开始，但它要求在自己后方保留更少空间，因此后续内容会向它靠近，甚至与它重叠。

这与 transform 不同：

```css
.notice {
  transform: translateY(-24px);
}
```

transform 在布局完成后移动绘制结果。提示框原来的布局空间仍然保留，后续内容不会前移去填补它。负外边距会参与布局；transform 不会改变常规流几何。

负外边距可以实现有意的重叠和边缘对齐，但也可能掩盖间距错误。如果能够控制多余间距的来源，优先从源头修正。

## 自动外边距

在普通块布局中，行内轴上的 `auto` 外边距会吸收可用空闲空间。两侧都为 auto 时，它们平分这部分空间：

```html
<style>
  .content {
    inline-size: min(40rem, 90%);
    margin-inline: auto;
    border: 2px solid;
  }
</style>

<main>
  <section class="content">
    Centered content
  </section>
</main>
```

section 比包含块窄，因此行内轴上还有剩余空间。`margin-inline-start: auto` 和 `margin-inline-end: auto` 各取得一半，最终让 section 居中。

“必须有剩余空间”这一点很重要。普通块的 `inline-size: auto` 本来就会伸展并使用可用行内空间；这种情况下通常没有空间可供分配，行内 auto 外边距会解析为零。

在普通块流中，块轴上的 `auto` 外边距解析为零。Flexbox 和 Grid 会赋予 auto 外边距不同能力，所以必须结合当前布局上下文理解 `auto`。

即使有了 Flexbox 和 Grid，auto 外边距仍然有价值。它可以只让某个常规流块居中，而不改变所有兄弟元素的布局方式。

## 外边距折叠

块布局中的块轴外边距有时会发生**折叠**：相邻外边距区域彼此重叠，而不是相加。

```css
.first {
  margin-block-end: 32px;
}

.second {
  margin-block-start: 20px;
}
```

在通常的折叠条件下，间隔是 32px，而不是 52px。Flex 项、Grid 项的外边距不会折叠，行内轴外边距也不会折叠。后面的文章会完整展开这些规则。

## 练习

一个宽 600px 的容器中有下面这张卡片：

```css
.shell {
  inline-size: 600px;
}

.card {
  box-sizing: content-box;
  inline-size: 400px;
  padding-inline: 16px;
  border-inline: 4px solid;
  margin-inline: auto;
}
```

两侧 auto 外边距各是多少？如果 `.card` 改用 `border-box`，结果会怎样？

### 解答

使用 `content-box` 时，卡片的边框盒宽度为：

```text
400px content + 32px padding + 8px border = 440px
```

容器剩余 160px，因此两侧 auto 外边距各为 80px。

使用 `border-box` 时，声明的 400px 已经包含内边距和边框。容器剩余 200px，因此两侧 auto 外边距各为 100px。
