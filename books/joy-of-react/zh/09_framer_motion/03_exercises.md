# 练习：把开关迁移到 Motion

这个练习会用状态驱动的 Motion 动画替换 CSS 过渡，同时保留原生按钮行为与开关语义。

## 起始代码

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
      aria-label="Enable notifications"
      className={styles.track}
      onClick={() => setOn((current) => !current)}
    >
      <span
        aria-hidden="true"
        className={styles.thumb}
        data-on={on}
      />
    </button>
  );
}
```

```css
.track {
  width: 64px;
  height: 36px;
  padding: 4px;
  border: 0;
  border-radius: 999px;
  background: hsl(220deg 10% 70%);
  cursor: pointer;
}

.thumb {
  display: block;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: white;
  transform: translateX(0);
  transition: transform 180ms ease-out;
}

.thumb[data-on='true'] {
  transform: translateX(28px);
}
```

## 要求

- 安装 `motion`，并把滑块替换为 Motion 组件。
- 根据 `on` 控制它的水平位置。
- 使用弹簧过渡。
- 首次挂载时不要播放动画。
- 删除 CSS 过渡与变换规则。
- 保留 `role="switch"`、`aria-checked`、无障碍名称与键盘激活能力。

## 解答

```jsx
import { useState } from 'react';
import { motion } from 'motion/react';
import styles from './Toggle.module.css';

export default function Toggle() {
  const [on, setOn] = useState(false);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label="Enable notifications"
      className={styles.track}
      onClick={() => setOn((current) => !current)}
    >
      <motion.span
        aria-hidden="true"
        className={styles.thumb}
        initial={false}
        animate={{ x: on ? 28 : 0 }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 36,
        }}
      />
    </button>
  );
}
```

```css
.track {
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

按钮继续负责状态与语义，Motion 只控制滑块的呈现。`initial={false}` 会让首次绘制位置直接匹配当前状态。

使用指针、空格、回车与屏幕阅读器验证开关。即使动画禁用，状态也必须保持清晰。

相关 API 见 [React 动画](https://motion.dev/docs/react-animation) 与 [过渡](https://motion.dev/docs/react-transitions)。
