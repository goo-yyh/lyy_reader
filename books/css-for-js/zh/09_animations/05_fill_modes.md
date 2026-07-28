# 动画填充模式

一个动画效果包含**之前阶段**、**活动阶段**和**之后阶段**。`animation-fill-mode` 控制关键帧值是否在活动阶段之外生效。

```css
@keyframes reveal {
  from {
    opacity: 0;
  }
}

.message {
  animation:
    reveal 300ms ease-out 500ms 1 normal both;
}
```

在这个简写中，`500ms` 是延迟，`1` 是迭代次数，`normal` 是方向，`both` 是填充模式。

## 四种取值

- `none`：关键帧只在活动阶段生效。
- `backwards`：存在正延迟时，在延迟期间应用第一轮即将开始的关键帧值。
- `forwards`：活动阶段结束后，保留效果终点产生的值。
- `both`：同时应用 backwards 与 forwards 填充。

实际填充的端点取决于方向和迭代次数。反向动画从 `100%` 一侧开始。交替动画的迭代次数是奇数还是偶数，也可能决定它最终停在哪个端点。

## 延迟期间的 Backwards 填充

如果没有 backwards fill，延迟进入的元素可能会先短暂显示底层状态：

```css
@keyframes enter {
  from {
    opacity: 0;
    transform: translateY(0.5rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.item {
  animation: enter 220ms ease-out 300ms backwards;
}
```

在 `300ms` 延迟期间，`backwards` 会应用起点的透明度和 transform。它不会把延迟变成活动动画的一部分，只是在之前阶段提供视觉值。

## Forwards 填充与底层样式

Forwards fill 会让动画效果在播放后继续参与级联，但不会重写元素的底层声明：

```css
@keyframes dismiss {
  to {
    opacity: 0;
    transform: translateX(1rem);
  }
}

.notice.is-dismissing {
  animation: dismiss 180ms ease-in forwards;
}
```

这个类名仍然描述“正在关闭”，而不是“已经关闭”。如果其他规则替换动画，或动画被移除，底层可见样式就会返回。因此，持久的应用状态应由类名、属性、DOM 状态或组件状态表达，不能只依靠填充模式。

Forwards fill 也可能让合成图层或动画对象存活得比预期更久。装饰效果完成且不再有作用后，应把它移除。

## 持久状态应显式表达

用关键帧描述过程，用普通声明描述终点：

```css
@keyframes panel-enter {
  from {
    opacity: 0;
    transform: translateY(0.5rem);
  }
}

.panel {
  opacity: 1;
  transform: translateY(0);
}

.panel[data-state='closed'] {
  display: none;
  opacity: 0;
  transform: translateY(0.5rem);
}

.panel[data-state='opening'] {
  animation: panel-enter 220ms ease-out;
}
```

即使动画被禁用、失败或取消，状态选择器仍然定义正确结果。

## 练习

一个列表项在 `200ms` 延迟后进入，逐渐显现并停在正常位置。请避免动画开始前闪现，但不要依赖填充模式来定义持久的打开状态。

## 解答

```css
@keyframes item-enter {
  from {
    opacity: 0;
    transform: translateY(0.4rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.list-item {
  opacity: 1;
  transform: translateY(0);
}

.list-item[data-state='entering'] {
  animation: item-enter 240ms 200ms ease-out backwards;
}

@media (prefers-reduced-motion: reduce) {
  .list-item[data-state='entering'] {
    animation: none;
  }
}
```

`backwards` 只在延迟期间提供隐藏的起点关键帧。普通 `.list-item` 声明定义持久状态，因此完成后移除 `data-state` 不会产生跳变。
