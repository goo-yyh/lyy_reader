# CSS 关键帧动画

Transition 连接两个计算状态。关键帧动画可以描述多个停靠点、重复、反向和暂停，也可以在没有前一次样式变化的情况下开始。

```css
@keyframes rise-and-settle {
  from {
    opacity: 0;
    transform: translateY(0.75rem);
  }
  70% {
    opacity: 1;
    transform: translateY(-0.1rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.notice {
  animation: rise-and-settle 320ms ease-out;
}
```

`from` 和 `to` 分别是 `0%` 与 `100%` 的别名。

## 关键帧的组装

每个动画属性都会独立组装。如果某个属性在一个偏移位置没有声明，浏览器会使用定义它的相邻值穿过该位置进行插值。缺失的端点会使用底层计算值：

```css
@keyframes highlight {
  50% {
    background-color: gold;
    transform: scale(1.04);
  }
}
```

这段动画会从元素原有的背景和 transform 开始，并最终回到这些值。如果底层样式可能改变，明确写出端点更容易推理。

位于同一偏移位置的多个关键帧块会参与级联，而不是创建多个独立时刻：

```css
@keyframes pulse {
  50% { opacity: 0.6; }
  50% { transform: scale(1.08); }
}
```

## 停靠点之间的时间

动画元素上的 `animation-timing-function` 会应用于每段关键帧区间。关键帧内部声明的缓动函数控制从该关键帧开始的区间：

```css
@keyframes bounce-once {
  0% {
    transform: translateY(0);
    animation-timing-function: ease-out;
  }
  45% {
    transform: translateY(-1rem);
    animation-timing-function: ease-in;
  }
  100% {
    transform: translateY(0);
  }
}
```

最后一个关键帧之后没有区间，因此写在其中的缓动函数不会产生作用。

## 迭代与方向

各个长属性完整暴露了动画时间线：

```css
@keyframes orbit {
  to {
    transform: rotate(1turn);
  }
}

.loader {
  animation-name: orbit;
  animation-duration: 900ms;
  animation-timing-function: linear;
  animation-delay: 0ms;
  animation-iteration-count: infinite;
  animation-direction: normal;
  animation-fill-mode: none;
  animation-play-state: running;
}
```

`animation-direction` 可以是 `normal`、`reverse`、`alternate` 或 `alternate-reverse`。当结束状态需要自然回到起点时，交替方向可以避免跳变。迭代次数也可以是小数，此时最后一轮可以停在中途。

负延迟会让动画从时间线已经经过一段时间的位置开始。这可以分散多个相同循环，而不必编写多套关键帧：

```css
.dot:nth-child(2) {
  animation-delay: -200ms;
}

.dot:nth-child(3) {
  animation-delay: -400ms;
}
```

## 多段动画与组合

用逗号分隔的动画列表可以作用于同一个元素：

```css
@keyframes enter {
  from {
    opacity: 0;
    transform: translateY(0.5rem);
  }
}

@keyframes glow {
  to {
    box-shadow: 0 0 1rem gold;
  }
}

.badge {
  animation:
    enter 240ms ease-out both,
    glow 1.2s 240ms ease-in-out infinite alternate;
}
```

默认情况下，影响同一属性的动画使用替换组合，后面的效果可能覆盖前面的效果。`animation-composition` 为可组合值提供了 `add` 和 `accumulate` 行为，但不同引擎和不同值类型获得这项能力的时间并不一致。依赖加法结果前，应使用特性检测并验证实际属性。

把不同职责放在嵌套包装层上通常更可预测：外层负责位移，子元素负责缩放。

## 生命周期与事件

当一个非 `none` 的动画名称开始应用时，浏览器会创建动画。移除后立即重新添加相同类名，并不能保证形成独立样式变化或重新启动。

`animationstart`、`animationiteration`、`animationend` 和 `animationcancel` 事件可以观察播放过程。它们不应成为应用正确性的唯一来源：元素移除、动画取消、减弱动态效果样式或零时长都可能改变事件是否发生。

## 练习

创建一个包含三个圆点的等待指示器。三个圆点应依次上升并淡入，但不能定义三套不同关键帧。组件必须包含稳定的文字标签，并在用户请求减弱动态效果时变为静止状态。

## 解答

```html
<span class="pending" role="status">
  <span class="pending__label">Saving</span>
  <span class="pending__dots" aria-hidden="true">
    <span></span><span></span><span></span>
  </span>
</span>
```

```css
@keyframes pending-dot {
  0%,
  100% {
    opacity: 0.4;
    transform: translateY(0);
  }
  50% {
    opacity: 1;
    transform: translateY(-0.3rem);
  }
}

.pending {
  display: inline-flex;
  align-items: baseline;
  gap: 0.4rem;
}

.pending__dots {
  display: inline-flex;
  gap: 0.2rem;
}

.pending__dots > span {
  width: 0.35rem;
  aspect-ratio: 1;
  border-radius: 50%;
  background: currentColor;
  animation: pending-dot 750ms ease-in-out infinite;
}

.pending__dots > span:nth-child(2) {
  animation-delay: -500ms;
}

.pending__dots > span:nth-child(3) {
  animation-delay: -250ms;
}

@media (prefers-reduced-motion: reduce) {
  .pending__dots > span {
    animation: none;
    opacity: 0.75;
  }
}
```

负延迟把同一段动画放在时间线的三个位置。实时状态仍然易于理解，因为真正表达含义的是“Saving”文字，而不是运动本身。
