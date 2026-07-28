# 认识 Flexbox

![Flexbox 封面](../../images/05_flexbox_01_cover.png)

Flexbox 是一种 CSS 布局模型，用来沿一个主要方向排列一组元素。工具栏、导航、表单行、卡片内部等界面经常需要让元素成组对齐、分散、增长或收缩，Flexbox 尤其适合表达这些关系。

## Flex 容器与 Flex 项目

为元素设置 `display: flex`，会让它的**直接、在流子元素**进入 Flex 格式化上下文：

```html
<nav class="toolbar" aria-label="Account">
  <a href="/">Home</a>
  <a href="/orders">Orders</a>
  <button type="button">Sign out</button>
</nav>
```

```css
.toolbar {
  display: flex;
  align-items: center;
  gap: 1rem;
}
```

`.toolbar` 是 **Flex 容器**，三个直接子元素是 **Flex 项目**。这些项目内部的后代元素仍遵循各自的布局规则，除非其中某个元素又建立了新的格式化上下文。

容器自身仍参与父元素的布局。`display: flex` 创建块级 Flex 容器，`display: inline-flex` 创建行内级 Flex 容器。这条声明改变的是容器如何排列子元素，而不是父元素如何排列这个容器。

绝对定位的直接子元素脱离常规流，不参与 Flex 布局。Flex 容器中的裸文本会被包进匿名 Flex 项目；这也是为什么使用明确的元素结构通常更容易控制。

## 一条主轴

每个 Flex 容器都有：

- 由 `flex-direction` 选择的**主轴**；
- 与主轴垂直的**交叉轴**；
- 根据书写模式与文字方向推导出的主轴起点、终点和交叉轴起点、终点。

Flexbox 被称为一维布局，是因为它的尺寸分配算法主要沿主轴工作。`flex-wrap` 可以产生多条 Flex 行，但每一行都会独立分配自己的项目。如果多个行列需要作为一个二维系统相互协调，CSS Grid 通常更合适。

## Flexbox 为什么仍然重要

Flexbox 与 Grid 的能力有重叠，但两者并不互相取代：

- 内容决定主要行或列时，优先考虑 Flexbox；
- 设计明确规定了相互协调的行与列时，优先考虑 Grid；
- 页面可以使用 Grid，而网格中的组件内部继续使用 Flexbox。

真正要问的不是“哪种布局系统更新”，而是“这个容器需要表达怎样的关系”。

[MDN Flexbox 基础概念](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Basic_concepts)提供了本模块术语对应的平台级参考。

## 快速检查

假设一个卡片列表设置了 `display: flex`，请指出 Flex 容器和它的直接 Flex 项目。再检查某张卡片内部的元素：它们不会自动成为列表的 Flex 项目。如果也想用 Flexbox 排列卡片内容，卡片本身必须再建立一个 Flex 格式化上下文。
