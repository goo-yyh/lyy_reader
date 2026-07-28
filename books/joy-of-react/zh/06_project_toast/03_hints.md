# 提示

请逐步使用提示。先阅读当前练习的第一条提示，回到代码继续尝试；只有在明确当前障碍后，再阅读下一条。

## 练习 1：连接表单控件

### 确定状态

表单有两个彼此独立的值：

```jsx
const [message, setMessage] = React.useState('');
const [variant, setVariant] = React.useState('notice');
```

用 `value` 和 `onChange` 绑定文本域。单选组则从选项列表渲染输入，并把 `checked` 绑定到比较结果：

```jsx
{VARIANT_OPTIONS.map((option) => {
  const id = `variant-${option}`;

  return (
    <label key={option} htmlFor={id}>
      <input
        id={id}
        type="radio"
        name="variant"
        value={option}
        checked={variant === option}
        onChange={(event) => {
          setVariant(event.currentTarget.value);
        }}
      />
      {option}
    </label>
  );
})}
```

所有单选输入都要使用相同的 `name`、唯一的 `id` 和稳定的 `key`。映射参数应命名为 `option`，不要用 `variant` 遮蔽状态变量。

## 练习 2：可实时编辑的 Toast 预览

### 设计 prop API

组件需要变体、消息内容和关闭回调。内容既可以通过 `message` prop 传入，也可以使用 `children`；`children` 更灵活：

```jsx
<Toast
  variant={variant}
  onDismiss={() => setIsVisible(false)}
>
  {message}
</Toast>
```

### 选择动态样式和组件

CSS Modules 导出一个对象，因此运行时键需要使用方括号：

```jsx
<div className={`${styles.toast} ${styles[variant]}`}>
```

从查找表中选出图标组件，赋给首字母大写的变量，再渲染它：

```jsx
const Icon = ICONS_BY_VARIANT[variant];

<Icon size={24} aria-hidden="true" />
```

### 显示和隐藏预览

界面中只有一条 Toast 时，布尔值就足够：

```jsx
const [isVisible, setIsVisible] = React.useState(false);
```

提交表单时把它设为 `true`，点击关闭按钮时设为 `false`。不要让 `Toast` 自己拥有这份状态：应由父组件决定它是否存在。

## 练习 3：Toast 队列

### 用集合替换布尔值

每条 Toast 都需要渲染所需数据和稳定身份：

```js
{
  id: crypto.randomUUID(),
  message,
  variant,
}
```

把这些记录保存在数组中，并使用函数式状态更新进行不可变添加和删除：

```jsx
setToasts((currentToasts) => [
  ...currentToasts,
  newToast,
]);

setToasts((currentToasts) =>
  currentToasts.filter((toast) => toast.id !== id)
);
```

### 在表单提交时创建

用 `<form>` 包住控件，在 `onSubmit` 中添加 Toast。先调用 `event.preventDefault()`，追加记录，然后重置 `message` 和 `variant`。

### 渲染并关闭正确记录

在 `ToastShelf` 中映射。把 `key={toast.id}` 放在重复的 `<li>` 上，而不是更深层的子组件上：

```jsx
{toasts.map((toast) => (
  <li key={toast.id}>
    <Toast
      variant={toast.variant}
      onDismiss={() => dismissToast(toast.id)}
    >
      {toast.message}
    </Toast>
  </li>
))}
```

不要使用数组索引作为 key。删除一项会改变后续索引，可能让 React 把状态或 DOM 错配给另一条通知。

## 练习 4：Context

### 确定 Provider API

把 `toasts` 以及所有修改它的函数移入 `ToastProvider`。消费者需要：

```js
{
  toasts,
  createToast,
  dismissToast,
  dismissAllToasts,
}
```

用哨兵默认值创建 Context，并用自定义 Hook 封装读取：

```jsx
const ToastContext = React.createContext(null);

function useToast() {
  const value = React.useContext(ToastContext);

  if (value === null) {
    throw new Error(
      'useToast must be used inside ToastProvider'
    );
  }

  return value;
}
```

### 把 Provider 放得足够高

它应包住所有生产者和消费者的共同祖先。位于这个子树之外的组件无法读取值。

重构后：

- `ToastPlayground` 调用 `createToast`；
- `ToastShelf` 读取 `toasts`；
- 每个 `Toast` 调用 `dismissToast`。

可见行为不应改变。这只是状态所有权重构，不是新功能。

## 练习 5：键盘和屏幕阅读器支持

### 使用 Escape 关闭

在能访问 `dismissAllToasts` 的 Provider 中注册一个全局 `keydown` 监听器：

```jsx
React.useEffect(() => {
  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      dismissAllToasts();
    }
  }

  window.addEventListener('keydown', handleKeyDown);

  return () => {
    window.removeEventListener('keydown', handleKeyDown);
  };
}, [dismissAllToasts]);
```

清理函数必须移除完全相同的事件类型和函数引用。

### 在不移动焦点的情况下播报通知

让通知架始终挂载，并把它标记为礼貌模式 live region：

```jsx
<ol
  role="region"
  aria-live="polite"
  aria-label="Notifications"
>
  {/* Toast items */}
</ol>
```

`polite` 会等待屏幕阅读器自然停顿时再播报非紧急更新。只有真正时间敏感的信息才应使用 assertive 播报。

把视觉编码的变体补充到屏幕阅读器文本中：

```jsx
<p>
  <VisuallyHidden>{variant}: </VisuallyHidden>
  {children}
</p>
```

用 `aria-label` 标注仅含图标的关闭按钮，并用 `aria-hidden="true"` 隐藏装饰性 SVG 图标。

## 练习 6：提取自定义 Hook

### 分离可复用生命周期和应用行为

可复用的部分是“监听某个按键并调用回调”，而不是“关闭 Toast”。合适的 API 是：

```jsx
useKeydown('Escape', dismissAllToasts);
```

在 `useKeydown` 内部，通过 Effect 添加监听器，在 cleanup 中移除，并把 `key` 和 `callback` 都列入依赖。

如果调用方每次渲染都创建新回调，Effect 也会在每次渲染时重新订阅。这样仍然正确，但在这里没有必要，因此可以稳定 Provider 回调：

```jsx
const dismissAllToasts = React.useCallback(() => {
  setToasts([]);
}, []);
```

不要关闭依赖 linter。可复用 Hook 应明确表达响应式输入，并让 setup 与 cleanup 保持对称。

关于 live region 的无障碍原理，可阅读 MDN 的 [ARIA live regions 指南](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions)。
