# 指针命中测试

CSS 的 `pointer-events` 属性控制元素能否成为指针命中测试的目标。它与浏览器的 Pointer Events JavaScript API 有关，但并不是同一个概念。

设置 `pointer-events: none` 后，浏览器在鼠标、触控笔或触摸点下方选择目标时，会跳过这个可见元素：

```html
<button class="covered-button">Open settings</button>
<div class="visual-overlay" aria-hidden="true"></div>
```

```css
.visual-overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    to bottom,
    transparent,
    hsl(220deg 50% 10% / 0.2)
  );
}
```

覆盖层仍然可见，但下面的按钮可以接收指针交互。

## 不阻塞页面的通知层

覆盖整个视口的图层便于定位多条 toast，但它的空白区域不应阻挡应用：

```html
<button>Continue editing</button>

<section class="toast-layer" aria-label="Notifications">
  <article class="toast" role="status">
    Draft saved.
    <button type="button">Dismiss</button>
  </article>
</section>
```

```css
.toast-layer {
  position: fixed;
  inset: 0;
  z-index: 20;
  display: grid;
  place-items: end center;
  padding: 1rem;
  pointer-events: none;
}

.toast {
  pointer-events: auto;
}
```

图层空白区域会在命中测试中被跳过，而 toast 及其关闭按钮通过 `pointer-events: auto` 恢复交互。

还要注意事件传播：如果某个后代成为目标，事件仍会沿正常的捕获与冒泡路径传播。因此，即使 `.toast-layer` 本身不是命中目标，它上面的监听器仍可能观察到来自 `.toast` 的事件。

## 它不是禁用状态

`pointer-events: none` 只影响指针目标，并不一定会：

- 把元素移出键盘顺序焦点。
- 阻止键盘激活已经可以聚焦的控件。
- 对无障碍 API 隐藏内容。
- 传达控件当前不可用。
- 阻止代码调用 `.click()`。

禁用原生表单控件时，应使用它的 `disabled` 属性。如果需要暂时让整个子树不可交互，可以在焦点和无障碍行为符合产品需求时考虑 `inert`。自定义控件使用 `aria-disabled="true"` 时，JavaScript 还必须阻止激活，同时保留预期的焦点行为。

不要只用 `pointer-events: none` 禁用按钮：

```html
<button type="submit" disabled>
  Saving…
</button>
```

## 排查意外点击问题

可见控件没有响应时：

1. 检查指针下方真正命中的是哪个元素。
2. 检查目标及重叠兄弟元素的 `pointer-events`。
3. 检查层叠上下文和 `z-index`。
4. 查找透明的固定或绝对定位覆盖层。
5. 单独测试键盘访问。

命中测试修改应保持窄范围。重新组织尺寸过大的覆盖层通常更简单，但当视觉图层确实需要覆盖比可交互后代更大的区域时，`pointer-events` 就很合适。
