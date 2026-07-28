# 分组与间距

为 Flexbox 界面设置间距时，需要区分两种关系：

- **间距**在相邻项目或 Flex 行之间建立最小距离；
- **分组**说明哪些项目应作为整体移动，以及剩余空间属于哪里。

## 用 gap 设置兄弟项目间距

`gap` 只在 Flex 项目和 Flex 行之间添加空间，不会出现在第一个项目之前或最后一个项目之后：

```css
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
```

这通常比给每个子元素添加外边距、再抵消外侧外边距更清晰，而且项目换行后仍能正常工作。

双值语法先写 `row-gap`，再写 `column-gap`：

```css
.actions {
  gap: 1rem 2rem;
}
```

在 Flexbox 中，哪一个值分隔项目、哪一个值分隔 Flex 行，取决于 `flex-direction`。如果两个方向使用相同间距，只写一个值就不必进行这层轴线转换。

`gap` 定义的是最小沟槽。项目自身的外边距，以及 `justify-content: space-between` 等分布式对齐，都可能让最终可见距离更大。

[MDN `gap` 参考](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/gap)记录了双值间距在 Flex 行与 Flex 列中的对应方式。

## 用自动外边距分隔项目组

自动外边距会吸收所在轴线上的可用空间：

```html
<header class="toolbar">
  <a class="brand" href="/">Acme</a>
  <nav class="primary-links" aria-label="Primary">
    <a href="/products">Products</a>
    <a href="/pricing">Pricing</a>
  </nav>
  <div class="account-actions">
    <a href="/sign-in">Sign in</a>
    <a href="/register">Register</a>
  </div>
</header>
```

```css
.toolbar,
.primary-links,
.account-actions {
  display: flex;
  align-items: center;
}

.toolbar {
  gap: 1.5rem;
}

.primary-links,
.account-actions {
  gap: 0.75rem;
}

.account-actions {
  margin-inline-start: auto;
}
```

账户操作组会移到逻辑终点。`margin-inline-start` 是逻辑属性，因此能适应从右到左的文字方向。

自动外边距先于 `justify-content` 吸收自由空间。如果自动外边距已经占据全部正自由空间，`justify-content` 就没有剩余空间可供分配。

## 关系不同时嵌套容器

一个扁平 Flex 容器只能为全部直接项目设置一套主轴分布。嵌套容器可以让外层排列项目组，同时由每个组控制内部间距。

上面的工具栏有三个直接项目组：品牌、主导航链接和账户操作。两个内部容器用 `gap` 设置局部间距，外层容器与自动外边距则建立全局关系。

为了真实的语义或布局关系而嵌套并不是取巧。不要只因为选择器不方便就增加包装元素；但如果多个项目确实构成一个单元，就应明确分组。

## gap 与 space-between

如果设计要求相邻项目保持一致距离，使用 `gap`。如果设计要求首尾项目贴住容器两端，并把全部剩余主轴空间分配到项目之间，使用 `justify-content: space-between`。

两者也可以共同使用：

```css
.pagination {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}
```

这里，`gap` 防止控件相互贴住，`space-between` 则分配额外空间。容器过窄时，间距不会小于 `1rem`；项目必须根据其他规则收缩、换行或溢出。

## 练习

构建一个响应式商品工具栏：筛选组位于逻辑起点，排序组位于逻辑终点。每个组内的控件保持 `0.5rem` 间距，两组之间至少保留 `1.5rem`。空间不足时允许工具栏换行，并检查换行后的阅读顺序是否仍与 HTML 顺序一致。
