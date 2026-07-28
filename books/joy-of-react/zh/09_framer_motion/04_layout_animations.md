# 布局动画

布局动画会先让普通 React 与 CSS 决定元素的最终布局，再让元素从之前的盒子平滑过渡到新盒子。

它适合以下变化：

- 宽度、高度、位置、网格轨道或 Flexbox 对齐。
- 兄弟元素重排。
- 内容插入或移除后推动附近元素。
- 无法提前知道最终坐标的响应式变化。

## 为布局变化添加动画

假设一张卡片会在紧凑与展开 CSS 之间切换：

```css
.card {
  width: 18rem;
  padding: 1rem;
  border-radius: 1rem;
}

.card.expanded {
  width: min(100%, 42rem);
  padding: 2rem;
}
```

在盒子会变化的元素上添加 `layout`：

```jsx
import { useState } from 'react';
import { motion } from 'motion/react';

const SPRING = {
  type: 'spring',
  stiffness: 260,
  damping: 30,
};

export default function ExpandableCard() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section>
      <motion.article
        layout
        className={expanded ? 'card expanded' : 'card'}
        transition={SPRING}
        style={{ borderRadius: 16 }}
      >
        <motion.h2 layout="position" transition={SPRING}>
          Storage usage
        </motion.h2>
        <p>12.4 GB of 20 GB used</p>
      </motion.article>

      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((current) => !current)}
      >
        {expanded ? 'Collapse' : 'Expand'}
      </button>
    </section>
  );
}
```

CSS 会立即切换到最终状态。Motion 测量前后两个边界盒，再应用一个反向变换，让新盒子看起来仍位于旧位置，最后把变换动画到零。这种技术称为**布局投影**。

状态与 CSS 仍然定义真实结果。即使 Motion 不可用或动态效果被减少，卡片也会立即到达正确的展开状态。

## `layout` 模式

`layout` 属性支持：

- `true` 或简写 `layout`：同时动画位置与尺寸。
- `"position"`：动画位置，尺寸立即变化。
- `"size"`：动画尺寸，位置立即变化。

祖先尺寸使用 `scale` 投影时，文本与图片可能显得被拉伸。为子元素设置 `layout="position"`，可以让 Motion 应用缩放校正，使子元素移动却不明显拉伸。

并非每个子元素都需要 `layout`。只有内容失真或独立移动表明 Motion 需要另一个测量盒时，才应添加。

## 缩放校正

盒子缩放时，圆角与阴影可能失真。当数值通过 `style` 等 Motion 可读取属性提供时，Motion 可以校正它们：

```jsx
<motion.div
  layout
  style={{
    borderRadius: 20,
    boxShadow: '0 12px 32px hsl(220deg 20% 10% / 0.2)',
  }}
/>
```

如果文本在水平方向跳动，应检查它的真实盒子。全宽段落中的居中文本可能改变字符在盒子内部的位置，即使段落边界盒看起来稳定。可以用 `width: fit-content` 或合适的 Flexbox、Grid 布局收紧文本盒子。

## 协调相关过渡

父子布局过渡不会自动共享全部过渡设置。如果二者必须同步移动，应应用同一个弹簧：

```jsx
<motion.article layout transition={SPRING}>
  <motion.h2 layout="position" transition={SPRING}>
    Storage usage
  </motion.h2>
</motion.article>
```

也可以用 `MotionConfig` 为子树提供后备过渡。组件上更具体的过渡会覆盖它。

## 滚动与固定定位容器

在滚动或固定容器内测量布局时，Motion 需要正确的坐标系。

使用 `layoutScroll` 标记滚动容器：

```jsx
<motion.div
  layoutScroll
  style={{ maxHeight: 320, overflowY: 'auto' }}
>
  {items}
</motion.div>
```

使用 `layoutRoot` 标记固定容器：

```jsx
<motion.aside
  layoutRoot
  style={{ position: 'fixed', inset: 'auto 1rem 1rem auto' }}
>
  <motion.div layout>{content}</motion.div>
</motion.aside>
```

这些属性让 Motion 在测量后代时考虑滚动偏移。

## 性能与设计边界

布局投影使用变换，通常高效而且可以中断。不过，大量元素、大型阴影、滤镜或深层嵌套动画树仍可能带来昂贵测量与绘制。

应避免：

- 没有明确原因就给整页添加 `layout`。
- 只为装饰而动画大量内容。
- 在每个动画帧执行 DOM 读取或状态修改。
- 用动画掩盖缓慢的应用逻辑。

还要测试快速重复输入。状态在动画中途变化时，弹簧应平滑地重新指向目标；业务操作仍需要自己的防重复提交与并发规则。

## Motion 与视图过渡

浏览器视图过渡 API 与 Motion 布局动画有重叠，但模型不同。视图过渡可以协调文档或路由快照。Motion 跟踪实时 React 元素，支持可中断的重新定向、嵌套投影与局部组件过渡。

应根据交互需求与浏览器目标选择工具，不要把其中一个视为另一个的通用替代品。

当前 API、缩放校正与容器选项见 [布局动画](https://motion.dev/docs/react-layout-animations)。
