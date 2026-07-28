# Motion 入门

Motion 组件会渲染普通 HTML 或 SVG 元素，同时增加动画属性。`motion.div` 渲染 `<div>`，`motion.button` 渲染 `<button>`，二者都接受对应元素的普通属性。

## 状态驱动动画

下面的组件会在按下按钮时移动圆点：

```jsx
import { useState } from 'react';
import { motion } from 'motion/react';

export default function MovingDot() {
  const [moved, setMoved] = useState(false);

  return (
    <section>
      <div className="track">
        <motion.div
          className="dot"
          initial={false}
          animate={{ x: moved ? 120 : 0 }}
          transition={{
            type: 'spring',
            stiffness: 320,
            damping: 28,
          }}
        />
      </div>

      <button
        type="button"
        onClick={() => setMoved((current) => !current)}
      >
        Move dot
      </button>
    </section>
  );
}
```

`animate` 是声明式目标。`moved` 变化后，React 会渲染新的 `x` 目标，Motion 再从当前视觉值动画到目标值。

`x` 是变换快捷方式。数字表示像素，因此 Motion 会应用相当于 `translateX(120px)` 的效果，却不会改变文档布局。兄弟元素仍会把圆点视为位于原始盒子中。

`initial={false}` 会关闭进入动画。圆点直接从当前 `animate` 目标开始，只在状态变化后移动。

## 弹簧与补间

Motion 会根据属性类型选择实用默认值。`x` 与 `scale` 等物理变换通常使用弹簧，透明度等属性则使用基于时长的缓动。

物理弹簧主要由以下参数控制：

- `stiffness`：朝目标加速的强度。
- `damping`：抵抗振荡的强度。
- `mass`：数值拥有的惯性。

```jsx
<motion.div
  animate={{ x: active ? 120 : 0 }}
  transition={{
    type: 'spring',
    stiffness: 240,
    damping: 24,
    mass: 0.8,
  }}
/>
```

设计明确要求固定时长与缓动曲线时，使用补间：

```jsx
<motion.div
  animate={{ opacity: visible ? 1 : 0 }}
  transition={{
    type: 'tween',
    duration: 0.2,
    ease: 'easeOut',
  }}
/>
```

不要一次调整所有可用参数。调整弹簧时，可以先从刚度与阻尼开始。提供刚度、阻尼或质量等物理参数后，`duration` 与 `bounce` 等基于时长的弹簧选项会被覆盖。

## 进入、更新与退出

`initial` 与 `animate` 描述组件如何进入与更新：

```jsx
<motion.article
  initial={{ opacity: 0, y: 8 }}
  animate={{ opacity: 1, y: 0 }}
/>
```

React 会立即移除组件，因此 `exit` 属性需要 `AnimatePresence` 保持节点挂载，直到动画完成：

```jsx
import { AnimatePresence, motion } from 'motion/react';

<AnimatePresence>
  {open && (
    <motion.dialog
      key="settings"
      open
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
    >
      Settings
    </motion.dialog>
  )}
</AnimatePresence>
```

`AnimatePresence` 的直接子元素需要稳定且有意义的键。对于可以重排的集合，数组索引不是稳定身份。

## 手势状态

手势属性会暂时覆盖动画值，并在手势结束后返回当前目标：

```jsx
<motion.button
  type="button"
  whileHover={{ scale: 1.03 }}
  whileFocus={{ scale: 1.03 }}
  whileTap={{ scale: 0.97 }}
>
  Save
</motion.button>
```

悬停不能成为发现必要行为的唯一方式。应为键盘用户提供焦点处理，保留按钮的语义状态，并确保禁用变换后交互仍能理解。

## 用变体命名状态

变体能让重复或协调后的状态更易阅读：

```jsx
const panel = {
  closed: { opacity: 0, y: -8 },
  open: { opacity: 1, y: 0 },
};

<motion.section
  variants={panel}
  initial={false}
  animate={open ? 'open' : 'closed'}
/>
```

变体标签可以沿后代 Motion 组件传播，适合协调列表动画。只有命名能改善状态模型时才使用它；只有两个值的单一元素通常只需要 `animate`。

## 性能边界

变换与透明度通常不会触发文档重排，是良好的首选。滤镜、大型阴影与大面积半透明图层仍可能带来昂贵绘制。布局动画还要执行测量与投影，因此需要在代表性内容和较慢设备上测试。

Motion 只改变呈现方式，应用状态仍应由 React 管理。不要把动画回调当作业务状态变正确的唯一位置。

进一步阅读当前 [动画指南](https://motion.dev/docs/react-animation)、[过渡参考](https://motion.dev/docs/react-transitions) 与 [`AnimatePresence` 参考](https://motion.dev/docs/react-animate-presence)。
