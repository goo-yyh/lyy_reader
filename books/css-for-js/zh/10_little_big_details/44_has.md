# 关系伪类 `:has()`

大多数选择器会直接描述某个元素，或从祖先向后代移动。`:has()` 则让元素根据一条以自身为起点求值的**相对选择器**决定是否匹配。

```html
<article class="card">
  <h2>Release notes</h2>
  <p>Read the <a href="/changes">complete changelog</a>.</p>
</article>

<article class="card">
  <h2>Welcome</h2>
  <p>No related link is available yet.</p>
</article>
```

```css
.card:has(a) {
  border-color: var(--accent);
}
```

只有包含链接的卡片会匹配。被选择的是 `.card`；`a` 只是选择它的条件。

## 根据状态设置样式

当子元素状态需要改变周围分组时，关系选择器尤其有用：

```html
<label class="field">
  <span>Email address</span>
  <input type="email" required>
  <small class="hint">Use an address you can access.</small>
</label>
```

```css
.field {
  display: grid;
  gap: 0.35rem;
  padding: 0.75rem;
  border: 2px solid var(--border);
}

.field:has(input:focus-visible) {
  border-color: var(--focus);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--focus), transparent 70%);
}

.field:has(input:user-invalid) {
  border-color: var(--error);
}
```

除非分组指示器含义明确且同样醒目，否则应保留输入框自身的焦点指示。如果一个分组包含多个可聚焦后代，单一外框可能无法说明究竟哪个控件拥有焦点。

当**任意**后代获得焦点都应触发同一状态时，`:focus-within` 更简单；当后代类型或伪类很重要时，`:has(input:focus-visible)` 更精确。

## 兄弟元素关系

因为参数相对于候选元素解析，`:has()` 可以查看后续兄弟元素：

```html
<label class="form-label" for="company">Company</label>
<input id="company" required>
```

```css
.form-label:has(+ input:required)::after {
  content: ' *';
  color: var(--error);
}
```

标签会匹配，因为它紧邻的下一个兄弟是必填输入框。应保留具有语义的 `required` 属性；生成的星号只是视觉补充。

## 页面级条件

高层元素可以响应有意义的后代：

```css
body:has(dialog[open]) {
  overflow: hidden;
}
```

这可以在对话框打开时阻止背景页面滚动，但它本身并不能实现模态框。应使用以模态方式显示的真实 `<dialog>`，管理初始焦点与返回焦点，提供关闭操作，并在移动视口上测试滚动锁定。

对于大多数应用状态，明确的类名或 data 属性仍然更清楚：

```css
[data-navigation='open'] {
  overflow: hidden;
}
```

当 DOM 已经包含准确状态，而复制该状态会增加同步工作时，再使用 `:has()`。

## 优先级与选择器设计

`:has()` 会采用参数列表中最具体选择器的优先级，因此规则可能变得意外地难以覆盖：

```css
/* Specificity comes from .toolbar and #save. */
.panel:has(.toolbar #save) {
  border-color: var(--accent);
}
```

如果条件不应增加优先级，可以使用 `:where()`：

```css
.panel:has(:where(.toolbar #save)) {
  border-color: var(--accent);
}
```

条件应保持范围明确且容易理解。`.card:has(> img)` 比搜索许多无关后代的页面级选择器更容易推理。

`:has()` 不能嵌套自身，伪元素通常也不能作为条件，除非某项规范明确允许。这样的限制可以避免循环匹配。

## 渐进增强

关系只影响装饰时，先提供基础样式，再进行增强：

```css
.card {
  border: 1px solid var(--border);
}

@supports selector(.card:has(> a)) {
  .card:has(> a) {
    border-color: var(--accent);
  }
}
```

如果关系影响关键行为，例如隐藏或启用重要控件，就要为每个受支持浏览器提供等价标记或 JavaScript 行为。功能查询只能检测语法支持；产品行为仍需结合真实内容、键盘导航和动态更新进行测试。
