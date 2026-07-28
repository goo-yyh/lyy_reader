# CSS Transition

Transition 会把一个 CSS 属性从之前的计算值插值到新的计算值。它不会创建状态变化；选择器、属性、类名或行内样式才负责改变状态。Transition 描述的是视觉值如何追上新状态。

```css
.button {
  background: #2867a3;
  transform: translateY(0);
  transition:
    background-color 160ms linear,
    transform 180ms ease-out;
}

.button:is(:hover, :focus-visible) {
  background: #174d7d;
  transform: translateY(-2px);
}
```

如果进入和退出状态都应播放动效，就把 transition 声明放在基础规则中。如果声明只存在于 `:hover`，悬停一结束它就会消失，反向变化可能直接跳到终点。

## Transition 属性

简写组合了四个概念：

```css
.panel {
  transition:
    opacity 200ms ease-out 40ms,
    transform 240ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
```

- `transition-property` 选择属性。
- `transition-duration` 设置活动时长。
- `transition-timing-function` 把线性进度映射为缓动后的进度。
- `transition-delay` 推迟开始时间；负延迟会让动画从中途开始。

应优先列出明确属性，而不是使用 `transition: all`。`all` 可能意外动画化未来的维护改动，包括成本较高的布局属性，或本应立即切换的值。

当多个长属性列表长度不同时，CSS 会按照列表匹配规则重复或截断值。把每段 transition 完整写在简写中，通常更容易审查。

## 缓动函数

缓动会改变人对重量和因果关系的感受：

- `linear` 保持匀速推进，更适合连续指示器，而不是直接操作反馈。
- `ease-out` 开始快、接近终点时减速，常用于进入画面的元素。
- `ease-in` 开始慢、随后加速，适合离开当前关注区域的元素。
- `ease-in-out` 强调两个端点，适合在两个可见位置之间移动。
- `cubic-bezier()` 定义自定义曲线。
- `steps()` 按离散间隔推进，适合精灵帧或计数器。

时长和曲线是同一个系统。变化强烈的曲线在短时长下可能显得突兀，在长时长下又可能显得拖沓。应测试完整交互，而不是孤立地选择某个值。

## 中断与反向

Transition 可以被中断。如果目标值在中途改变，浏览器会从当前插值结果开始，而不是先跳回原始端点。反向 transition 还会使用缩短行为，因此快速移入再移出不一定要完整播放两段时长。

不要把 `transitionend` 当成恢复正确状态的唯一方式。当 transition 被取消、元素被移除或时长变为零时，事件可能不会触发。状态和语义在事件发生前就应正确；事件只应用于清理或增强。

## 可插值、离散与不可动画化的值

不同属性有不同的动画类型：

- 数字、长度、颜色和兼容的 transform 通常可以插值。
- 离散值不会产生中间值，而是在规定的时间点切换。
- 某些属性不可动画化。

`height: auto` 通常不能和一个长度插值，因为实际尺寸依赖布局。可以改为动画化测量后的长度、兼容的网格轨道或视觉包装层，并用动态内容测试所选方案。

现代 CSS 可以通过 `transition-behavior: allow-discrete` 让离散属性参与 transition。`@starting-style` 可以为刚刚进入渲染状态的元素提供变化前样式：

```css
.toast {
  display: block;
  opacity: 1;
  transform: translateY(0);
  transition:
    opacity 180ms ease-out,
    transform 180ms ease-out,
    display 180ms allow-discrete;
}

.toast.is-closed {
  display: none;
  opacity: 0;
  transform: translateY(0.5rem);
}

@starting-style {
  .toast {
    opacity: 0;
    transform: translateY(0.5rem);
  }
}
```

不同现代浏览器引擎在不同时间实现了离散 transition 和 starting style。应把它视为渐进增强：验证目标浏览器，并保证即使 `display` 立即切换，打开和关闭状态仍然可用。

## 避免悬停闪烁

不要移动定义自身悬停条件的几何区域。应使用静止的父元素作为命中目标：

```css
.link {
  display: inline-block;
}

.link > span {
  display: inline-block;
  transition: transform 140ms ease-out;
}

.link:is(:hover, :focus-visible) > span {
  transform: translateY(-0.15em);
}
```

通过 `:focus-visible`，键盘用户也能获得同样的视觉反馈。

## 练习

创建一个包含两种状态的开关。当 `aria-pressed` 变为 `true` 时，指示块移动 `1.5rem` 并改变颜色。不要使用 `transition: all`，并提供减弱动态效果分支。

## 解答

```html
<button class="status-toggle" type="button" aria-pressed="false">
  <span class="status-toggle__track" aria-hidden="true">
    <span class="status-toggle__thumb"></span>
  </span>
  Notifications
</button>
```

```css
.status-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
}

.status-toggle__track {
  width: 3rem;
  padding: 0.15rem;
  border-radius: 999px;
  background: #77808a;
  transition: background-color 180ms linear;
}

.status-toggle__thumb {
  display: block;
  width: 1.2rem;
  aspect-ratio: 1;
  border-radius: 50%;
  background: white;
  transform: translateX(0);
  transition: transform 180ms ease-out;
}

.status-toggle[aria-pressed='true'] .status-toggle__track {
  background: #16734b;
}

.status-toggle[aria-pressed='true'] .status-toggle__thumb {
  transform: translateX(1.5rem);
}

@media (prefers-reduced-motion: reduce) {
  .status-toggle__track,
  .status-toggle__thumb {
    transition-duration: 0.01ms;
  }
}
```

```js
const toggle = document.querySelector('.status-toggle');

toggle.addEventListener('click', () => {
  const pressed = toggle.getAttribute('aria-pressed') === 'true';
  toggle.setAttribute('aria-pressed', String(!pressed));
});
```

无障碍状态保存在 `aria-pressed` 中，CSS 只负责把它可视化。即使动效被减弱或无法使用，颜色和指示块的最终位置仍能表达状态。
