# Promise 与 `async` / `await`

异步操作会在稍后完成，而等待期间不会阻塞 JavaScript 线程。Promise 表示这个未来结果。

Promise 初始为 **pending**，随后只会 settled 一次：要么以某个值 **fulfilled**，要么以某个原因 **rejected**：

```js
function delay(milliseconds) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, milliseconds);
  });
}

delay(500).then(() => {
  console.log('Finished waiting');
});
```

`then` 处理 fulfilled，`catch` 处理 rejected，`finally` 在两种结果之后都会运行。

## Async 函数始终返回 Promise

添加 `async` 会让函数返回 promise：

```js
async function getAnswer() {
  return 42;
}

const answerPromise = getAnswer();
```

`answerPromise` 会以 `42` fulfilled。在 async 函数中抛出错误，会让返回的 promise rejected：

```js
async function fail() {
  throw new Error('No result');
}
```

调用者必须 `await`、返回或以其他方式处理这个 promise。忽略 rejected promise 可能产生未处理 rejection 错误。

## `await` 只暂停异步流程

在 async 函数中，`await` 等待 promise settled，并产生它的 fulfilled 值：

```js
async function run() {
  console.log('A');
  await delay(500);
  console.log('B');
}
```

函数会暂停，但浏览器仍然可以处理输入、渲染和其他任务。`await` 不会阻塞 JavaScript 线程。

等待非 promise 值仍会异步恢复并得到这个值：

```js
const value = await 42;
console.log(value); // 42
```

模块支持顶层 `await`。在普通脚本中，应在 async 函数内使用。

## 错误处理

被等待的 promise 如果 rejected，就像抛出了错误，因此 `try`/`catch` 可以正常工作：

```js
async function saveSettings(settings) {
  try {
    await writeSettings(settings);
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error
        ? error.message
        : 'Unknown error',
    };
  }
}
```

只有当代码能够恢复、添加上下文或把错误转换成有意结果时才捕获错误。否则，应让它继续传播到能够处理的边界。

## 顺序工作与并发工作

第二个操作依赖第一个时，应按顺序等待：

```js
const user = await getUser();
const permissions = await getPermissions(user.id);
```

相互独立的工作应一起开始，再通过 `Promise.all` 等待：

```js
const userPromise = getUser();
const settingsPromise = getSettings();

const [user, settings] = await Promise.all([
  userPromise,
  settingsPromise,
]);
```

`Promise.all` 保留输入顺序，并在任意输入 rejected 时 rejected。它不会自动取消其他操作。如果即使部分操作失败也需要每个结果，应使用 `Promise.allSettled`。

## 练习

`getProfile` 和 `getNotifications` 相互独立。并发加载它们并返回一个对象。如果任意操作失败，返回 `{ ok: false, error }`。

## 解答

```js
async function loadDashboard() {
  try {
    const [profile, notifications] = await Promise.all([
      getProfile(),
      getNotifications(),
    ]);

    return {
      ok: true,
      profile,
      notifications,
    };
  } catch (error) {
    return {
      ok: false,
      error,
    };
  }
}
```

两个操作都在等待任何一个之前启动。函数返回的 promise 始终以一个可判别结果对象 fulfilled；调用者应检查 `ok`。
