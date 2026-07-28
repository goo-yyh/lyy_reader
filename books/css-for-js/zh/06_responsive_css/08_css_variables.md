# CSS 自定义属性

自定义属性把值存放在 CSS 层叠中，其名称以两个连字符开头：

```css
main {
  --accent: tomato;
  --space: 1rem;
}

a {
  color: var(--accent);
  padding: var(--space);
}
```

未注册的自定义属性本身没有视觉效果，而且几乎可以接受任意 token 序列。只有当 `var()` 把这段序列代入另一个属性值时，它才真正参与呈现。

## 作用域、层叠与继承

自定义属性是元素上的普通属性。它们参与层叠，并默认继承。声明在 `main` 上的值可供 `main` 及其后代使用，却不能向上传给祖先，也不会进入无关的分支。

![开发者工具中同时显示继承的内置属性与自定义属性](../../images/06_responsive_css_08_01_a_screenshot_showing_the_two_properties_inherited_from_main_on_the_anchor_tag.png)

```html
<main style="--accent: tomato">
  <a href="/">This link can use --accent</a>
</main>

<footer>
  This branch cannot use --accent
</footer>
```

把 token 声明在 `:root` 上之所以能广泛使用，只是因为几乎所有可呈现元素都是根元素的后代：

```css
:root {
  --color-text: #242424;
  --color-surface: #fff;
}

.danger-zone {
  --color-text: #8a0018;
}
```

局部覆盖正是它的优势。组件可以暴露一小组自定义属性接口，而不必知道值由谁提供。

## 回退值与无效值

`var()` 第一个逗号之后的全部内容都属于回退值：

```css
.button {
  padding: var(--button-padding, 0.75rem 1rem);
  color: var(--button-color, var(--accent, rebeccapurple));
}
```

当引用的自定义属性没有可用值时才会使用回退值。它并不是为不支持自定义属性的旧浏览器准备的兼容性回退。

还要警惕只在代入后才暴露的无效值：

```css
.example {
  --tone: 20px;
  color: blue;
  color: var(--tone);
}
```

浏览器不能把 `20px` 当作颜色。后一个声明会在计算值阶段失效，却不会因此重新显露前面的 `color: blue`；该属性会按照自身的初始值或继承规则回退。

## 注册属性

`@property` 可以为自定义属性定义类型、初始值和继承策略：

```css
@property --text-color {
  syntax: "<color>";
  inherits: false;
  initial-value: black;
}

.notice {
  --text-color: deeppink;
  color: var(--text-color);
}
```

![注册为不继承的属性让父元素文字为粉色、子元素文字为黑色](../../images/06_responsive_css_08_02_the_two_text_lines_from_the_above_snippet_the_first_line_is_pink_the_second_is_black.png)

注册还会让可动画类型获得定义明确的插值行为。只有当后代确实不应取得该值时，才选择 `inherits: false`。

## 运行时数值

与预处理器变量不同，自定义属性会一直存在于浏览器中，可以通过层叠、媒体查询、属性或 JavaScript 改变：

```html
<button class="zoom-button">Increase text</button>

<script>
  const button = document.querySelector('.zoom-button');
  let size = 1;

  button.addEventListener('click', () => {
    size += 0.125;
    button.style.setProperty('--button-font-size', `${size}rem`);
  });
</script>
```

```css
.zoom-button {
  font-size: var(--button-font-size, 1rem);
}
```

可以把行内自定义属性用作应用逻辑与样式之间的数据边界，而把真正的表现规则留在 CSS 中。

## 响应式设计 token

媒体查询只需改变一次自定义属性，多个声明便能共同消费它：

```css
:root {
  --control-size: 2.75rem;
  --page-space: 1rem;
}

@media (pointer: coarse) {
  :root {
    --control-size: 3rem;
  }
}

@media (width >= 45em) {
  :root {
    --page-space: 2rem;
  }
}

button,
input {
  min-block-size: var(--control-size);
}

main {
  padding: var(--page-space);
}
```

`var()` 可以出现在属性值中，却不能用于选择器、属性名或媒体/容器查询条件。

## 练习：堆叠卡片

用同一个 `--space` 控制容器的 `padding` 和 `gap`，以及每张卡片的 `padding` 和 `border-radius`；断点中只改变这个自定义属性。

### 解法

```html
<main class="card-stack">
  <article>Card 1</article>
  <article>Card 2</article>
  <article>Card 3</article>
</main>
```

```css
.card-stack {
  --space: 0.5rem;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space);
  padding: var(--space);
}

.card-stack article {
  width: min(100%, 36rem);
  padding: var(--space);
  border-radius: var(--space);
}

@media (width >= 22em) {
  .card-stack {
    --space: 1rem;
  }
}

@media (width >= 32em) {
  .card-stack {
    --space: 2rem;
  }
}
```

精确的继承和回退行为见 [MDN 自定义属性指南](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties)。
