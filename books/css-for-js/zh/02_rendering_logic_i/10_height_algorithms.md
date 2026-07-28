# 高度算法

常规流中的自动宽度和自动高度并不使用同一套算法。

非替换块的 `width: auto` 通常会沿行内轴伸展。它的初始 `height` 同样是 `auto`，但自动块尺寸通常会增长到足以容纳参与常规流的内容。它**不等于** `height: min-content`；`auto` 是一条由当前布局模式决定具体行为的上下文指令。

这种由内容驱动的行为通常正是页面所需的。文字可能换行，翻译可能变长，用户选择的字号也可能改变：

```html
<style>
  section {
    height: 100px;
    max-width: 300px;
    border: 2px solid;
  }
</style>

<section>
  A fixed height cannot guarantee that an unknown amount of content will fit.
  More text, a narrower screen, or larger fonts can make this content overflow.
</section>
```

显式高度约束的是盒子，而不是它的内容。溢出内容默认仍然可见，并可能与后续内容重叠。

如果需要一个仍可增长的下限，应优先使用 `min-height` 或对应的逻辑属性：

```css
.card {
  min-block-size: 8rem;
}
```

只有当尺寸本身就是需求时才使用固定高度，例如尺寸已知的媒体视口；不要用它猜测文本需要多少空间。

## 百分比高度需要确定的参照

百分比宽度通常可以解析，因为普通块的包含块往往有确定的行内尺寸。块尺寸经常由内容决定，所以百分比高度多了一项要求。

```html
<style>
  .parent {
    height: 400px;
  }

  .child {
    height: 50%;
  }
</style>

<div class="parent">
  <div class="child">I am 200px tall.</div>
</div>
```

父元素提供了确定的 400px 高度，因此子元素的 50% 可以解析为 200px。

如果包含块高度为 `auto`，并且依赖自身内容，常规流中的百分比高度就无法把它当作参照。这个百分比会表现为 `auto`：

```css
.parent {
  height: auto;
}

.child {
  height: 50%; /* behaves as auto in this context */
}
```

这样可以避免循环计算：子元素向父元素询问百分比高度，父元素又向子元素询问自己应该多高。

### 建立百分比高度链

确实需要百分比尺寸时，从当前元素一直到某个确定基准之间，每个相关包含块都必须有可解析的高度：

```css
html,
body,
#app {
  height: 100%;
}

body {
  margin: 0;
}

.app-shell {
  min-height: 100%;
}
```

根元素的百分比高度以初始包含块为基准；`body` 根据 `html` 解析，`#app` 根据 `body` 解析，最终 `.app-shell` 才能根据 `#app` 解析。

这里的 ID 只是示例；实际代码应只包含应用真正渲染的包装元素。链条中漏掉任何一层，后代的百分比块尺寸都会再次变成不确定值。

## 视口单位

如果目标参照本来就是视口，使用视口单位可以绕开祖先高度链：

```css
.page {
  min-height: 100vh;
  min-height: 100svh;
}
```

现代 CSS 区分了几种视口高度：

- `100lvh` 使用**大视口**，相当于可收起的浏览器控件已经隐藏。
- `100svh` 使用**小视口**，相当于这些控件仍然显示。
- `100dvh` 使用**动态视口**，会随控件展开或收起而变化。
- `100vh` 是传统/默认视口单位，现代规范把它定义为相对于大视口。

`svh` 稳定，而且有助于避免内容被展开的浏览器控件遮住，但控件收起后可能留下额外空间。`dvh` 更贴近当前可见视口，却可能在用户滚动时触发尺寸变化。应根据“稳定”与“精确跟随可见高度”哪一个更重要来选择。

示例中较早的 `100vh` 声明用于兼容不认识新单位的浏览器；浏览器支持后一个声明时，后者会胜出。

[CSS Values 规范](https://www.w3.org/TR/css-values-4/#viewport-relative-lengths) 定义了大、小和动态视口变体。

## 不固定内容高度的页脚贴底

常见的页面外壳需要在内容较少时把页脚保持在视口底部附近，在内容较多时又让页脚自然排到页面末尾：

![A page with plenty of content and a footer after it.](../../images/02_rendering_logic_i_10_01_illustration_of_a_website_with_a_lot_of_content_and_a_footer_stuck_to_the_bottom_of_the_screen.png)

![A short page whose footer still reaches the bottom of the viewport.](../../images/02_rendering_logic_i_10_02_illustration_of_a_website_with_a_bit_of_content_and_a_footer_stuck_to_the_bottom_of_the_screen.png)

可以结合最小视口高度与 Flexbox：

```html
<style>
  body {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    min-height: 100dvh;
    margin: 0;
  }

  main {
    flex: 1;
  }
</style>

<header>Site header</header>
<main>Page content</main>
<footer>Site footer</footer>
```

`min-height` 至少提供一屏空间，同时仍允许 body 继续增长。`main` 会消耗 Flex 列中的空闲空间，只在确实存在空闲空间时把页脚推到底部；长内容仍参与常规流，并把页脚自然推到后面。

绝对定位不适合作为这个模式的默认方案，因为它会把页脚移出常规流，并可能让页脚覆盖内容。

## 练习

判断每种情况下子元素的高度：

```css
.parent {
  height: auto;
}

.child {
  height: 50%;
  min-height: 120px;
}
```

1. 子元素内容自然需要 80px。
2. 父元素改为 `height: 400px`。
3. 在第二种情况下，子元素又改为 `height: 75%` 和 `max-height: 240px`。

### 解答

1. 父元素没有确定高度，所以 50% 表现为 `auto`。自动得到的 80px 随后被 `min-height` 提高到 120px。
2. 百分比解析为 200px。它高于 120px 最小值，因此实际高度为 200px。
3. 400px 的 75% 是 300px，但 `max-height` 会把它限制为 240px。
