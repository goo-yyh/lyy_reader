# Transition 与关键帧练习

这些练习会同时使用语义状态、CSS 动效、键盘访问和减弱动态效果。每份解答都足够完整，可以直接放进一个小型 HTML 文档。

## 练习 1：弹出帮助面板

创建一个帮助按钮和面板，并满足以下要求：

- 按钮负责控制 `aria-expanded`。
- 面板打开时淡入并上升。
- 退出 transition 完成后不再可交互。
- 按钮始终是静止的命中目标。
- 请求减弱动态效果的用户立即看到状态变化。

### 解答

```html
<div class="help">
  <button
    class="help__button"
    type="button"
    aria-expanded="false"
    aria-controls="help-panel"
  >
    Help
  </button>
  <div class="help__panel" id="help-panel">
    Use a strong, unique password for this account.
  </div>
</div>
```

```css
.help {
  position: relative;
  display: inline-block;
}

.help__panel {
  position: absolute;
  inset: auto auto calc(100% + 0.5rem) 0;
  width: min(18rem, 80vw);
  padding: 0.75rem;
  border: 1px solid #c7d2df;
  border-radius: 0.5rem;
  background: white;
  box-shadow: 0 0.5rem 1.5rem rgb(0 0 0 / 0.16);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform: translateY(0.4rem);
  transition:
    opacity 160ms ease-in,
    transform 160ms ease-in,
    visibility 0s 160ms;
}

.help[data-open='true'] .help__panel {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translateY(0);
  transition:
    opacity 180ms ease-out,
    transform 180ms ease-out,
    visibility 0s;
}

@media (prefers-reduced-motion: reduce) {
  .help__panel,
  .help[data-open='true'] .help__panel {
    transition: none;
    transform: none;
  }
}
```

```js
const help = document.querySelector('.help');
const helpButton = help.querySelector('.help__button');

helpButton.addEventListener('click', () => {
  const open = help.dataset.open === 'true';
  const nextOpen = !open;

  help.dataset.open = String(nextOpen);
  helpButton.setAttribute('aria-expanded', String(nextOpen));
});
```

延迟切换 `visibility` 可以让面板在透明度退出期间保持可见，随后再退出命中测试。打开状态会移除这段延迟。

## 练习 2：挥手

创建一个按钮，每次触发时播放一次挥手：

- 围绕手的右下方旋转。
- 快速重复点击后仍能可靠地重新开始。
- 动作确认不能只依赖动效。
- 用户请求减弱动态效果时跳过挥手。

### 解答

```html
<button class="wave-button" type="button">
  <span class="wave-button__icon" aria-hidden="true">👋</span>
  <span class="wave-button__label">Say hello</span>
</button>
<p class="wave-result" role="status"></p>
```

```css
@keyframes wave {
  0%,
  100% { transform: rotate(0deg); }
  25% { transform: rotate(18deg); }
  55% { transform: rotate(-12deg); }
  80% { transform: rotate(8deg); }
}

.wave-button__icon {
  display: inline-block;
  transform-origin: 70% 80%;
}

.wave-button__icon.is-waving {
  animation: wave 420ms ease-in-out;
}

@media (prefers-reduced-motion: reduce) {
  .wave-button__icon.is-waving {
    animation: none;
  }
}
```

```js
const waveButton = document.querySelector('.wave-button');
const waveIcon = waveButton.querySelector('.wave-button__icon');
const waveResult = document.querySelector('.wave-result');
const reduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

waveButton.addEventListener('click', () => {
  waveResult.textContent = 'Hello sent';

  if (reduceMotion.matches) {
    return;
  }

  waveIcon.classList.add('is-waving');

  for (const animation of waveIcon.getAnimations()) {
    animation.currentTime = 0;
    animation.play();
  }
});

function clearWaveState() {
  waveIcon.classList.remove('is-waving');
}

waveIcon.addEventListener('animationend', clearWaveState);
waveIcon.addEventListener('animationcancel', clearWaveState);
```

状态文字会独立确认操作。时间线控制可以重新启动现有动画，结束和取消处理器会移除临时样式钩子。
