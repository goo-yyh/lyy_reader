# Subgrid 易错点

Subgrid 共享的是已经存在的父轨道。它不会在采用 subgrid 的轴上创建无限隐式轨道。大多数意外行为都来自这条规则。

## 先预留轨道，再共享轨道

假设两张定价卡片的对应功能需要对齐。

![Two pricing cards with corresponding features aligned](../../images/08_css_grid_19_01_two_cards_side_by_side_listing_the_features_included_with_two_different_packages.png)

独立卡片网格中，某项功能换行只会让自己的行变高：

![Two pricing cards whose feature rows do not align](../../images/08_css_grid_19_02_two_cards_side_by_side_listing_the_features_included_with_two_different_packages.png)

父级必须拥有一条标题行、五条功能行和一条操作行。每张卡片必须先跨越这七行，才能采用它们。

![The pricing cards overlaid on shared parent rows](../../images/08_css_grid_19_03_the_mockup_from_earlier_but_with_the_grid_devtools_overlay_showing_that_each_fea.png)

```html
<section class="pricing" aria-label="Plans">
  <article class="plan">
    <h2>Team</h2>
    <ul class="features">
      <li>Four team accounts</li>
      <li>Basic workflows</li>
      <li>Three integrations</li>
      <li>100 GB shared storage</li>
      <li>Email support</li>
    </ul>
    <a class="action" href="/choose/team">Choose Team</a>
  </article>

  <article class="plan">
    <h2>Enterprise</h2>
    <ul class="features">
      <li>Unlimited team accounts</li>
      <li>Advanced customizable workflows</li>
      <li>All integrations and audit-log export</li>
      <li>Unlimited knowledge bases and storage</li>
      <li>Priority support with response targets</li>
    </ul>
    <a class="action" href="/choose/enterprise">Choose Enterprise</a>
  </article>
</section>
```

```css
.pricing {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: auto repeat(5, auto) auto;
  gap: 0 1rem;
}

.plan {
  grid-row: 1 / span 7;
  display: grid;
  grid-template-rows: subgrid;
  min-width: 0;
  border: 1px solid #999;
}

.plan h2,
.plan .action {
  margin: 0;
  padding: 1rem;
}

.features {
  grid-row: 2 / span 5;
  display: grid;
  grid-template-rows: subgrid;
  margin: 0;
  padding: 0;
  list-style: none;
}

.features li {
  padding: 0.75rem 1rem;
  border-block-start: 1px solid #ddd;
}

.action {
  align-self: end;
  border-block-start: 1px solid #ddd;
}
```

两张卡片共享七条父网格行。每个列表覆盖卡片的五条局部行，再把这些行传给列表项目。

如果没有 `grid-row: 1 / span 7`，每张卡片默认只覆盖一行，所有后代都会被限制在这段有限的 subgrid 范围内。如果列表没有跨五行，它内部的五个项目也会在下一层遇到同一问题。

## 动态数据需要明确契约

不要预留 `span 99` 之类的任意大数字。空轨道的内容尺寸虽然可以为零，但它们的间距不会消失，而且布局会难以检查。

如果比较表拥有一组已知功能分类，应规范化数据：

- 每个套餐都为每类功能渲染一行；
- 缺少某项功能时，渲染明确的“未包含”值；
- 从功能分类模型推导共享行数；
- 通过 CSS 自定义属性或生成类暴露该数量。

```css
.pricing {
  --feature-count: 5;
  --plan-row-count: 7;
  grid-template-rows:
    auto repeat(var(--feature-count), auto) auto;
}

.plan {
  grid-row: 1 / span var(--plan-row-count);
}

.features {
  grid-row: 2 / span var(--feature-count);
}
```

自定义属性会替换为令牌，因此渲染层必须提供无单位整数。如果各列表的行互不相关或确实不同，把它们对齐成比较表并没有明确含义；此时应使用独立卡片网格。

## 网格线编号是局部的

当 subgrid 覆盖父级第 2 到第 5 条线时，这些继承线在 subgrid 内部会重新编号为 1 到 4。

```html
<div class="outer">
  <div class="inner">
    <div class="child">Local row 2, local column 2</div>
  </div>
</div>
```

```css
.outer {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(4, 5rem);
}

.inner {
  grid-area: 2 / 2 / 5 / 5;
  display: grid;
  grid-template: subgrid / subgrid;
}

.child {
  grid-area: 2 / 2;
}
```

子元素会落在父级第 3 行、第 3 列，因为它的坐标相对于 `.inner`。

![Parent and subgrid line numbers shown together](../../images/08_css_grid_19_04_screenshot_showing_the_devtools_enabled_on_both_the_main_grid_and_the_subgrid_th.png)

应把数字看成索引，而不是全局 ID。

## 名称会在跨越范围内保留

父级被覆盖部分中的网格线名称，可以被 subgrid 项目使用。当父级命名区域与 subgrid 重叠时，该区域自动生成的名称也会传入。

```css
.outer {
  grid-template-columns:
    [page-start] 1fr
    [content-start] 2fr
    [content-end] 1fr
    [page-end];
}

.inner {
  grid-column: content-start / page-end;
  display: grid;
  grid-template-columns: subgrid;
}

.child {
  grid-column: content-start / content-end;
}
```

Subgrid 跨越范围之外的名称不能在内部使用。如果嵌套组件需要自己的词汇，可以在 `subgrid` 后添加本地名称。

## 间距默认共享，不会重复叠加

在采用 subgrid 的轴上，`normal` 使用父级间距。不要仅仅为了重现同一间距而添加内边距；那会改变 subgrid 的尺寸贡献。

只有嵌套设计确实需要不同沟槽时才覆盖间距，并检查内容在 subgrid 边缘如何对齐。

## 流式父网格并非绝对不兼容

自动重复的父级会先解析成一组具体轨道，再放置项目。子元素可以采用自己实际跨越的那些轨道。

真正的约束是结构：subgrid 必须拥有已经解析的跨越范围，而且不能在该轴上自行创造额外轨道。auto-fit 卡片网格中的单轨道卡片，仍可以在**行轴**使用 subgrid。需要两列图文结构的卡片，则必须跨过一组稳定的父轨道对。

定价卡片换行还有另一项复杂性：位于不同视觉行的卡片无法全部共享同一组功能行。在窄屏断点，应停止共享行并堆叠独立卡片：

```css
@media (width < 42rem) {
  .pricing {
    grid-template-columns: 1fr;
    grid-template-rows: auto;
    gap: 1rem;
  }

  .plan,
  .features {
    grid-row: auto;
    grid-template-rows: auto;
  }
}
```

如果卡片数量未知，可以在标记中为每组视觉比较项建立包装器，用容器查询选择列数，或者放弃跨卡片行对齐。Subgrid 共享的是一套已定义坐标系，无法同时解决任意打包与分组。

## 调试清单

Subgrid 内容挤在一起或落到错误位置时：

1. 确认中间元素既是网格项目，也是网格容器。
2. 检查它在采用 subgrid 的轴上跨了多少条父轨道。
3. 逐层计算每个嵌套范围。
4. 用局部 subgrid 坐标系解释数字网格线。
5. 检查继承名称与本地名称。
6. 检查间距覆盖或内边距是否改变了尺寸。
7. 判断响应式布局是否还应该保持耦合。

大多数 subgrid 错误都是跨越范围或作用域错误，而不是浏览器错误。
