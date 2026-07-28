# 增长与收缩

Flexbox 会先为每个项目确定主轴初始尺寸，再把尺寸总和与容器比较，最后分配正自由空间或负自由空间。可以用四个阶段建立实用心智模型：

1. 确定每个项目的 Flex 基准尺寸。
2. 计算主轴上的自由空间。
3. 让可伸缩项目增长或收缩。
4. 用最小和最大尺寸约束最终结果。

完整规范还会处理固有尺寸、宽高比、替换元素、外边距和取整等情况，但这个模型已经能解释大多数应用布局。

## 主轴初始尺寸

`flex-basis` 设置 Flex 算法采用的主轴初始尺寸：

- 在一行中，主轴尺寸通常是行内尺寸；
- 在一列中，主轴尺寸通常是块级尺寸；
- `flex-basis: auto` 会读取相应的 `width` 或 `height`；如果后者也是 `auto`，则由内容决定基准尺寸；
- `12rem` 这样的确定 `flex-basis` 会在主轴 Flex 尺寸计算中优先于 `width` 或 `height`。

```css
.row {
  display: flex;
}

.item {
  width: 20rem;
  flex-basis: 12rem;
}
```

在这条 Flex 行中，Flex 基准尺寸是 `12rem`。不过，`width` 声明并没有被删除：它仍可能影响固有尺寸计算和项目的自动最小尺寸。因此，把“`flex-basis` 只是 `width` 的另一个名字”当成规则并不安全。

规范还会把 Flex 基准尺寸应用相关的最小和最大约束，得到**假设主尺寸**。解析自由空间时，项目可能在这些约束处被冻结。

## 正自由空间与 flex-grow

如果容器大于所有项目外部 Flex 基准尺寸之和，两者之差就是正自由空间。符合条件的项目会按照 `flex-grow` 因子分配它。

假设一个 `700px` 的 Flex 行包含两个 `flex-basis: 200px` 的项目，正自由空间为 `300px`。增长因子分别为 `1` 和 `2` 时：

- 第一个项目获得 `100px`；
- 第二个项目获得 `200px`；
- 最终主轴尺寸约为 `300px` 和 `400px`。

```css
.first {
  flex-grow: 1;
  flex-basis: 200px;
}

.second {
  flex-grow: 2;
  flex-basis: 200px;
}
```

增长因子划分的是**自由空间**，不一定是项目最终尺寸。只有基准尺寸与约束恰好允许时，例如所有基准尺寸都为零，最终尺寸才会严格保持相同比例。

没有正自由空间时，`flex-grow` 不起作用。

## 负自由空间与 flex-shrink

如果所有项目的基准尺寸需要的空间超过容器，差额就是负自由空间。`flex-shrink` 控制如何消化这部分缺口。

收缩计算使用**缩放后的收缩因子**：`flex-shrink × Flex 基准尺寸`。这样，收缩因子相同的大项目和小项目就不会丢失相同的绝对像素数。

一个 `300px` 容器内有两个基准尺寸分别为 `200px` 和 `400px` 的项目，两者都设置 `flex-shrink: 1`。此时 `300px` 缺口按 1:2 分配。暂不考虑约束，最终尺寸约为 `100px` 和 `200px`。

最小尺寸可能让项目提前停止收缩。浏览器会冻结受到约束的项目，再把剩余缺口分给仍可收缩的项目。

## 自动最小尺寸

在 Flex 行中，Flex 项目初始的 `min-width: auto` 往往会产生基于内容的最小尺寸；在 Flex 列中，对应问题是 `min-height: auto`。因此，即使 `flex-shrink` 为正，无法断开的长字符串、图片固有尺寸或嵌套布局仍可能阻止项目继续收缩。

如果设计确实允许项目小于自动最小尺寸，可以设置 `min-width: 0` 或 `min-height: 0`，随后再决定内容应换行、裁切还是滚动。

[MDN Flex 项目比例指南](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Controlling_flex_item_ratios)是查阅基准尺寸、正自由空间和负自由空间的实用资料。

## 练习一：优先保留主内容

侧边栏可以从 `14rem` 收缩到 `10rem`；主内容应保留 `20rem` 的起始尺寸，并占据剩余空间：

```html
<section class="layout">
  <nav class="sidebar" aria-label="Store">
    <h2>Navigation</h2>
    <a href="/">Home</a>
    <a href="/shop">Shop</a>
    <a href="/contact">Contact</a>
  </nav>
  <main class="content">
    <h1>Welcome to ThingStore</h1>
    <p>Please enjoy your time shopping.</p>
  </main>
</section>
```

```css
.layout {
  display: flex;
  gap: 1rem;
}

.sidebar {
  flex: 0 1 14rem;
  min-width: 10rem;
}

.content {
  flex: 1 0 20rem;
  min-width: 0;
}
```

`flex-shrink: 0` 保护主内容的基准尺寸，侧边栏则仍能让出空间。当容器小于两者硬性最小尺寸之和时，布局必须采用另一套策略，例如换行、在断点处堆叠，或允许水平滚动。Flexbox 无法同时满足互相矛盾的约束。

## 练习二：保持提示图标形状

宽度充足时，布局表现正常：

![宽尺寸下图标形状正常的提示框](../../images/05_flexbox_04_01_flex_grow_shrink_ex2_wide.png)

如果没有明确的收缩策略，图标可能被挤成椭圆：

![图标被挤扁的提示框](../../images/05_flexbox_04_02_flex_grow_shrink_ex2_before.png)

窄尺寸下应保留圆形，并让图标靠近标题顶部：

![窄尺寸下图标保持圆形并靠上对齐的提示框](../../images/05_flexbox_04_03_flex_grow_shrink_ex2_narrow.png)

```jsx
import styled from 'styled-components';
import { Check } from 'react-feather';

function Alert({ children }) {
  return (
    <Wrapper>
      <IconWrapper aria-hidden="true">
        <Check />
      </IconWrapper>
      <Heading>{children}</Heading>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  border-radius: 0.25rem;
  box-shadow: 0 2px 20px hsl(0deg 0% 0% / 0.35);
`;

const IconWrapper = styled.div`
  flex: 0 0 2.5rem;
  align-self: flex-start;
  display: grid;
  place-content: center;
  height: 2.5rem;
  border-radius: 50%;
  background: forestgreen;
  color: white;
`;

const Heading = styled.h2`
  min-width: 0;
  margin: 0;
  font: inherit;
  font-weight: 700;
  overflow-wrap: anywhere;
`;

export default Alert;
```

`flex: 0 0 2.5rem` 为图标提供 `2.5rem` 基准尺寸，并同时禁止增长与收缩。`align-self: flex-start` 则覆盖容器在交叉轴上的居中对齐。

显式设置 `width` 和 `min-width` 也可以保留圆形。前者表达的是最小尺寸约束；`flex-shrink: 0` 表达的是这个项目不能让出主轴空间。两种方式都可能正确，但 Flex 声明更直接地描述了布局策略。
