# 内置声明与继承

![Rendering Logic I cover](../../images/02_rendering_logic_i_01_cover.png)

CSS 并不是从一张白纸开始的。即使页面没有作者样式表，标题仍然醒目、段落之间仍有间距、链接仍带下划线，表单控件也可以正常使用。这些默认外观来自浏览器的 **user-agent stylesheet（用户代理样式表）**。

浏览器为段落设置的规则大致相当于：

```css
p {
  display: block;
  margin-block: 1em;
}
```

具体声明属于实现细节，会因浏览器、操作系统和元素状态而异。真正重要的是它在层叠中的位置：普通的作者样式通常会覆盖普通的用户代理样式。

```css
/* This author rule replaces the browser's paragraph margins. */
p {
  margin-block: 0;
}
```

默认样式还传达了有用的语义：标题与正文有所区别，链接容易识别，获得焦点的控件也有可见提示。CSS reset 可以让设计更可预测，但不加选择地清除所有默认值，也可能抹掉重要的交互线索。应当有目的地重置；删除焦点或链接样式时，一定要提供清晰可见的替代方案。

## 继承

有些 CSS 属性会把值从父元素传给后代。看一个包含强调文本的段落：

```html
<style>
  p {
    color: deeppink;
  }
</style>

<p>
  I know <em>you</em> are, but what am I?
</p>
```

尽管没有选择器直接选中 `<em>`，它仍然是粉色的。这是因为 `color` 是一个**可继承属性**：如果某个元素没有针对该属性的胜出声明，它会取得父元素的计算值。

继承与否由每个属性分别决定。`color`、`font-family`、`font-size`、`line-height` 等排版属性通常会继承；`border`、`padding`、`margin` 等盒模型属性通常不会：

```html
<style>
  p {
    border: 2px solid hotpink;
  }
</style>

<p>
  I know <em>you</em> are, but what am I?
</p>
```

这里只有段落带边框。如果 `border` 默认继承，每一层嵌套文本都会再生成一个边框。

可以把默认规则概括为：

- 如果属性可继承，且当前元素没有胜出声明，就使用父元素的计算值。
- 如果属性不可继承，且当前元素没有胜出声明，就使用该属性的初始值。

这里的“计算值”很关键。继承不是原样复制父元素声明中的文本；浏览器会先解析相对单位、自定义属性等依赖，再把得到的计算值传给子元素。

```html
<style>
  main {
    font-size: 1.25rem;
  }
</style>

<main>
  Parent text
  <p>
    Child text
    <span>Grandchild text</span>
  </p>
</main>
```

段落从 `<main>` 继承，`<span>` 再从段落继承。继承沿文档树逐级读取直接父元素；它不会沿着选择器名称、组件导入关系，也不会改从恰好建立包含块的元素那里取值。

属性参考文档的正式定义中有一个 **Inherited** 字段，可以用它判断属性是否默认继承。[MDN 的继承指南](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Inheritance) 对这套模型有更完整的说明。

## 显式指定默认行为

每个 CSS 属性都接受几种全局关键字：

```css
.example {
  color: inherit;
  border-color: initial;
  font-weight: unset;
  background: revert;
}
```

- `inherit` 取得父元素的计算值，即使该属性通常并不继承。
- `initial` 使用规范为该属性定义的初始值；它不一定等于浏览器为某种 HTML 元素设置的默认样式。
- `unset` 对可继承属性相当于 `inherit`，对不可继承属性相当于 `initial`。
- `revert` 把属性回退到更低的层叠来源，通常会重新显露用户样式或用户代理样式。

当更具体的规则打断了正常继承时，`inherit` 尤其有用。链接颜色就是常见例子：

```html
<style>
  a {
    color: inherit;
  }
</style>

<p>
  This paragraph contains <a href="#">a hyperlink</a>.
</p>
<p style="color: firebrick;">
  This paragraph contains <a href="#">another hyperlink</a>.
</p>
```

现在链接会采用周围文字的颜色。除非另有声明，它的下划线仍然保留，因此依然容易被认作链接。如果某个设计只靠颜色区分链接，就应保留或增加另一种视觉线索。

## 练习

先判断下面代码会出现哪些边框和颜色：

```html
<style>
  .card {
    color: rebeccapurple;
    border: 2px solid;
  }

  .card a {
    color: inherit;
  }

  .card strong {
    border: inherit;
  }
</style>

<article class="card">
  Read <a href="#">the <strong>important note</strong></a>.
</article>
```

### 解答

文章、链接和 `<strong>` 中的文字都是紫色。文章的 `color` 会沿文档树继承，而链接又显式恢复了这种继承。

可见边框只有一层，位于文章周围。`border` 虽然通常不继承，但 `border: inherit` 会显式复制父元素的计算边框。然而 `<strong>` 的直接父元素是链接；链接本身没有边框声明，所以它的计算边框是初始的“无边框”值。因此，`<strong>` **没有可见边框**。

这正是练习要强调的细节：`inherit` 永远从直接父元素取值，而不是寻找最近一个曾经声明过该属性的祖先。如果要让 `<strong>` 使用卡片边框，应当直接为它声明目标边框，或者通过自定义属性暴露这个值。
