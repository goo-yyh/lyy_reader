# 动画无障碍

动画可以解释界面连续性，但大范围移动、缩放、旋转与视差可能让部分用户出现眩晕、恶心、头痛或方向感丧失。

操作系统会提供“减少动态效果”偏好：

![macOS 设置中的减少动态效果偏好](../../images/09_framer_motion_10_01_macos_system_preferences_showing_the_reduce_motion_setting.png)

Web 应用通过 `prefers-reduced-motion` 媒体查询读取它。这个设置不会自动改写站点，应用代码必须明确设计减少后的体验。

## CSS 策略

应先提供静态或减少后的体验，只有用户没有请求减少时，才添加非必要移动：

```css
.notice {
  opacity: 1;
}

@media (prefers-reduced-motion: no-preference) {
  .notice {
    animation: notice-enter 240ms ease-out;
  }
}

@keyframes notice-enter {
  from {
    opacity: 0;
    transform: translateY(0.5rem);
  }
}
```

这种渐进方式不会让最终可见性或状态依赖动画。

## 全站 Motion 策略

`MotionConfig` 可以让整棵子树尊重操作系统偏好：

```jsx
import { MotionConfig } from 'motion/react';

export default function App({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
    </MotionConfig>
  );
}
```

使用 `reducedMotion="user"` 后，如果用户请求减少，Motion 会禁用变换与布局动画。透明度、背景色等数值动画仍然可以保留。

另外两个策略值也有明确用途：

- `"always"` 强制减少动态效果，适合测试。
- `"never"` 忽略系统偏好，不应作为站点默认值。

## 设计替代方式，而不只是关闭开关

`useReducedMotion` 返回当前偏好，并在偏好变化时更新。如果小幅淡入比空间移动更适合表达同一个状态变化，可以使用它：

```jsx
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'motion/react';

export default function StatusPanel({ visible }) {
  const reduceMotion = useReducedMotion();
  const offset = reduceMotion ? 0 : 16;

  return (
    <AnimatePresence>
      {visible && (
        <motion.section
          key="status"
          initial={{ opacity: 0, y: offset }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: offset }}
          aria-live="polite"
        >
          Changes saved
        </motion.section>
      )}
    </AnimatePresence>
  );
}
```

两条路径都传达相同的保存状态。减少后的路径会去掉空间移动，同时保留短暂的透明度过渡。

## 保护用户的动画规则

- 避免自动进行的大范围移动、重复缩放、旋转与视差。
- 装饰性动画应简短且可以中断。
- 绝不能要求用户等待动画完成后才能操作。
- 不要快速闪烁内容。
- 移除动画后，仍要保留焦点、阅读顺序与最终状态。
- 如果动画是体验核心，应提供产品级覆盖选项。
- 非必要连续动画离开视口或页面隐藏后，应暂停。

减少动态效果不等于减少信息。可以根据情况用透明度、颜色、立即状态变化或简短文本替代空间移动。

## 测试偏好

浏览器可以模拟 `prefers-reduced-motion`，无需修改整个操作系统：

![Chrome 开发者工具模拟 prefers-reduced-motion](../../images/09_framer_motion_10_02_screenshot_of_the_chrome_devtools_showing_the_option_to_emulate_prefers_reduced.png)

在 Chromium 开发者工具中打开 Rendering 面板，把“Emulate CSS media feature prefers-reduced-motion”设置为 `reduce`。还要测试真实操作系统设置，因为浏览器与嵌入环境可能存在差异。

验证：

- 初始渲染与水合。
- 进入和退出期间的键盘焦点。
- 动画进行时的快速交互。
- 移除全部变换后的内容顺序与可见性。
- 使用 `MotionConfig reducedMotion="always"` 的自动化测试。

进一步阅读官方 [Motion 无障碍指南](https://motion.dev/docs/react-accessibility) 与 [`useReducedMotion` 参考](https://motion.dev/docs/react-use-reduced-motion)。
