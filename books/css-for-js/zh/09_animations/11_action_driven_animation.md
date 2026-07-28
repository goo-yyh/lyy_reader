# 动作驱动动画

动作驱动动画跟随应用状态。打开、提交、成功、失败和关闭都属于领域事件；动效负责把它们之间的变化可视化。

## 建模明确状态

有时一个二元 `open` 标志就足够。需要处理进入和退出工作的组件，通常还需要过渡状态：

```text
closed → opening → open → closing → closed
```

这些状态可以避免矛盾工作。新的打开请求能够取消关闭，关闭请求也能反转或替换正在进行的打开。

稳定状态必须定义正确语义。模态框打开后，无论进入效果是否完成，都必须具备模态焦点行为。模态框关闭后，也不能仅仅因为淡出仍然可见就继续留在 Tab 顺序中。

## 分离状态与效果

让应用状态成为权威来源：

```js
function setDisclosureState(disclosure, open) {
  disclosure.dataset.state = open ? 'open' : 'closed';

  const button = disclosure.querySelector('button');
  button.setAttribute('aria-expanded', String(open));
}
```

CSS 和动画代码只消费这个状态。动画事件可以通知视觉阶段已经完成，但不能决定展开区域在逻辑上是否打开。

## 取消与重新进入

用户操作可能比动画更快。代码必须处理第二次点击、Escape、路由变化和组件移除。一种实用策略是：

1. 取消当前效果。
2. 递增 transition 令牌。
3. 从当前视觉值或明确端点启动新效果。
4. 忽略旧令牌对应的完成结果。

这样可以防止已经取消的关闭动画，在更新的打开请求之后仍然关闭对话框。

## 模态框生命周期

原生 `dialog` 元素提供顶层放置、模态焦点行为和 Escape 取消语义。动画应扩展这些行为，而不是重新实现它们。

```html
<button class="open-dialog" type="button">Edit profile</button>

<dialog class="profile-dialog" data-state="closed">
  <form method="dialog">
    <h2>Edit profile</h2>
    <label>
      Display name
      <input name="displayName">
    </label>
    <button value="cancel">Cancel</button>
    <button value="save">Save</button>
  </form>
</dialog>
```

```css
.profile-dialog {
  border: 0;
  border-radius: 0.75rem;
  box-shadow: 0 1rem 3rem rgb(0 0 0 / 0.24);
}

.profile-dialog::backdrop {
  background: rgb(8 20 32 / 0.55);
}
```

下面使用 Web Animations API，让进入、退出、取消和完成都保持明确：

```js
const dialog = document.querySelector('.profile-dialog');
const openButton = document.querySelector('.open-dialog');
const reduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

let transitionToken = 0;
let currentEffect = null;

async function runDialogEffect(keyframes) {
  currentEffect?.cancel();

  if (reduceMotion.matches) {
    currentEffect = null;
    return;
  }

  currentEffect = dialog.animate(keyframes, {
    duration: 220,
    easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
    fill: 'both',
  });

  try {
    await currentEffect.finished;
  } catch {
    // Cancellation is expected when a newer action wins.
  }
}

async function openDialog() {
  const token = ++transitionToken;

  if (!dialog.open) {
    dialog.showModal();
  }

  dialog.dataset.state = 'opening';

  await runDialogEffect([
    { opacity: 0, transform: 'translateY(0.75rem) scale(0.98)' },
    { opacity: 1, transform: 'translateY(0) scale(1)' },
  ]);

  if (token === transitionToken) {
    dialog.dataset.state = 'open';
    currentEffect?.cancel();
    currentEffect = null;
  }
}

async function closeDialog(returnValue = '') {
  if (!dialog.open) {
    return;
  }

  const token = ++transitionToken;
  dialog.dataset.state = 'closing';

  await runDialogEffect([
    { opacity: 1, transform: 'translateY(0) scale(1)' },
    { opacity: 0, transform: 'translateY(0.5rem) scale(0.98)' },
  ]);

  if (token === transitionToken && dialog.open) {
    dialog.close(returnValue);
    dialog.dataset.state = 'closed';
    currentEffect?.cancel();
    currentEffect = null;
  }
}

openButton.addEventListener('click', openDialog);

dialog.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeDialog('cancel');
});

dialog.addEventListener('close', () => {
  transitionToken++;
  currentEffect?.cancel();
  currentEffect = null;
  dialog.dataset.state = 'closed';
});
```

带有 `method="dialog"` 的表单按钮默认会立即关闭对话框。如果必须播放退出动效，应拦截该提交，完成验证和应用工作，再使用目标返回值调用 `closeDialog`。

## 练习

说明以下情况会发生什么：用户请求关闭，然后在退出完成前再次请求打开。

## 解答

`openDialog` 会递增 `transitionToken`，`runDialogEffect` 会取消退出效果。取消会结束旧的等待，但旧函数捕获的令牌不再匹配，因此不能调用 `dialog.close()`。新的进入效果成为权威结果。减弱动态效果下虽然不会创建效果，相同的令牌检查仍然执行。
