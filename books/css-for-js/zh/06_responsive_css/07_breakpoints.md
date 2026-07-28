# 断点

断点是条件布局确实需要变化时所处的阈值，而不是设备类别。

桌面窗口可以很窄，平板可以分成两个窗格，手机可以横屏，浏览器缩放也会改变以 CSS 像素计量的视口。把断点称为“平板尺寸”可以方便沟通，却不能成为可靠的产品逻辑。

## 根据内容选择断点

从窄屏布局开始，缓慢拉伸页面。当当前组合开始失效时再增加断点，例如：

- 一行文字变得过长或过短；
- 控件相撞，标签出现难看的换行；
- 栏宽不足以容纳实际内容；
- 空白已经多到足以支持更清晰的组合方式。

历史设备分辨率的聚类可以帮助团队理解自身流量，但不应直接支配 CSS：

![围绕常见视口分辨率聚类绘制的分组](../../images/06_responsive_css_07_01_the_data_visualization_from_above_but_with_handdrawn_circles_that_group_the_points.png)

把分析数据当作证据，而不是一份待适配屏幕清单。设计还必须覆盖这些热门数值之间的所有宽度。

## 建立单调的渐进过程

移动优先查询通常能形成容易理解的变化顺序：

```css
/* Base: a single-column composition */
.dashboard {
  display: grid;
  gap: 1rem;
}

@media (width >= 36em) {
  .dashboard {
    grid-template-columns: 12rem minmax(0, 1fr);
  }
}

@media (width >= 68em) {
  .dashboard {
    grid-template-columns: 16rem minmax(0, 1fr) 18rem;
  }
}
```

每个更宽的查询只追加或覆盖真正发生变化的部分。如果某种状态只存在于一个区间，就使用共享边界且不留空档的范围：

```css
@media (36em <= width < 68em) {
  .dashboard__filters {
    position: sticky;
    inset-block-start: 1rem;
  }
}
```

## 管理共享阈值

普通 CSS 自定义属性不能代入媒体查询条件：

```css
:root {
  --wide: 68em;
}

/* Invalid: var() cannot be used in a media condition. */
@media (width >= var(--wide)) {
}
```

保持重复阈值一致的方法包括：

- 让组件查询与组件本身放在一起；
- 记录一小组布局 token，并能搜索到全部使用位置；
- 通过构建时预处理器或 CSS-in-JS 生成查询；
- 当组件内容确实需要时，允许使用一次性的组件断点。

例如，CSS-in-JS 项目可以通过命名数值生成普通 CSS：

```jsx
const BREAKPOINTS = {
  contentTwoColumn: 36,
  dashboardThreeColumn: 68,
};

const QUERIES = {
  contentTwoColumn: `(width >= ${BREAKPOINTS.contentTwoColumn}em)`,
  dashboardThreeColumn: `(width >= ${BREAKPOINTS.dashboardThreeColumn}em)`,
};

const Panel = styled.section`
  padding: 1rem;

  @media ${QUERIES.contentTwoColumn} {
    padding: 2rem;
  }
`;
```

构建工具求值模板后，浏览器收到的仍是普通媒体查询。数值源直接使用 `em`，无需先根据假定的 `16px` 做换算；媒体查询中的 `em` 本来就表示浏览器的初始字号。

## 共享数值是默认值，不是法律

设计系统可以定义少量页面级阈值，但可复用组件应在**自身**内容需要时变化。如果大量组件都需要彼此无关的一次性视口查询，可以考虑容器查询，让组件响应自己实际获得的宽度。

最后，宽度查询只应用于依赖宽度的决定。指针能力、动态效果偏好、配色方案和打印输出都有各自的媒体特性。
