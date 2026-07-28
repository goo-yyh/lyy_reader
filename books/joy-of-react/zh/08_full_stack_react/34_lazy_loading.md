# 懒惰加载

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/10-lazy-loading

你听说过LaTeX吗?

这是一个格式化系统,通常用于显示数学符号,用TeX编程语言书写. 如果你有任何数学上的朋友, 你可以给他们留下深刻的印象 通过知道它被宣布为"lah tek"。

为了做这个标记, 我们需要使用一个 NPM 软件包。 举个例子 `react-latex-next` 库 :

那个 `react-latex-next` 软件包本质上是 React LaTeX的包装 尽管它的名字,它与 Next.js (虽然它确实很好 在下一个。)

我为可汗学院工作时 了解到LaTeX的一切 他们最受欢迎的开源项目之一是 *KaTeX*页:1 JavaScript- 基于 LaTeX 解析器/ 解析器 。 它被大多数LaTeX内部使用 NPM 软件包,包括 `react-latex-next`.

我发现的一件事是 *a lot* 不同的数学符号, 和KaTeX可以处理 大约全部。 包括这种令人憎恶的行为:

![](../../images/08_full_stack_react_34_01_complex_latex.png)

因此, `react-latex-next` 软件包是实质性的:将添加 [72 gzipped kilobytes](https://bundlephobia.com/package/react-katex@3.0.1) 给您的 JS 捆绑,超过 React + React DOM!

现在,如果你只注意在服务器组件内部使用这个软件包,你不必担心,因为这个代码永远不会被运至客户端. 狦 *need* 能够重新对客户端下手? 例如,如果用户可以编辑方程式呢?

这样的话,我们想借钱 *lazy loading*.

## 了解懒装

懒惰装货的主意是 *defer* 装入 JavaScript 与特定组件相关的代码,直到需要。

这不是一个新想法。 事实上,这是核心部分 React API 几年,通过 [React.lazy()](https://react.dev/reference/react/lazy) 方法。 你几乎可以用这个 React 设置, 包括 Parcel 等仅限客户端的框架!

Next.js 有他们自己的包装 `React.lazy()`我们稍后再谈 不过,现在,我想如果先从... `React.lazy`.

是这样的:

```js
// Instead of this:
import Latex from 'react-latex-next';

// ...do this:
const Latex = React.lazy(() => import('react-latex-next'));
```

不管怎样 `Latex` 将是一个 React 组件。 我们使用时的区别 `React.lazy` 这将是 *lazy loaded.*

这能用动态 `import()` 语法. 像标准 `import` 我们全程使用的语句 动态输入由 Webpack 等捆绑者解决 当我们编译我们的代码时 具体来说,动态进口向捆绑商发出信号,即它应该从一个新的捆绑中分离出来; `react-latex-next` 模块,以及任何子依赖,将不会包含在当前捆绑中。

**When I first saw this sort of thing, I had a lot of questions.** 感觉很神奇 在这个课上,我要分享我学到的,希望能回答很多你可能有的问题!

先看一个情景:

```jsx
'use client';
import React from 'react';

const Latex = React.lazy(() => import('react-latex-next'));

function MathQuestion() {
  const [showMath, setShowMath] = React.useState(false);

  return (
    <>
      <button onClick={() => setShowMath(true)}>
        Reveal equation
      </button>

      {showMath && <Latex>{'$2^4 - 4$'}</Latex>}
    </>
  );
}

export default MathQuestion;
```

在这种情况下, `showMath` 状态变量用于有条件地制作数学符号。 默认 `showMath` 这是 `false`,所以我们不 使我们的 `<Latex>` 键。 用户必须点击按钮来切换它.

**The whole idea with lazy loading is that we defer loading the code until it's needed.** 因为我们不是在渲染 `<Latex>` 一开始我们不需要下载 `react-latex-next` 模块代码。

因此,当用户访问我们的应用程序时,这个捆绑不会立即被下载. 我们刚刮掉了72千b JavaScript 从初始的页面加载体验! 因此,该应用会被水分化,互动性会更快.

当然,生活中没有什么是自由的。 我们还需要下载这72 000字节 如果我们想做一些数学标记!

当用户点击按钮时, `showMath` 翻转到 `true`,以及 React 将说“哦,开枪啊,我没有这个部件!” 它向我们的服务器发出一个请求, 取回72kb JS 捆绑。 一旦下载并解析 React 有它需要的代码 完成重交。

网路连线很慢,

下载需要几秒钟 JS 捆绑。 在这段时间里,没有给用户任何迹象表明正在发生什么。

幸运的是,我们能用 *Suspense*。这里看起来是:

```jsx
'use client';
import React from 'react'

import Spinner from '@/components/Spinner';

const Latex = React.lazy(() => import('react-latex-next'));

function MathQuestion() {
  const [showMath, setShowMath] = React.useState(false);

  return (
    <>
      <button onClick={() => setShowMath(true)}>
        Reveal equation
      </button>

      <React.Suspense fallback={<Spinner />}>
        {showMath && <Latex>{'$2^4 - 4$'}</Latex>}
      </React.Suspense>
    </>
  );
}
```

这将在下载和获取数学传输代码时使一个旋转器:

好一点了!

这样做是因为 `React.lazy()` 是一个与基本组件相匹配的缓冲包。 何时 `Latex` 首次交付, React 发现我们其实不是 *have* 组成部分 *real* `Latex` 组件,定义于 `react-latex-next`),它也这样做 [“throw a promise” thing](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/09.03-understanding-suspense#a-new-kind-of-boundary)中,暂停此部分 React 树。

收到数据后 一切就绪 React 使用真实的 `Latex` 组件,以及该应用程序的这个部分。

**Fundamentally, this is the same sort of client-side Suspense operation we saw with the** [**Facebook Ads Manager example**](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/09.03-understanding-suspense)**.** 除了我们不等待 一堆JSON的数据, 我们正在等待我们 JavaScript 捆绑!

> 动态导入获取
>
> 那个 `React.lazy` 语法使用动态 `import()` 语法. 令人惊讶的是,这种语法在如何使用上非常有限.
>
> 例如,我们不能使用变量来进行导入路径. **This won't work:**
>
> ```js
> const packageName = 'react-latex-next';
> const LaTeX = React.lazy(() => import(packageName));
> ```
>
> 我记得我发现这非常奇怪和武断。 这是有效的 JavaScript是吗? 有什么问题吗?
>
> 记住的是 **imports don't actually run in the browser.** 从某种意义上说,这里发生了烟雾事件,比如 [import aliases](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/06.02-import-aliases)。这个代码在构建过程中被捆绑者拾取并转换。
>
> `import()` *looks* 像一个功能,但它不是。 你可以把它想得更像一个象征物, 一些可以找到和替换的东西。 Webpack将分析我们的代码,寻找 `import("./some/path/here")`,它会提取路径 从这个代码。 从来没有 *runs* 我们的代码,所以它不知道 如何解决变量。
>
> 根据同样的逻辑,我们不能使用模板字符串(`import(`/ 组件/ ${ someName}`)`),或弦调和. 它需要是一个平坦,无聊,静态分析的弦.
>
> 这有点不妙,因为有时能动态地生产进口是件好事。 但是像Webpack这样的捆绑者无法正确评价它,所以我们需要使用简单的字符串.

## 懒惰的加载和服务器侧面渲染

在上述情况下,我们 `<Latex>` 组件已有条件交付,初始值为 `false`但是如果我们的部件在那里 *from the very first render?*

例如,如果我们做这样的事呢?

```jsx
'use client';
import React from 'react'

const Latex = React.lazy(() => import('react-latex-next'));

function LatexEditor() {
  const [expression, setExpression] = React.useState("$2^4 - 4$");

  return (
    <>
      <label htmlFor="expression-input">Enter LaTeX</label>
      <input
        id="expression-input"
        type="text"
        value={expression}
        onChange={(event) => setExpression(event.target.value)}
      />

      <h2>Output:</h2>
      <Latex>{expression}</Latex>
    </>
  );
}

export default LatexEditor;
```

在这种情况下,我们建造了LaTeX编辑器. 一个 `expression` 状态变量正在控制文本输入,值正在传递到我们 `Latex` 进行数学标记的组件。

**The key difference is that the `<Latex>` element is always there.** 它不是有条件的制造的 在未来某个时候被切换

这引起了几个问题:

1. 这样做有什么好处吗? 无论哪种方式, 代码不需要立即下载吗?
2. 在一个 SSR 上下文,第一个渲染发生在服务器上。 懒惰的加载是如何相互作用的 SSR?

我们先解决第二个问题: **Lazy loading has no effect on the server.** 我们的服务器生成的 HTML 将包含数学标记,无论我们是进行典型的导入,还是动态懒载导入。

我们退后考虑一下 *point* 懒惰的装填。 当一个用户第一次访问我们的应用程序时, 他们需要下载一艘船载 JavaScript 在应用交互之前,我们希望通过减少需要下载的千字节数量来提高性能.

当我们生成初始 HTML 编辑 *server*然而,我们没有这种担心。 服务器已经 *has* 全部都给我 JavaScript 代码,准备出发。 它不需要下载任何东西。 因此,我们不妨使用该代码 生成最好的初始 HTML 也许吧

**But what's the point? Why would we lazy load something which is used immediately?**

花点时间想想这个 看看能不能找出我们为什么还想要这么做

这个图将解释好处:

默认( 不懒惰的加载)

默认

懒惰装入

0

10

20

30

40

服务器

客户端

渲染应用程序

水合剂

下载 JS

无论我们是否使用懒惰的加载,我们仍然需要下载同样数量的 JS,我们仍然需要花同样多的时间 水分我们的组件。

但通过懒惰的装填 `<Latex>` 构成部分, **we break that work into two chunks.** 数学符号被非优先化. 应用程序中所有非磁性部分——头、脚、任何其他部件和装置——将更快地作出反应。

我们不能 *avoid* 下载这72kb的数学标记, 但我们可以推回它,以免它阻碍其他一切发生。

> 哪里来的? `<React.Suspense>`?
>
> 在最初的情景中,我们使用了 `<React.Suspense>` 包括装入状态 :
>
> ```jsx
> <React.Suspense fallback={<Spinner />}>
>   {showMath && <Latex>{'$2^4 - 4$'}</Latex>}
> </React.Suspense>
> ```
>
> 我们需要这样做,因为 `<Latex>` 元素不是默认的。 因此,它没有包括在服务器生成的 HTML需要一些时间 React 找出新的UI会是什么。
>
> 当我们懒惰的部件 *is* 包含在第一个渲染, 我们可以跳过悬浮包装。 我们不需要显示装载指标,因为我们已经知道UI的长相.

## 懒散的加载和流线 SSR

我记得我对懒惰的装货和 [“Streaming SSR” stuff](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/09.02-graphing-it-out) 我们最近谈过 他们是否都以不同的方式做同样的事情? 一个比另一个好? 我们怎么知道该用哪个?

虽然它们都有一个类似的议程——通过将最初的负载经验分成块来改进它,但它们解决了不同的问题. 一般不能互换使用. **They're separate tools that are used in different situations.**

流线 SSR 用于 **our HTML rendering is blocked by some asynchronous work.** 例如,在 *Sole&Ankle*直到我们从数据库中检索到鞋类清单。 服务器被封锁了,我们通过允许它发送 HTML 成块

相比之下,懒惰的加载丝毫不影响服务器侧面渲染. 懒惰的加载是明确的 关于我们的客户端 JavaScript 分为不同的捆绑。

我是这样想的:

- 我们用流线 SSR 当服务器花费太长的时间生成时 HTML.
- 我们用懒惰的加载 当客户端太长时间下载 JavaScript.

懒惰的装填有点像 攻击性较低的版本 React 服务器组件. 懒惰的装货,我们发送 JS 稍后,但与服务器组件,我们不发送 JS 一点也不

“Suspense”是一个低级工具,用于所有这些情况,以定义我们应用的逻辑块的界限。 不同的高级工具利用这些边界来控制时局.

**I know that this stuff can feel really overwhelming.** 如果我是诚实的,我还是觉得很难把事情说清楚! 但好消息是,一旦你开始练习这些东西, 它就会变得清晰得多。 你将有机会在这个项目中 实践这两个想法,很快!

## 总结

在这个教训中,我们看到 React 接近懒惰的装载。 不过,值得注意的是,“轻度装载”是一个范围更广的术语。

例如,我们可以设置本地 HTML `<img>` 标记到懒惰负载 :

```html
<img
  src="/animals/panda.jpg"
  alt="an adorable panda chewing on bamboo"
  loading="lazy"
/>
```

这通常用于“折叠下方”的图像上,当页面滚动到顶端时,在视图门外。 浏览器会推迟加载图像,直到即将滚动到视图.

这也是我们一直在谈论的同样基本的想法:在用户需要之前不要加载东西!

这个精致的心理模型被一个事实所蒙蔽,即我们可以立即“轻而易举地负载”东西,就像我们在Latex编辑方案中看到的。 但归根结底,我们想加载Latex型号 *after* 其他的,因为其他的东西 需要更急切的装填。

`React.lazy()` 是一个有用的工具 保存在我们的后口袋, 特别是当与更大的 NPM 软件包。 这不是我们每天使用的东西, 因为Next已经被大量优化出盒子。 但是,如果你注意到你的爱 JavaScript 捆绑开始气球,懒散的装填是一个阀门 我们可以扭动释放一些压力。

你可以多学点 `React.lazy()` 输入 [official docs](https://react.dev/reference/react/lazy)。您也可以查看我们讨论过的 Latex 的完整版本 [on Github](https://github.com/joy-of-react/lazy-loading-examples).
