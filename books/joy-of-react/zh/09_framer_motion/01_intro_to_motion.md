# React Motion

Motion 是一个 React 动画库。它可以为普通 CSS 值、手势、进入或离开 DOM 的元素，以及 CSS 过渡无法直接插值的布局变化添加动画。

观察一个改变对齐方式的 Flexbox 容器：

```css
.row {
  display: flex;
  justify-content: flex-start;
  transition: justify-content 300ms;
}

.row.end {
  justify-content: flex-end;
}
```

浏览器无法让 `justify-content` 在两个关键字之间渐变。它会重新计算布局，再立即把子元素放到新坐标。

Motion 可以测量变化前后的盒子，再用变换动画呈现两者之间的视觉差异。这称为**布局动画**：

```jsx
<motion.div
  layout
  className={alignedEnd ? 'row end' : 'row'}
/>
```

## 安装当前软件包

这个库以前使用 `framer-motion` 名称与软件包。当前项目应安装 `motion`，并从 `motion/react` 导入 React API：

```bash
npm install motion
```

```jsx
import { motion } from 'motion/react';
```

Motion for React 要求 React 18.2 或更高版本。应通过锁文件固定软件包版本，不要依赖不断变化的 CDN 最新版本。

## 三类动画

Motion 中的大多数界面动画可以归入三类：

1. **值动画**通过 `animate`、手势属性或变体，改变 `opacity`、`x`、`scale`、颜色等明确值。
2. **布局动画**添加 `layout`，让元素在普通 React 与 CSS 产生新布局后平滑移动或缩放。
3. **存在与共享布局动画**使用 `AnimatePresence` 处理移除元素，并用 `layoutId` 在代表同一对象的不同元素之间建立视觉连接。

这些机制可以组合。列表项可以在进入时淡入，在兄弟元素重排时移动，并在 React 移除之前播放退出动画。

## 用动画支持交互

动画最有价值的用途是解释变化：

- 选中项移动到目标位置，而不是在一处消失、另一处出现。
- 展开的面板说明哪些内容属于哪个控件。
- 共享高亮在焦点移动时保留位置上下文。
- 退出动画让用户有时间理解什么被移除了。

动画不应拖延必要工作，也不能成为状态变化的唯一提示。即使没有动画，DOM、焦点顺序、无障碍名称与语义化控件也必须正确。

用户还可以在操作系统中请求减少动态效果。生产动画系统从一开始就需要明确的减少动态效果策略，而不能把它当作最后的视觉修补。

## 使用满足需求的最小工具

CSS 过渡非常适合简单的悬停、焦点、透明度与变换。动画依赖 React 状态、协调后的组件生命周期、弹簧物理或布局测量时，Motion 更有价值。

引入动画库会增加客户端 JavaScript、运行时测量、需要测试的状态，以及无障碍决策。只有连续性确实能改善理解或反馈时，才应使用 Motion。

可以从 [React Motion 概览](https://motion.dev/docs/react) 与当前 [安装指南](https://motion.dev/docs/react-installation) 开始。
