# 在运行时控制动画

CSS 定义动画效果，应用状态决定效果何时存在、是否运行。应当分离这两种职责：类名或属性描述状态，CSS 描述状态对应的视觉反应。

## 使用自定义属性传入运行时参数

自定义属性可以让同一段动画接受测量值或状态相关值：

```css
@keyframes slide-in {
  from {
    transform: translateX(var(--enter-distance, 1rem));
    opacity: 0;
  }
}

.message {
  animation:
    slide-in var(--enter-duration, 220ms) ease-out;
}
```

```js
const message = document.querySelector('.message');

message.style.setProperty('--enter-distance', '24px');
message.style.setProperty('--enter-duration', '280ms');
```

把不可信数据写入样式声明前必须验证。更稳妥的做法是接受已知数字，再转换为带明确单位的值。

## 播放与暂停

`animation-play-state` 会在当前时间位置暂停时间线：

```css
@keyframes spin {
  to {
    transform: rotate(1turn);
  }
}

.spinner {
  animation: spin 800ms linear infinite;
  animation-play-state: running;
}

.spinner[data-paused='true'] {
  animation-play-state: paused;
}
```

暂停不会重置动画。当值恢复为 `running` 时，会从相同的当前时间继续播放。

Web Animations API 可以通过 `getAnimations()` 暴露 CSS 生成的动画：

```js
const spinner = document.querySelector('.spinner');
const [animation] = spinner.getAnimations();

animation?.pause();
animation?.play();
```

在请求包含子树时，返回列表可能同时包含后代上的 transition 和动画。复杂组件不应假定数组位置，而应有意识地选择目标效果。

## 不依赖布局技巧地重新启动

在同一次渲染更新中移除再添加类名，可能被浏览器合并。虽然在两次写入之间读取布局可以强制同步布局，但这种重启技巧既脆弱，又可能成本很高。

如果效果已经存在，可以直接控制它的时间线：

```js
function restartAnimations(element) {
  for (const animation of element.getAnimations()) {
    animation.currentTime = 0;
    animation.play();
  }
}
```

如果需要一个全新的一次性效果，`Element.animate()` 会返回 `Animation` 对象：

```js
function celebrate(element) {
  const effect = element.animate(
    [
      { transform: 'scale(1)', opacity: 1 },
      { transform: 'scale(1.12)', opacity: 0.7 },
      { transform: 'scale(1)', opacity: 1 },
    ],
    {
      duration: 320,
      easing: 'ease-out',
    }
  );

  return effect.finished;
}
```

动画被取消时，`finished` promise 会拒绝。允许取消的调用方应处理这条路径。

## 清理与减弱动态效果

组件不再需要动画后，动画对象仍可能保留引用并继续消耗资源。应在清理阶段取消命令式效果：

```js
const effect = element.animate(keyframes, options);

function cleanup() {
  effect.cancel();
}
```

启动装饰性命令式动画前，应先读取用户偏好：

```js
const reduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

if (!reduceMotion) {
  celebrate(element).catch(() => {});
}
```

跳过效果时，应用仍然必须设置正确的最终状态。

## 练习

创建一个按钮，用来暂停和继续旋转指示器。即使减弱动态效果 CSS 删除了动画，按钮的 `aria-pressed` 状态和标签也必须保持正确。

## 解答

```html
<span class="runtime-demo">
  <span class="runtime-demo__indicator" aria-hidden="true"></span>
  <button class="runtime-demo__toggle" type="button" aria-pressed="false">
    Pause indicator
  </button>
</span>
```

```css
@keyframes runtime-spin {
  to {
    transform: rotate(1turn);
  }
}

.runtime-demo {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
}

.runtime-demo__indicator {
  width: 1.25rem;
  aspect-ratio: 1;
  border: 0.25rem solid #ccd5df;
  border-top-color: #2867a3;
  border-radius: 50%;
  animation: runtime-spin 800ms linear infinite;
}

.runtime-demo[data-paused='true'] .runtime-demo__indicator {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .runtime-demo__indicator {
    animation: none;
  }
}
```

```js
const demo = document.querySelector('.runtime-demo');
const button = demo.querySelector('.runtime-demo__toggle');

button.addEventListener('click', () => {
  const paused = demo.dataset.paused === 'true';
  const nextPaused = !paused;

  demo.dataset.paused = String(nextPaused);
  button.setAttribute('aria-pressed', String(nextPaused));
  button.textContent = nextPaused
    ? 'Resume indicator'
    : 'Pause indicator';
});
```

即使动画对象不存在，状态仍然有明确含义。当动效可用时，CSS 再解释这个状态。
