# Flexbox 复习

在把 Flexbox 与其他布局系统组合之前，先巩固目前建立的心智模型。

![Flex 行容器及其主轴和交叉轴](../../images/05_flexbox_11_01_flex_row.svg)

![Flex 列容器及其主轴和交叉轴](../../images/05_flexbox_11_02_flex_column.svg)

## 属性索引

| 问题 | 容器还是项目 | 主要工具 |
| --- | --- | --- |
| 主轴采用哪个方向？ | 容器 | `flex-direction` |
| 项目是否可以创建更多行？ | 容器 | `flex-wrap`、`flex-flow` |
| 主轴自由空间如何分布？ | 容器 | `justify-content` |
| 项目在行内如何对齐？ | 容器与项目 | `align-items`、`align-self` |
| 多条行如何分布？ | 容器 | `align-content` |
| 项目采用怎样的主轴初始尺寸？ | 项目 | `flex-basis`、相应的 `width` 或 `height` |
| 项目如何分配正负自由空间？ | 项目 | `flex-grow`、`flex-shrink` |
| 哪些边界会停止伸缩？ | 项目 | `min-*`、`max-*`、自动最小尺寸 |
| 哪种空间只存在于兄弟项目之间？ | 容器 | `gap` |
| 什么会在对齐前吸收剩余空间？ | 项目 | 自动外边距 |

## 五问调试法

布局表现不符合预期时，可以依次询问：

1. **哪个元素是 Flex 容器？** 只有它直接、在流的子元素才是 Flex 项目。
2. **哪一条是主轴？** 应结合书写模式解释 `row` 和 `column`，而不要直接假设物理方向。
3. **基准尺寸与自由空间是多少？** 检查计算后的 `flex-basis`、增长和收缩因子、间距以及容器尺寸。
4. **哪项约束冻结了项目？** 检查最小和最大尺寸、固有媒体尺寸、长内容，以及 `min-width: auto` 或 `min-height: auto`。
5. **问题是否其实来自多行或视觉顺序？** 每条 Flex 行相互独立，而且 CSS 重排不会改变文档顺序。

这套顺序通常比随机修改对齐值更快找到原因。

## 实例一：工具栏分组

```css
.toolbar {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.toolbar-actions {
  margin-inline-start: auto;
  display: flex;
  gap: 0.5rem;
}
```

外层容器对齐全部直接项目，自动外边距分开一个项目组，嵌套的 Flex 容器则控制组内间距。

## 实例二：等宽弹性卡片

```css
.card-list {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.card {
  flex: 1 1 15rem;
  min-width: 0;
}
```

基准尺寸建立换行阈值，增长填满每条相互独立的行，显式的零最小尺寸则允许内容根据自身换行规则缩小。

## 实例三：固定面板中的滚动内容

```css
.panel {
  block-size: 20rem;
  display: flex;
  flex-direction: column;
}

.panel-header {
  flex: none;
}

.panel-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
}
```

页头保留由内容决定的尺寸；主体获得块轴上的剩余空间；`min-height: 0` 允许主体小于内容高度，从而真正产生滚动。

## 自测

针对每个实例，预测以下变化会产生什么结果：

- `flex-direction` 在 `row` 与 `column` 之间切换；
- 删除相应的零最小尺寸；
- 子元素包含无法断开的长标识符；
- 换行后最后一行只剩一个项目；
- 文档方向改为从右到左。

先写下预测，再实际测试。目标是能从轴线、基准尺寸、自由空间和约束解释结果。
