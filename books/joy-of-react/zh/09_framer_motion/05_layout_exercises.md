# 练习：用布局动画重建开关

前一个开关为明确的 `x` 值添加动画。这个练习改为让 CSS 放置滑块，再由 Motion 为布局变化添加动画。

## 要求

- 外层控件保留为带有 `role="switch"` 的语义化按钮。
- 使用 Flexbox 对齐，把滑块放在任意一端。
- 给滑块添加 `layout`。
- 不使用 `animate`、`x` 或 CSS 过渡。
- 使用弹簧，并保留可见焦点样式。

## 起始组件

```jsx
import { useState } from 'react';
import styles from './Toggle.module.css';

export default function Toggle() {
  const [on, setOn] = useState(false);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label="Enable compact mode"
      className={styles.track}
      onClick={() => setOn((current) => !current)}
    >
      <span className={styles.thumb} aria-hidden="true" />
    </button>
  );
}
```

## 解答

```jsx
import { useState } from 'react';
import { motion } from 'motion/react';
import styles from './Toggle.module.css';

const SPRING = {
  type: 'spring',
  stiffness: 500,
  damping: 36,
};

export default function Toggle() {
  const [on, setOn] = useState(false);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label="Enable compact mode"
      className={styles.track}
      onClick={() => setOn((current) => !current)}
      style={{
        justifyContent: on ? 'flex-end' : 'flex-start',
      }}
    >
      <motion.span
        layout
        aria-hidden="true"
        className={styles.thumb}
        transition={SPRING}
      />
    </button>
  );
}
```

```css
.track {
  display: flex;
  width: 64px;
  height: 36px;
  padding: 4px;
  border: 0;
  border-radius: 999px;
  background: hsl(220deg 10% 70%);
  cursor: pointer;
}

.track[aria-checked='true'] {
  background: hsl(250deg 70% 55%);
}

.track:focus-visible {
  outline: 3px solid hsl(210deg 100% 45%);
  outline-offset: 3px;
}

.thumb {
  display: block;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: white;
}
```

React 改变 `justifyContent`，Flexbox 计算滑块的最终位置，Motion 再把滑块从之前的盒子投影到新盒子。

显式 `x` 方案与布局方案都有效。当距离是组件稳定规则的一部分时，优先使用明确值；当最终距离取决于响应式布局、内容或样式时，优先使用布局动画。

启用减少动态效果后也要验证开关。它应立即移动到正确一端，并暴露正确的选中状态。

当前 API 见 [布局动画](https://motion.dev/docs/react-layout-animations)。
