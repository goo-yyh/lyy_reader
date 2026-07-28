# 排查 Motion 布局动画

布局问题通常来自身份、测量、坐标系、内容失真或生命周期时序。修改弹簧数值之前，应先定位最小的失败关系。

## 元素没有动画

检查：

- 渲染节点是 Motion 组件。
- 节点带有 `layout` 或真值 `layoutId`。
- React 确实提交了前后两种布局。
- 元素不是 `display: inline`，因为行内元素无法按预期接受变换。
- CSS 确实改变了测量盒子。
- 测试时没有强制启用减少动态效果。

`animate={{ width: ... }}` 与 CSS 布局变化属于不同机制。使用 `layout` 时，应让 `style` 或 `className` 创建新布局，再让 Motion 执行投影。

## 文本或图片拉伸

投影尺寸变化会使用缩放变换。应为重要嵌套内容单独建立测量：

```jsx
<motion.article layout>
  <motion.div layout="position">
    <h2>Account summary</h2>
    <p>Current balance</p>
  </motion.div>
</motion.article>
```

`layout="position"` 允许内容移动，同时让自身尺寸立即变化。图片在差异很大的宽高比之间切换时，也可能需要固定宽高比包装器或仅位置动画。

如果居中文本跳动，可以用 `width: fit-content`、Flexbox 或 Grid 收紧它的盒子。Motion 测量盒子，而不是单个字形。

## 圆角或阴影失真

通过 `style` 暴露可以进行缩放校正的数值：

```jsx
<motion.div
  layout
  style={{
    borderRadius: 24,
    boxShadow: '0 10px 30px hsl(220deg 20% 10% / 0.2)',
  }}
/>
```

Motion 可以校正一层盒阴影。复杂的多层阴影可能更适合放在不缩放的子元素或伪元素上。

## 相关元素抖动

父子过渡可能使用不同默认值。为视觉上耦合的盒子提供相同过渡：

```jsx
const SPRING = {
  type: 'spring',
  stiffness: 300,
  damping: 34,
};

<motion.div layout transition={SPRING}>
  <motion.p layout="position" transition={SPRING}>
    Synchronized content
  </motion.p>
</motion.div>
```

身份与测量正确之前，不要调整弹簧。不同弹簧无法修复连接到错误布局的节点。

## 共享元素瞬移

检查：

- 新旧节点使用完全相同的真值 `layoutId`。
- ID 来自稳定数据，而不是数组索引。
- 独立组件实例通过 `LayoutGroup id` 为 ID 创建命名空间。
- 相关元素位于同一个 `LayoutGroup`。
- 来源与目标出现在连续的 React 提交中。
- React 键在各自兄弟列表内保持稳定。

```jsx
const groupId = useId();

<LayoutGroup id={groupId}>
  {selected && (
    <motion.div
      key={selected.id}
      layoutId={`card-${selected.id}`}
    />
  )}
</LayoutGroup>
```

使用 `0`、空字符串或 `undefined` 作为 `layoutId`，会关闭共享身份。

## 滚动导致路径错误

标记坐标系边界：

```jsx
<motion.div layoutScroll style={{ overflowY: 'auto' }}>
  {rows}
</motion.div>
```

固定定位根节点使用 `layoutRoot`：

```jsx
<motion.div layoutRoot style={{ position: 'fixed', inset: 0 }}>
  <motion.div layout>{panel}</motion.div>
</motion.div>
```

滚动条出现会改变视口宽度时，还应稳定页面滚动条：

```css
html {
  scrollbar-gutter: stable;
}
```

## 退出动画不运行

条件节点必须位于仍然挂载的 `AnimatePresence` 之下，并拥有稳定键：

```jsx
<AnimatePresence>
  {open && (
    <motion.div
      key="panel"
      exit={{ opacity: 0 }}
    />
  )}
</AnimatePresence>
```

不要在移除子元素的同时条件移除 `AnimatePresence`。它必须保持挂载，才能观察到子元素离开。

## `popLayout` 出现在错误位置

`mode="popLayout"` 使用绝对定位。应为布局父元素设置非静态定位：

```jsx
<motion.ul layout style={{ position: 'relative' }}>
  <AnimatePresence mode="popLayout">
    {items.map((item) => (
      <motion.li layout key={item.id} exit={{ opacity: 0 }} />
    ))}
  </AnimatePresence>
</motion.ul>
```

如果直接子元素是自定义组件，应把 Motion 的 ref 转发到 DOM 节点：

```jsx
import { forwardRef } from 'react';

const Row = forwardRef(function Row({ item }, ref) {
  return (
    <motion.li ref={ref} layout exit={{ opacity: 0 }}>
      {item.label}
    </motion.li>
  );
});
```

变换会创建新的包含块与层叠上下文。如果被弹出的元素偏移或位于错误图层，应检查已经定位的祖先。

## 动画只在缓慢点击时正确

快速输入会暴露无效中间状态。每次操作后记录有序 ID，确认没有对象重复或缺失。

弹簧可以自然地重新指向目标，但服务器修改仍需要等待与冲突处理。不要只为了保护动画就禁用全部本地交互；应先让状态机正确。

## 系统化调试循环

1. 暂时把过渡替换为简短且明显的补间。
2. 把示例缩减为一个来源与一个目标。
3. 在每个节点旁显示 React 键与 `layoutId`。
4. 检查计算后的 `display`、定位、变换、溢出与层叠上下文。
5. 移除阴影、滤镜与嵌套变换。
6. 只有关系确实需要时，才添加 `LayoutGroup`、`layoutScroll` 或 `layoutRoot`。
7. 恢复目标弹簧与减少动态效果策略。
8. 在较慢设备上测试生产构建。

官方 [布局动画排错章节](https://motion.dev/docs/react-layout-animations#troubleshooting) 会跟踪当前限制与修复方式。
