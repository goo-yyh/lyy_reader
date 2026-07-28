# 间隔和超时

Source: https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/13-intervals-and-timeouts

有时候,我们想运行 一块代码在一个具体的时间表。 例如,也许我们希望每10秒"打开"我们的服务器,以检查新的数据.

我们可以用这个 `window.setInterval`:

```js
window.setInterval(
  () => {
    pingServer();
  },
  10 * 1000
);
```

第一个参数是一个包含我们要运行的代码的函数. 那个 JavaScript 引擎会根据间隔时间反复调用此函数。

第二个论点是间隔时间,以毫秒计。 在这种情况下,我们已经规定 `10 * 1000`,它解为10,000毫秒,或10秒。

把这些两个放在一起, `pingServer` 函数将每10秒调用一次。

> 显示您的作品
>
> 你可能想知道为什么我选择把间隔时间设定为 `10 * 1000`。为什么不跳过 数学并让它 `10000`?
>
> 在间隔时间方面,我宁愿“展示我的工作”。 这使得"解析"实际时间量更容易.
>
> 如果你觉得这很傻 想想这两个数字
>
> ```js
> const finalResult = 180000;
> const showingMyWork = 3 * 60 * 1000;
> ```
>
> 这个号码, `180000`,相当于以毫秒计的3分钟。 但我肯定不知道这一点。 写成 `3 * 60 * 1000`更明显了

## 取消间隔

默认情况下,一个间隔会永远运行,直到用户关闭标签或刷新页面.

我们可以使用 `clearInterval` 方法 :

```js
const intervalId = window.setInterval(() => {
  pingServer();
}, 10 * 1000);

// When I'm ready to stop the interval, I'd run:
window.clearInterval(intervalId)
```

每当我们创建间隔 `setInterval`,则 JavaScript 引擎自动指定一个独特的ID,并提供给我们.

我们可以打电话给 `clearInterval` 使用此标识的方法,只要我们希望停止间隔。

因为可以同时运行多个间隔,所以需要具体说明. *which* 我们要取消间隔 这就是为什么我们需要身份证。

## 超时

那个 `setInterval` 函数将调用提供的回调 。 但如果我们只需要叫它 *once*?

`setTimeout` 与 `setInterval` 在所有方式中,除非它只将函数称为一次,在提供了延迟之后。

```js
window.setTimeout(
  () => {
    console.log('10 seconds have passed!')
  },
  10 * 1000
);
```

一样 `setInterval`,我们可以取消一个待决超时 `clearTimeout`:

```js
const timeoutId = window.setTimeout(
  () => {
    console.log('10 seconds have passed!')
  },
  10 * 1000
);

window.clearTimeout(timeoutId)
```

若为 `clearTimeout` 名为 *before* 时,超时功能将被取消,调用功能永远不会被调用。 如果我们试着打电话 `clearTimeout` *after* 时间已过,没有效果。
