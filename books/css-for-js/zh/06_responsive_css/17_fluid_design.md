# 流式布局

响应式布局大体有两种变化方式：

- **条件式：**媒体查询或容器查询在阈值处选择另一种构图。
- **内在式：**Grid、Flexbox、换行与约束持续协商可用空间。

两者没有天然高下之分。如果浏览器能从内容约束推断理想结果，就使用内在规则；如果多个元素必须同步变化，或构图具有明确的离散状态，就使用显式查询。

## 可换行的双区域卡片

只有当两个区域都能保留有用的最小宽度时，这个布局才采用两栏：

```html
<article class="author-card">
  <section>
    <h2>Becky Chambers</h2>
    <p>Science-fiction author known for character-driven stories.</p>
  </section>

  <nav aria-label="Selected bibliography">
    <a href="/book/psalm">A Psalm for the Wild-Built</a>
    <a href="/book/galaxy">The Galaxy, and the Ground Within</a>
  </nav>
</article>
```

```css
.author-card {
  display: flex;
  flex-wrap: wrap;
}

.author-card > section {
  flex: 2 1 18rem;
  min-inline-size: 0;
  padding: 1.5rem;
}

.author-card > nav {
  flex: 1 1 15rem;
  min-inline-size: min(100%, 15rem);
  padding: 1.5rem;
}
```

当两个 flex basis 与内边距无法同时容纳时，导航会换到下一行。这个转折由组件内容触发，而不是设备分类。若两个区域还必须在同一点同步改变圆角、源码顺序或交互行为，容器查询会更清晰。

对于重复卡片，Grid 也有类似的内在模式：

```css
.card-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1.5rem;
}
```

`min(100%, 16rem)` 能防止轨道最小值溢出不足 `16rem` 的容器。

## 流式表单

Flex 换行可以在没有视口查询的情况下支持多种表单排列，但约束应明确写出：

```html
<form class="signup-form">
  <label class="field">
    <span>Name</span>
    <input name="name" autocomplete="name">
  </label>

  <label class="field field--email">
    <span>Email address</span>
    <input name="email" type="email" autocomplete="email">
  </label>

  <button type="submit">Subscribe</button>
</form>
```

```css
.signup-form {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  gap: 1rem;
}

.field {
  flex: 1 1 12rem;
  min-inline-size: min(100%, 12rem);
}

.field--email {
  flex-grow: 2;
  flex-basis: 20rem;
}

.field > span,
.field > input {
  display: block;
  inline-size: 100%;
}

.signup-form button {
  flex: 0 1 auto;
  min-block-size: 2.75rem;
}
```

![表单标注说明 placeholder 并不是持久可见的标签](../../images/06_responsive_css_17_01_screenshot_of_the_form_above_with_an_annotation_showing_that_name_is_a_placeholder.png)

placeholder 是输入提示，而不是标签：输入后它会消失，也未必能提供可靠的无障碍名称。即使布局很紧凑，也要保留可见的 `<label>`。

## 选择更简单的模型

内在设计适合卡片网格、标签列表、工具栏，以及能独立换行的小型分组。以下情况更适合显式查询：

- 多个后代必须作为一个系统同步切换；
- 窄屏与宽屏状态的层级不同；
- 自然换行会产生令人困惑的中间状态；
- 组件需要明确暴露紧凑或宽松模式。

优秀的响应式 CSS 会把约束写得清清楚楚。与其依赖未来维护者无法预测的巧妙 Flex 互动，不如使用一条简短的媒体查询或容器查询。
