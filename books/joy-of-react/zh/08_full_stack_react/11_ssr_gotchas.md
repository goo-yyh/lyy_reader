# SSR 抓到他们了

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/03.05-ssr-gotchas

好吧,让我们来谈谈最大的一个 拥有服务器侧渲染。

之前,我们看到我们如何 [persist state in localStorage](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.02-initial-effect-exercises)。例如:

```js
'use client';

function Counter() {
  const [count, setCount] = React.useState(() => {
    return Number(
      window.localStorage.getItem('saved-count') ||
      0
    );
  });

  React.useEffect(() => {
    window.localStorage.setItem('saved-count', count);
  }, [count]);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```

这在客户端的应用软件(如Parcel)中是可行的,但当我们在下一个客户端组件中 或其他任何组件中做这种事情时,它就会爆炸。 SSR 框架。

**Do you see the problem?** 如果不是,就花一两个时间去思考。 如果我们试图在服务器上运行这个代码, 为什么会中断呢?

> 一个暗示?
>
> 如果你不知道是什么问题, 我会给你一个提示, 通过告诉你什么是错误信息。
>
> 这是:
>

>
> 引用错误: 未定义窗口

为了初始化 `count` 在第一个渲染时,我们运行以下代码:

```js
window.localStorage.getItem('saved-count');
```

**Here's the problem:** 没有 `window` 对象在服务器上。

想想这有点奇怪, 但是当我们服务器 - 侧 - 交给一个 React 部分,首先在“无头”环境中进行。 内 Node.js,没有浏览器窗口. 没有 DOM.

即便这样 Node. Js确实有一个假的 `window` 对象, `window.localStorage` 用于读/写数据 *on the user's device.* 我们 Node.js 服务器不可能知道在用户的手机或计算机上本地保存了哪些值!

结果, Node.js将无法完成服务器侧渲染, 它会是一个空白 HTML 文档。 我们失去了所有的好处 SSR!

这是两支很常见的脚枪之一? 使用服务器侧渲染 :

1. 尝试访问服务器上的“ 浏览器 ” 。
2. 水解错配.

我们来练习一下 我用这个有问题的代码创建了下一个项目:

- 从 Github
- 有关工作 CodeSandbox

当您尝试运行一个开发服务器时, 您应该看到终端错误 :

![Screenshot of a terminal showing a Reference Error: window is not defined](../../images/08_full_stack_react_11_01_screenshot_of_a_terminal_showing_a_reference_error_window_is_not_defined.png)

**Spend a few moments seeing if you can fix this problem.** 你可能会遇到更多的混淆错误。 没关系! 我会在下面的视频中解释一切, 但我的解释会更清楚,更令人难忘 如果你先用5 -10分钟来做实验。

在你花了几分钟时间进行实验之后,看看这段视频,在这里我们将深入探讨这个问题:

视频摘要

我们看到 `window is not defined` 控制台出错 。 然而在浏览器中,一切似乎都很好. 我们可以和按钮互动 和保存 `count` 变量甚至持续到整个页面刷新。

如果我们禁用 JS然而,我们看到了问题: HTML 文件为空 ! 服务器上的错误意味着 SSR 失败了,所以我们失去了服务器侧渲染的所有好处.

我们如何解决这个问题? 认为解决方案应该像这样是直观的:

```jsx
function Counter() {
  const [count, setCount] = React.useState(() => {
    if (typeof window === 'undefined') {
      return 0;
    }

    return Number(
      window.localStorage.getItem('saved-count') || 0
    );
  });

  // ✂️ The rest unchanged
}
```

在服务器上, `window` 未定义,而在客户端上, `window` 是一个 JavaScript 对象。 如果服务器掉下去了 `window.localStorage.getItem` 我们通过跳过服务器上的那块工作 就能解决问题 这似乎是合乎逻辑的

不幸的是,这导致了一个新的错误,这次在浏览器中:

错误: 文本内容与服务器未匹配 HTML.

警告: 文本内容不匹配 。 服务器:"0"客户端:"4"

(也有第二个错误,但它是同一事物的更通用的版本. 我们可以忽略它。 )

这被称为 *hydration mismatch*,它是服务器侧渲染最常见的绊脚石之一.

**Here's the problem:** 当此代码运行在服务器上时, 我们生成以下标记 :

```html
<button>
  Count: 0
</button>
```

在客户端上,我们生成水合时的草图, 草图看起来是这样的:

```html
<button>
  Count: 4
</button>
```

(这是) `4` 因为这是存储在我的本地Storage。 它可能是任何数字,取决于所保存的值。 )

水合时, React 创建一个草图 DOM 结构,然后尝试“适应”它到真正的 DOM:

静态

交互式

水化与典型的复调不同. 在一次重组中, React 进行调和,试图找到草图前后的任何差异。 但是,在水分上, React 假设草图 *perfectly matches* 服务器生成 DOM它不是在寻找和修复任何差异

现在,有点神奇,它可以 *sometimes* 弯曲 DOM 变成水合素描的形状 这里有一个新的可视化显示:

静态

交互式

然而,这还远非万无一失。 时不时 React 弄错了,而且 *totally breaks the layout*.

这发生在我几年前的博客上:

![Screenshot of my blog, with the elements all jumbled up like a Picasso painting](../../images/08_full_stack_react_11_02_screenshot_of_my_blog_with_the_elements_all_jumbled_up_like_a_picasso_painting.png)

默认情况下,水合不匹配确实很难解决和修复故障. 为了防止这严重头痛 React 当出现水合不匹配时,会明确投出错误。

**Here's the golden rule:** 第一个要素是: *exact same markup* 在服务器和客户端上。 那个 SSR已经 HTML 应该是水合素描

好吧,让我们来考虑 如何修复我们 `Counter` 实例。

我们不能进入 `localStorage` 在服务器上,所以我们不可能知道 保存的值是什么。 因此,第一个要素需要假定: `count` 应该 `0`:

```js
// Always initialize `count` to 0:
const [count, setCount] = React.useState(0);
```

当我们这样做的时候,我们解决了原始的引用错误以及水合不匹配,但我们已经打破了核心功能:我们没有从本地Storage恢复!

让我们再加一个效果 照顾这个:

```jsx
React.useEffect(() => {
  const savedValue =
    window.localStorage.getItem('saved-count');

  if (savedValue === null) {
    return;
  }

  setCount(Number(savedValue));
}, []);
```

这种效果没有依赖性,因此只在第一次渲染后运行.

若为 `saved-count` ,我们会将其转换成数字(全部) `localStorage` 值是字符串,例如 `"4"`),并设置为州.

这样做是因为 **effects only run on the client.** 期间 SSR,里面没有代码 `useEffect` 运行。

UX方面仍有一些工作要做,但对于水合不匹配,这是基本策略:

- 确保服务器生成 HTML 与水合素描相同
- 在第一次渲染后,立即执行客户端需要的任何工作以更新UI(如从localStorage读取).

> 视频跳过 。

以下是新的“高速可视化”显示出现不匹配时会发生什么:

静态

交互式

(本可视化显示最佳情形,即: React 能够弯曲 DOM 但情况并非总是如此。

> 我们还没完呢!
>
> 在这个视频中,我们解决了最直接的问题 **but our solution isn't yet ready for prime-time!**
>
> 确保继续这一教训,我们在此探索一种“双通道”办法,这个办法更有力,更便于生产。
