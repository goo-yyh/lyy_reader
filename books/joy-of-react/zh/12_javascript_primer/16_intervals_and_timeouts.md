# Interval 与 Timeout

定时器会把回调安排为未来的事件循环任务：

```js
const timeoutId = window.setTimeout(() => {
  console.log('At least one second has passed');
}, 1000);
```

延迟是**最短等待时间**，不是精确约定。只有当前任务和队列中更早的工作结束后，回调才能运行。浏览器可能限制后台标签页中的定时器，深度嵌套的短定时器也会受到最小延迟限制。

## 单次 Timeout

`setTimeout` 安排一个回调并返回 ID。回调运行前，可以用 `clearTimeout` 取消：

```js
const timeoutId = window.setTimeout(() => {
  showReminder();
}, 5 * 60 * 1000);

window.clearTimeout(timeoutId);
```

`5 * 60 * 1000` 比 `300000` 更清楚地表达了五分钟。

不要把代码字符串传给定时器。函数更容易分析，也能避免类似 eval 的安全风险。

## 重复 Interval

`setInterval` 会安排重复回调：

```js
const intervalId = window.setInterval(() => {
  updateClock();
}, 1000);

window.clearInterval(intervalId);
```

Interval 不会自动等待异步回调完成。如果工作时间可能长于间隔，多次执行可能重叠。

异步轮询可以使用递归 timeout，让下一次等待从当前请求结束后开始：

```js
function startPolling() {
  let stopped = false;
  let timeoutId;

  async function poll() {
    try {
      await refreshData();
    } finally {
      if (!stopped) {
        timeoutId = window.setTimeout(poll, 10_000);
      }
    }
  }

  poll();

  return () => {
    stopped = true;
    window.clearTimeout(timeoutId);
  };
}
```

生产轮询还应取消正在进行的请求，在适当情况下暂停，并在连续失败后使用退避策略。

## React 中的定时器清理

在同一个 effect 中创建并清理定时器：

```jsx
import { useEffect, useState } from 'react';

function ElapsedSeconds() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setSeconds((current) => current + 1);
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  return <output>{seconds}</output>;
}
```

函数式状态更新可以避免捕获过期的 `seconds` 值。清理能防止组件卸载后留下孤立 interval，也让 effect 能安全通过 React 开发模式的 setup-cleanup 检查。

## 练习

实现 `startCountdown(seconds, onTick, onDone)`。它应立即调用一次 `onTick`，之后每秒调用一次，到达零时调用 `onDone`，并返回一个取消函数。

## 解答

```js
function startCountdown(seconds, onTick, onDone) {
  let remaining = Math.max(0, seconds);
  let intervalId;
  let finished = false;

  function finish() {
    if (finished) {
      return;
    }

    finished = true;
    window.clearInterval(intervalId);
    onDone();
  }

  onTick(remaining);

  if (remaining === 0) {
    finish();
  } else {
    intervalId = window.setInterval(() => {
      remaining -= 1;
      onTick(remaining);

      if (remaining === 0) {
        finish();
      }
    }, 1000);
  }

  return () => {
    finished = true;
    window.clearInterval(intervalId);
  };
}
```

`finished` 保护可以防止 `onDone` 运行两次。倒计时结束前后调用取消函数都很安全。
