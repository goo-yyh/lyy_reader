# 伪元素

伪元素让选择器可以定位元素的特定部分，例如占位文本；也可以生成一个不需要额外 HTML 元素的盒子并为其设置样式。

例如，我们可以用 `::placeholder` 来设置表单输入框中的占位文本样式：

```html
<style>
  input {
    font-size: 1rem;
  }
  input::placeholder {
    color: goldenrod;
  }
</style>

<label>
  Postal Code:
  <input
    type="text"
    placeholder="A1A 1A1"
  />
</label>
```

伪元素使用两个冒号（`::`）。少数较早出现的伪元素为了兼容旧代码，也接受单冒号语法。

`::placeholder` 表示占位文本当前可见的部分。它不会在 DOM 中创建节点，JavaScript 也不能像选择 HTML 元素那样选中它。

> **占位符与可访问性**
>
> 占位文本可以提供示例或格式提示，但不能替代始终可见的 `<label>`。用户输入内容后，占位文本会消失，而且浏览器通常会降低它的对比度。上面的例子保留 “Postal Code” 作为标签，只用占位文本展示预期格式。

## before 和 after

最常见的两个伪元素是 `::before` 和 `::after`。

看一个例子：

```html
<style>
  p::before {
    content: '→ ';
    color: deeppink;
  }
  
  p::after {
    content: ' ←';
    color: deeppink;
  }
</style>

<p>
  This paragraph has little arrows!
</p>
```

这些伪元素会在 **元素内部**、内容之前和之后生成盒子。它们的视觉效果可能类似于添加 span：

```html
<style>
  .pseudo-pseudo {
    color: deeppink;
  }
</style>

<p>
  <span class="pseudo-pseudo">→ </span>
  This paragraph has little arrows!
  <span class="pseudo-pseudo"> ←</span>
</p>
```

这些生成盒子不是 DOM 节点，也不能完全替代 span。辅助技术对其中 `content` 的暴露方式并不一致，因此有意义的文字和控件应当写在 HTML 中。

它们很适合不承载信息的装饰效果。此时可以使用空的 `content` 字符串：

```html
<style>
  p::before {
    content: '';
    display: block;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background-color: peachpuff;
    margin: 8px;
  }
</style>

<p>
  This paragraph has a decorative circle.
</p>
```

理解和操作界面不应依赖生成内容。即使这些装饰盒子没有出现，页面也应保持相同含义。
