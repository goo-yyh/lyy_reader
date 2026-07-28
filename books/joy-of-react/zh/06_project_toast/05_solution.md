# 解答

这份解答用六个小步骤完成 Toast 系统。代码重点放在状态模型、组件 API、无障碍和可复用行为上；起始仓库提供周边样式与文件结构。

## 练习 1：连接表单控件

文本域和单选组都应由 React 状态控制。用一个状态变量保存当前变体，再从合法选项列表派生单选按钮：

```jsx
const VARIANT_OPTIONS = [
  'notice',
  'warning',
  'success',
  'error',
];

function ToastPlayground() {
  const [message, setMessage] = React.useState('');
  const [variant, setVariant] = React.useState(
    VARIANT_OPTIONS[0]
  );

  return (
    <form>
      <label htmlFor="message">Message</label>
      <textarea
        id="message"
        value={message}
        onChange={(event) => {
          setMessage(event.currentTarget.value);
        }}
      />

      <fieldset>
        <legend>Variant</legend>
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
      </fieldset>
    </form>
  );
}
```

四个单选输入共享同一个 `name`，因此浏览器会把它们视为一组。`checked` 表达式把每个输入绑定到唯一的 `variant` 值。把映射参数命名为 `option`，也能避免遮蔽外层的 `variant` 状态变量。

## 练习 2：可实时编辑的 Toast 预览

`Toast` 组件需要三个输入：

- `variant` 选择颜色和图标；
- `children` 提供消息；
- `onDismiss` 让父组件决定“关闭”的实际含义。

```jsx
const ICONS_BY_VARIANT = {
  notice: Info,
  warning: AlertTriangle,
  success: CheckCircle,
  error: AlertOctagon,
};

function Toast({ variant, onDismiss, children }) {
  const Icon = ICONS_BY_VARIANT[variant];

  return (
    <div className={`${styles.toast} ${styles[variant]}`}>
      <div className={styles.iconContainer}>
        <Icon size={24} aria-hidden="true" />
      </div>
      <p className={styles.content}>{children}</p>
      <button
        className={styles.closeButton}
        onClick={onDismiss}
        aria-label="Dismiss notification"
      >
        <X size={24} aria-hidden="true" />
      </button>
    </div>
  );
}
```

`styles[variant]` 使用状态值作为对象键。把选中的图标组件赋给首字母大写的 `Icon` 变量后，JSX 就能像渲染其他组件一样渲染它。

预览区域可以先条件渲染一条 Toast：

```jsx
const [isVisible, setIsVisible] = React.useState(false);

{isVisible && (
  <Toast
    variant={variant}
    onDismiss={() => setIsVisible(false)}
  >
    {message}
  </Toast>
)}
```

布尔状态足以表示单条预览。下一项练习会把它替换为集合。

## 练习 3：Toast 队列

多条通知需要一个记录数组。每条记录保存稳定 ID、消息和变体：

```jsx
const [toasts, setToasts] = React.useState([]);

function handleCreateToast(event) {
  event.preventDefault();

  const newToast = {
    id: crypto.randomUUID(),
    message,
    variant,
  };

  setToasts((currentToasts) => [
    ...currentToasts,
    newToast,
  ]);

  setMessage('');
  setVariant(VARIANT_OPTIONS[0]);
}

function handleDismissToast(id) {
  setToasts((currentToasts) =>
    currentToasts.filter((toast) => toast.id !== id)
  );
}
```

当多次添加或删除在 React 下次渲染前排队时，函数式状态更新尤为重要：它总能收到最新的待处理数组。用户创建 Toast 时调用 `crypto.randomUUID()`，所得 ID 同时充当 React key 和关闭目标。

使用真正的表单，让键盘用户可以按 Enter 提交：

```jsx
<form onSubmit={handleCreateToast}>
  {/* Controlled message and variant fields */}
  <Button type="submit">Pop Toast!</Button>
</form>
```

`ToastShelf` 把数据映射为组件，并把稳定 key 放在最外层重复元素上：

```jsx
function ToastShelf({
  toasts,
  onDismissToast,
}) {
  return (
    <ol className={styles.wrapper}>
      {toasts.map((toast) => (
        <li
          key={toast.id}
          className={styles.toastWrapper}
        >
          <Toast
            variant={toast.variant}
            onDismiss={() => onDismissToast(toast.id)}
          >
            {toast.message}
          </Toast>
        </li>
      ))}
    </ol>
  );
}
```

## 练习 4：Context

通知可能来自彼此无关的多个功能，因此 Toast 状态适合放在应用级作用域。Provider 集中管理集合，并暴露一个小型命令 API：

```jsx
const ToastContext = React.createContext(null);

export function useToast() {
  const value = React.useContext(ToastContext);

  if (value === null) {
    throw new Error(
      'useToast must be used inside ToastProvider'
    );
  }

  return value;
}

function ToastProvider({ children }) {
  const [toasts, setToasts] = React.useState([]);

  function createToast(message, variant) {
    const newToast = {
      id: crypto.randomUUID(),
      message,
      variant,
    };

    setToasts((currentToasts) => [
      ...currentToasts,
      newToast,
    ]);
  }

  function dismissToast(id) {
    setToasts((currentToasts) =>
      currentToasts.filter((toast) => toast.id !== id)
    );
  }

  function dismissAllToasts() {
    setToasts([]);
  }

  const value = {
    toasts,
    createToast,
    dismissToast,
    dismissAllToasts,
  };

  return (
    <ToastContext.Provider value={value}>
      {children}
    </ToastContext.Provider>
  );
}
```

`useToast` 中的守卫会把缺少 Provider 的情况立即转化为描述清楚的错误，而不是等到后续解构时才失败。

把需要通知能力的应用区域包起来：

```jsx
function App() {
  return (
    <ToastProvider>
      <ToastPlayground />
      <Footer />
    </ToastProvider>
  );
}
```

此后，`ToastPlayground`、`ToastShelf` 和 `Toast` 可以调用 `useToast()`，不必经过中间组件层层传递状态与处理函数。

## 练习 5：键盘和屏幕阅读器支持

非紧急通知不应抢走焦点。让 live region 始终挂载，以礼貌模式播报新增内容，并为区域提供可访问名称：

```jsx
function ToastShelf() {
  const { toasts, dismissToast } = useToast();

  return (
    <ol
      className={styles.wrapper}
      role="region"
      aria-live="polite"
      aria-label="Notifications"
    >
      {toasts.map((toast) => (
        <li
          key={toast.id}
          className={styles.toastWrapper}
        >
          <Toast
            variant={toast.variant}
            onDismiss={() => dismissToast(toast.id)}
          >
            {toast.message}
          </Toast>
        </li>
      ))}
    </ol>
  );
}
```

通知插入前，这个区域就必须已经存在；同时挂载 live region 和第一条消息，并不能被所有屏幕阅读器稳定播报。

把变体加入无障碍文本，隐藏装饰性图标，并给仅含图标的按钮提供有意义的名称：

```jsx
function Toast({ variant, onDismiss, children }) {
  const Icon = ICONS_BY_VARIANT[variant];

  return (
    <div className={`${styles.toast} ${styles[variant]}`}>
      <div className={styles.iconContainer}>
        <Icon size={24} aria-hidden="true" />
      </div>
      <p className={styles.content}>
        <VisuallyHidden>{variant}: </VisuallyHidden>
        {children}
      </p>
      <button
        className={styles.closeButton}
        onClick={onDismiss}
        aria-label="Dismiss notification"
      >
        <X size={24} aria-hidden="true" />
      </button>
    </div>
  );
}
```

Escape 快捷键可以在不移动焦点的情况下清空通知：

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

生产应用还应协调全局键盘快捷键，避免 Escape 同时被模态框、菜单或其他正在进行的交互消费。

## 练习 6：提取自定义 Hook

事件监听器的生命周期可以复用。把它提取为接收按键和回调的 Hook：

```jsx
function useKeydown(key, callback) {
  React.useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === key) {
        callback(event);
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [key, callback]);
}
```

Provider 提供稳定回调并调用这个 Hook：

```jsx
const dismissAllToasts = React.useCallback(() => {
  setToasts([]);
}, []);

useKeydown('Escape', dismissAllToasts);
```

依赖列表完整；输入改变或组件卸载时，旧监听器都会被移除；Hook 本身也足够通用，可以复用于其他键盘交互。

还可以在仓库的 [`solution` 分支](https://github.com/joy-of-react/project-toast/tree/solution)查看完成后的实现，但该分支只是参考实现，不能替代对上述状态与无障碍决策的理解。
