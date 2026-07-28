# 获取种族条件

Source: https://courses.joshwcomeau.com/joy-of-react/bonus-job-hunting-kit/05.10-race-condition

在这个挑战中,你会试图解决 我遇到的一个现实世界的虫子。

我在这段简短的影片中描述了问题:

> 视频跳过 。

## 困难

这个是 **very hard** 问题。 除非你有宽度 React 经验,你可能无法解决它。

## 规则

- 随便你挑什么
- 不允许您安装任何额外的第三方依赖性.

## 游戏场

```html
import React from 'react';

const ENDPOINT =
  'https://jor-test-api.vercel.app/api/get-price-for-quantity';

function App() {
  const [quantity, setQuantity] = React.useState(1);
  const [price, setPrice] = React.useState(null);
  const id = React.useId();

  React.useEffect(() => {
    async function runEffect() {
      const response = await fetch(
        `${ENDPOINT}?quantity=${quantity}`
      );
      
      const data = await response.json();
      
      setPrice(data.price);
    }

    runEffect();
  }, [quantity]);

  return (
    <div className="wrapper">
      <img
        src="https://courses.joshwcomeau.com/images/joy-of-react-mascot.png"
        alt=""
        className="mascot"
      />
      <form>
        <div className="row">
          <label htmlFor={id}>Quantity:</label>
          <input
            id={id}
            type="number"
            min={1}
            max={50}
            value={quantity}
            onChange={(event) => {
              setQuantity(event.target.value);
            }}
          />
        </div>

        <button>
          Buy {quantity} unit(s) for ${price}
        </button>
      </form>
    </div>
  );
}

export default App;
```

> 提示
>
> 我们首先要明白的是 *why* 这正在发生。
>
> 有了这个设置,我们需要从API中获取价格,传递数量作为参数. 这样做是因为后端是价格的"真相来源".
>
> 麻烦在于在网络请求时有些内在的随机性. 同样的要求可能需要500米或800米或1200米. 这样,我们就可以在最后要求 *complete* 其实是个无聊的要求
>
> 这导致了这样的情况:
>
> ![Chart showing two requests, crudely drawn in Figma](../../images/11_bonus_job_hunting_kit_18_01_chart_showing_two_requests_crudely_drawn_in_figma.svg)
>
> 在这种情况下,最后结果是: `quantity` 设置为 `2`不过 `price` 只有100美元,而不是200美元。
>
> 为了解决这个问题,你需要想出如何忽略来自乏味要求的响应.

> 提示
>
> 那边 *is* 一种取消获取请求的方法,使用 [AbortController API](https://developer.mozilla.org/en-US/docs/Web/API/AbortController)个人来说,虽然,我发现这个API 有点笨拙, 没有太多的乐趣工作。
>
> 相反,我解决了这个问题,主要是在请求开始之时为每个获取请求生成新的ID. 我把这个价值存到一个裁判那里
>
> 然后,当请求完成后,我可以检查和看:这个请求是最近产生的吗? 否则,我可以无视反应,不能改变任何状态。

> 提示
>
> 剩下的一个奇怪之处是,当用户改变数量时,它继续显示过时的旧价格,直到该要求完成为止。
>
> 我创造了一个状态变量,叫做 `status`这样我就能追踪请求是否在进行中。 当请求开始时,我把它设定为"加载". 当它解决,我把它设置为"idle"。
>
> 虽然状态是"装填",但我显示装填状态. 在真正的应用中,我会包括一个旋转器, 但是现在,我们可以添加一些文本 像"计算"。

## 我的尝试

> 视频跳过 。

> 调皮鼓励!
>
> 在影片的开头, 我展示了我用无花果画的草图,
>
> ![Chart showing two requests, crudely drawn in Figma](../../images/11_bonus_job_hunting_kit_18_02_chart_showing_two_requests_crudely_drawn_in_figma.svg)
>
> 在一个真实的采访背景中,我可能已经用笔和纸来勾画出这一点,这样我就可以澄清我自己的想法,同时也可以向采访者展示我是如何思考的. 我之前真的做了这个,拿着我的笔记本, 这样我的Zoom采访者就可以看到我做的草图。
>
> 也可以使用数字绘图工具,例如 [jspaint](https://jspaint.app/).

> 为什么是裁判?
>
> 在以上视频中,我使用一个参考: `fetchIndex`,而不是状态变量。 这是相当奇怪的,对不对?
>
> 我在这部特别奖赏的影片里发现了:
>
> > 视频跳过 。
>
> 我在这段视频里提到 `useEffectEvent`。您可以更多地了解即将到来的 React API 密码 [in the official docs](https://react.dev/learn/separating-events-from-effects#declaring-an-effect-event).

> 尝试代码
>

>
> ```jsx
> import React from 'react';
>
> const ENDPOINT =
>   'https://jor-test-api.vercel.app/api/get-price-for-quantity';
>
> function App() {
>   const [quantity, setQuantity] = React.useState(1);
>   const [price, setPrice] = React.useState(null);
>   // calculating || idle
>   const [status, setStatus] =
>     React.useState('calculating');
>
>   const fetchIndex = React.useRef(0);
>
>   const id = React.useId();
>
>   React.useEffect(() => {
>     async function runEffect() {
>       setStatus('calculating');
>
>       const startingFetchIndex = fetchIndex.current + 1;
>       fetchIndex.current = startingFetchIndex;
>
>       const response = await fetch(
>         `${ENDPOINT}?quantity=${quantity}`
>       );
>       const data = await response.json();
>
>       if (startingFetchIndex === fetchIndex.current) {
>         setPrice(data.price);
>         setStatus('idle');
>       }
>     }
>
>     runEffect();
>   }, [quantity]);
>
>   return (
>     <div className="wrapper">
>       <img
>         src="https://courses.joshwcomeau.com/images/joy-of-react-mascot.png"
>         alt=""
>         className="mascot"
>       />
>       <form>
>         <div className="row">
>           <label htmlFor={id}>Quantity:</label>
>           <input
>             id={id}
>             type="number"
>             min={1}
>             max={50}
>             value={quantity}
>             onChange={(event) => {
>               setQuantity(event.target.value);
>             }}
>           />
>         </div>
>
>         <button>
>           {status === 'idle'
>             ? `Buy ${quantity} unit(s) for $${price}`
>             : 'Calculating…'}
>         </button>
>       </form>
>     </div>
>   );
> }
>
> export default App;
> ```
