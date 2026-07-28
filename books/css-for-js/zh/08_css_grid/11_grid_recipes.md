# Grid 实用模式

接下来的内容会用 Grid 解决反复出现的布局问题。每个模式都是一套推理方式，而不是魔法片段。

## 从布局约束开始选择

| 约束 | 起点 |
| --- | --- |
| 中间项目需要独立于两侧不等宽内容保持居中 | 三条轨道：`1fr auto 1fr` |
| 长正文滚动时，侧栏需要保持可见 | 两列网格加 `position: sticky` |
| 文章大部分内容使用同一阅读宽度，但部分媒体需要更宽 | 命名 `full`/`content` 网格线 |
| 很宽的子元素把弹性列撑出容器 | `minmax(0, 1fr)`、`min-width: 0`，再局部处理溢出 |
| 嵌套卡片需要共享轨道 | 在所需轴上使用 `subgrid` |
| 空间足够时卡片应该自动增加列 | `repeat(auto-fit, minmax(...))` |

## 一套通用诊断方法

对于每个模式：

1. 找出需要协调的轴。
2. 决定哪个元素拥有共享轨道。
3. 分开固定、内在和弹性约束。
4. 让普通内容留在自动放置中。
5. 只定位例外项目。
6. 测试窄宽度、长内容、缩放和键盘顺序。

## 使用能表达关系的最小网格

不要把每个组件都变成网格。只有多个子元素需要共享二维关系时才使用 Grid；普通文档内容继续用正常流，单轴分布则用 Flexbox。

```html
<article class="card">
  <header class="card-header">
    <h2>Quarterly report</h2>
    <button>More</button>
  </header>
  <p>The body remains in normal flow.</p>
</article>

<style>
  .card-header {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 1rem;
    align-items: start;
  }
</style>
```

只有标题与操作按钮需要共享一行，卡片正文不需要另一个布局系统。

## 验证失败场景

一套模式只有回答以下问题才算完整：

- 文本更长或被翻译后会怎样？
- 页面缩放到 200% 后会怎样？
- 内容确实更宽时，哪个元素应该滚动？
- 布局变化时，DOM 顺序是否仍然合理？
- 行由内容决定尺寸，还是容器拥有确定高度？
- 项目是否需要缩小到自动最小尺寸以下？

后续模式会把这些决策明确写出来。
