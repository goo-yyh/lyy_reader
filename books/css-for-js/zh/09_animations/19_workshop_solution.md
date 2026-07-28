# 动画工作坊：完整解答

这三个练习会综合稳定命中区域、transform 组合、重复视觉文字、动作驱动进入与退出、取消、焦点行为和减弱动态效果。所有示例只使用浏览器原语。

## 练习 1：运动鞋缩放

### 要求

- 鼠标悬停和键盘聚焦时，缩放并旋转商品图形。
- 按钮的命中区域和焦点轮廓保持静止。
- 保留一种不依赖运动的状态提示。
- 在减弱动态效果模式下删除位移。

### 完整解答

```html
<button class="product-card" type="button">
  <span class="product-card__art" aria-hidden="true">👟</span>
  <span class="product-card__label">View running shoe</span>
</button>
```

```css
.product-card {
  display: grid;
  gap: 0.75rem;
  width: 14rem;
  padding: 1.25rem;
  border: 2px solid transparent;
  border-radius: 1rem;
  color: #17324d;
  background: #e8f2ff;
  cursor: pointer;
}

.product-card__art {
  display: grid;
  place-items: center;
  min-height: 8rem;
  font-size: 5rem;
  transform: rotate(-6deg) scale(1);
  transition:
    transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1),
    filter 220ms linear;
}

.product-card:is(:hover, :focus-visible) {
  border-color: #2867a3;
}

.product-card:is(:hover, :focus-visible) .product-card__art {
  filter: saturate(1.15);
  transform: rotate(2deg) scale(1.12);
}

.product-card:focus-visible {
  outline: 3px solid #ffbf47;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .product-card__art {
    transition: filter 120ms linear;
    transform: none;
  }

  .product-card:is(:hover, :focus-visible) .product-card__art {
    transform: none;
  }
}
```

父按钮始终不移动。边框与饱和度变化可以在删除缩放和旋转后继续提供反馈。

## 练习 2：导航链接向上翻转

### 要求

- 显示第二份视觉标签，并让它向上滑入。
- 辅助技术只能读取一次链接文字。
- 同时支持 hover 和 `:focus-visible`。
- 减弱动态效果模式回退为静态下划线。

### 完整解答

```html
<a class="flip-link" href="/documentation">
  <span class="visually-hidden">Documentation</span>
  <span class="flip-link__window" aria-hidden="true">
    <span class="flip-link__track">
      <span>Documentation</span>
      <span>Documentation</span>
    </span>
  </span>
</a>
```

```css
.flip-link {
  display: inline-block;
  color: #174d7d;
  text-decoration-thickness: 0.12em;
  text-underline-offset: 0.2em;
}

.flip-link__window {
  display: block;
  height: 1.4em;
  overflow: hidden;
  line-height: 1.4;
}

.flip-link__track {
  display: grid;
  transform: translateY(0);
  transition: transform 180ms ease-out;
}

.flip-link:is(:hover, :focus-visible) .flip-link__track {
  transform: translateY(-50%);
}

.flip-link:focus-visible {
  outline: 3px solid #ffbf47;
  outline-offset: 3px;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

@media (prefers-reduced-motion: reduce) {
  .flip-link {
    text-decoration-line: underline;
  }

  .flip-link__track,
  .flip-link:is(:hover, :focus-visible) .flip-link__track {
    transform: none;
    transition: none;
  }
}
```

视觉标签会从无障碍树中隐藏，屏幕外文字为链接提供唯一且稳定的无障碍名称。

## 练习 3：模态框进入与退出

### 要求

- 使用原生 `dialog` 元素提供模态行为。
- 同时动画化进入和退出，但不能延迟语义上的打开。
- 正确处理 Escape 和显式按钮。
- 快速打开/关闭时取消过期效果。
- 在减弱动态效果模式下跳过位移。

### 完整解答

```html
<button class="modal-open" type="button">Edit account</button>

<dialog class="account-modal" data-state="closed">
  <form class="account-modal__form">
    <h2>Edit account</h2>
    <label>
      Display name
      <input name="displayName" required autofocus>
    </label>
    <div class="account-modal__actions">
      <button class="modal-cancel" type="button">Cancel</button>
      <button type="submit">Save</button>
    </div>
  </form>
</dialog>
```

```css
.account-modal {
  width: min(28rem, calc(100vw - 2rem));
  padding: 0;
  border: 0;
  border-radius: 0.8rem;
  color: #17324d;
  background: white;
  box-shadow: 0 1.25rem 4rem rgb(0 0 0 / 0.28);
}

.account-modal::backdrop {
  background: rgb(8 20 32 / 0.58);
}

.account-modal__form {
  display: grid;
  gap: 1rem;
  padding: 1.25rem;
}

.account-modal__actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
}
```

```js
const modal = document.querySelector('.account-modal');
const modalOpen = document.querySelector('.modal-open');
const modalCancel = modal.querySelector('.modal-cancel');
const modalForm = modal.querySelector('form');
const reducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

let effect = null;
let actionToken = 0;

async function playModal(keyframes) {
  effect?.cancel();

  if (reducedMotion.matches) {
    effect = null;
    return;
  }

  effect = modal.animate(keyframes, {
    duration: 220,
    easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
    fill: 'both',
  });

  try {
    await effect.finished;
  } catch {
    // A newer action canceled this visual phase.
  }
}

async function openModal() {
  const token = ++actionToken;

  if (!modal.open) {
    modal.showModal();
  }

  modal.dataset.state = 'opening';

  await playModal([
    { opacity: 0, transform: 'translateY(0.75rem) scale(0.98)' },
    { opacity: 1, transform: 'translateY(0) scale(1)' },
  ]);

  if (token === actionToken) {
    modal.dataset.state = 'open';
    effect?.cancel();
    effect = null;
  }
}

async function closeModal(returnValue) {
  if (!modal.open) {
    return;
  }

  const token = ++actionToken;
  modal.dataset.state = 'closing';

  await playModal([
    { opacity: 1, transform: 'translateY(0) scale(1)' },
    { opacity: 0, transform: 'translateY(0.5rem) scale(0.98)' },
  ]);

  if (token === actionToken && modal.open) {
    modal.close(returnValue);
    modal.dataset.state = 'closed';
    effect?.cancel();
    effect = null;
  }
}

modalOpen.addEventListener('click', openModal);
modalCancel.addEventListener('click', () => closeModal('cancel'));

modal.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeModal('cancel');
});

modalForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (modalForm.reportValidity()) {
    closeModal('save');
  }
});

modal.addEventListener('close', () => {
  actionToken++;
  effect?.cancel();
  effect = null;
  modal.dataset.state = 'closed';
});
```

`showModal()` 会在进入开始前建立模态语义。退出等待自身可取消效果完成，再调用 `close()`。正常情况下，原生 dialog 行为会把焦点恢复到调用控件；实际应用中仍应验证焦点恢复，尤其是在触发器可能被删除时。

## 完成检查

- 没有动画时，静态端点仍然正确。
- 命中区域和焦点轮廓不会意外移动。
- 应用状态不依赖结束事件。
- 临时效果可以取消并且会被清理。
- 减弱动态效果保留含义并删除非必要位移。
- 已在真实目标浏览器和有代表性的设备上测试。
