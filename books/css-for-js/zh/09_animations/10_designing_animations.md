# 设计界面动效

动画设计应从解释开始，而不是从曲线开始。先写下用户需要从这次变化中理解什么。如果答案只是“让它更有活力”，这个效果就需要更清晰的职责，或者应当被删除。

## 动效的有效职责

界面动效通常承担以下职责之一：

- **反馈**：确认操作或状态变化。
- **定位**：在内容移动或层级变化时保留空间关系。
- **连续性**：连接同一对象的两种表现形式。
- **注意力**：突出新的或紧急的结果。
- **演示**：解释难以通过静态状态理解的过程。

含义还必须通过文字、对比度充足的颜色、形状、状态或结构表达。动效可以加强消息，但不应成为唯一载体。

## 从两个静态状态开始

先设计静态状态：

```css
.sheet {
  opacity: 0;
  transform: translateY(1rem);
}

.sheet[data-state='open'] {
  opacity: 1;
  transform: translateY(0);
}
```

添加时间控制前，先验证阅读顺序、焦点行为、命中区域和最终布局。随后再判断运动需要解释什么关系。底部浮层从下方进入，可以暗示它属于当前视口；随机对角线通常不会增加信息。

## 时长取决于距离和频率

不存在通用的完美时长。需要考虑：

- 移动距离和视觉变化量；
- 元素尺寸与感知重量；
- 操作属于直接操纵还是被动反馈；
- 交互重复频率；
- 设备和输入条件。

频繁使用的控件应尽快稳定。较大的导航变化可能需要更多时间来保留方向感。不要为了让装饰效果结束而延迟底层操作。

## 缓动表达作用力

进入元素通常适合 ease-out 曲线：先迅速响应，再平稳停下。退出元素可以使用更短的 ease-in，因为它正在离开用户关注区域。在两个可见位置之间移动时，通常适合在两端都进行缓动。

这些是设计假设，不是定律。应比较正常速度、快速中断和真实布局中的运动。一个在独立方块上显得优雅的曲线，放在按钮上可能显得反应迟缓。

## 原点、方向与层级

运动应从触发原因附近开始：

- 菜单可以从触发器所在边缘缩放。
- 选择指示器可以从上一个项目移动过来。
- 展开区域可以从显示它的控件处展开。

同一时刻只设置一个主要运动。当每个子元素都朝不同方向移动时，界面会失去层级。次要元素可以使用更小距离、透明度变化或短暂错峰跟随。

## 动效令牌

共享令牌可以建立节奏，同时为上下文差异保留空间：

```css
:root {
  --motion-duration-fast: 140ms;
  --motion-duration-medium: 240ms;
  --motion-ease-enter: cubic-bezier(0.2, 0.8, 0.2, 1);
  --motion-ease-exit: cubic-bezier(0.4, 0, 1, 1);
  --motion-distance-small: 0.5rem;
}
```

令牌应表达意图，而不是强迫所有交互使用同一个数字。应根据测量到的产品行为更新它们，而不是复制一套所谓通用比例。

## 设计减弱动态效果版本

减弱动态效果是一种替代设计：

```css
@media (prefers-reduced-motion: reduce) {
  :root {
    --motion-duration-fast: 0.01ms;
    --motion-duration-medium: 0.01ms;
    --motion-distance-small: 0rem;
  }
}
```

大幅位移、缩放、旋转、视差和反复摆动都应优先移除。如果短暂透明度变化有助于表达状态，而且不会拖慢任务，则可以保留。必须测试结果，不能假定“时间更短”就一定舒适。

## 练习

设计一条保存后出现的通知。它应确认成功但不抢走焦点，在连续保存时快速稳定，并且在删除全部动效后仍然易于理解。

## 解答

```html
<p class="save-notice" role="status" data-state="hidden">
  <span aria-hidden="true">✓</span>
  Changes saved
</p>
```

```css
.save-notice {
  position: fixed;
  inset: auto 1rem 1rem auto;
  margin: 0;
  padding: 0.75rem 1rem;
  border-radius: 0.6rem;
  color: #0b4f34;
  background: #dff7eb;
  opacity: 0;
  transform: translateY(var(--motion-distance-small, 0.5rem));
  pointer-events: none;
  transition:
    opacity var(--motion-duration-fast, 140ms) linear,
    transform var(--motion-duration-medium, 240ms)
      var(--motion-ease-enter, ease-out);
}

.save-notice[data-state='visible'] {
  opacity: 1;
  transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  .save-notice {
    transform: none;
    transition-duration: 0.01ms;
  }
}
```

勾选图标、文字和实时状态共同承担确认含义。位置保持稳定，焦点不会移动，减弱动态效果分支会删除位移但保留状态更新。
