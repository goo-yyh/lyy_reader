# 客户端组件

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/03.03-client-components

让我们假设我们想在我们“Hot Counter”的例子中增加一个新的特征:掩盖和揭示它的能力。

在我告诉你怎么做之前 **I'd encourage you to spend 5-10 minutes hacking on it.** 你可以用这个 [same “hit-counter” project](https://github.com/joy-of-react/hit-counter) 上次练习时我们用过

这个项目已经拥有所有 CSS 你需要帮助。 你的目标是结束以下标记:

```html
<!-- Censored -->
<button class="censored">
  123
</button>

<!-- Not censored -->
<button>
  123
</button>
```

目前的点击次数应用下列方式包起来: `<button>`,则 `"censored"` 当单击按钮时, 分类应该被切换或切换, 使用 React 状态变量像 `isCensored`.

**This is a surprisingly tricky challenge.** 亦不求解脱. 但我确实认为 *tremendous value* 在修补这个, 得到一个感觉的问题。

一旦你做了一些实验, 看这个视频 探索一些不同的解决方案:

视频摘要

> 这是另一段难上加难的视频, 我会尽我所能 包括主要亮点, 作为提醒 这段视频覆盖。

我们从一个稍作修改的设置开始: 我已经把文件系统的东西 提取到一个新的 `HitCounter` 组件。 也返回一个 `<button>` 与 `.censored` 应用类 :

```jsx
function HitCounter() {
  let { hits } = JSON.parse(
    readFile(DATABASE_PATH)
  );

  hits += 1;

  writeFile(
    DATABASE_PATH,
    JSON.stringify({ hits })
  );

  return (
    <button className="censored">{hits}</button>
  );
}
```

> 不完全的片断
>
> 本摘要中的所有代码片段都将侧重于核心组件代码. 我把进口、出口和常量等东西都搬走了 如果你想在本地运行这个代码, 你需要将这些片段与找到的完整代码合并 [on Github](https://github.com/joy-of-react/hit-counter/compare/toggleable).

(**Note:** 为了保持代码片段的简洁,我省略了除组件定义以外的一切. 这个代码要起作用,你还必须导入 `readFile`/`writeFile` 方法,定义 `DATABASE_PATH` ,并导出 `HitCounter` 组件。 请记住这一点,在本摘要中的其余片段!).

为了使这个可以切换,我们需要增加一些 React 状态。 此状态变量将用来有条件地应用 `.censored` 课。 一个 `onClick` 处理器将翻转状态变量 :

```jsx
function HitCounter() {
  const [isCensored, setIsCensored] = React.useState(false);

  let { hits } = JSON.parse(
    readFile(DATABASE_PATH)
  );

  hits += 1;

  writeFile(
    DATABASE_PATH,
    JSON.stringify({ hits })
  );

  return (
    <button
      className={
        isCensored ? 'censored' : undefined
      }
      onClick={() => {
        setIsCensored(!isCensored);
      }}
    >
      {hits}
    </button>
  );
}
```

当我们这样做,我们得到一个错误:

`useState` 只在客户端组件中工作。 在文件顶部添加"使用客户端"指令以使用.

听错误消息,我加了 `"use client";` 到文件的顶部... ... 但之后我得到一个更奇怪的错误:

**Failed to Compile.** 找不到模块: 无法解析“ fs ”

那个 `"use client"` 指令使这个代码运行在用户的设备上. 问题是,我们 `readFile` 和 `writeFile` 方法使用 `fs` Node.js模块,而这个模块在前端不起作用.

为了解决这个问题,我们需要两个组成部分:

- 管理状态的客户端组件 。
- 与文件系统交互的服务器组件 。

我最初尝试把状态提升到页面组件,并通过道具传递:

```jsx
"use client";

function Home() {
  const [isCensored, setIsCensored] = React.useState(false);

  return (
    <main>
      <h1>Welcome!</h1>
      <p>
        You are visitor number
        <HitCounter
          isCensored={isCensored}
          setIsCensored={setIsCensored}
        />
        .
      </p>
    </main>
  );
}
```

不幸的是,这不能解决我们的问题。 我们仍然有同样的错误。

**Here's the deal:** 客户端组件无法渲染服务器组件 。

在这个新版本的代码中, `Home` 是客户端组件,这意味着当其状态发生变化时,它会重新提交。 当 `Home` 重新投降,它会强迫 `HitCounter` 也重新投降! 重新投降!

服务器组件的整个要点是: *can't* 复授记曰. 代码从不向客户发送。 它们产生一个不可改变的块 DOM.

那个 React 核心团队花了数年时间在Server组件上工作,他们与这种情况相抗衡. 他们 *could* 已经设置它 这样的事情是可能的。 假设流是这样的:

1. 客户端组件重新交付
2. 向服务器发射网络请求,所有道具的新值(
  
  被检视为真实 。
  
  )
3. 服务器重新计算新内容 DOM 标值( E)
  
  <button className="censored">
  
  ),并发送给客户端
4. 在客户身上 React 调和更改,并将分类添加到按钮中

这种方法的麻烦在于网络请求缓慢. 需要几秒钟才能完成 也就是 *way* 太长了 我们需要找到一个装载状态。

所以,我们... React 团队决定不这样做。 相反,他们制定了一条规则:

**When a Server Component is rendered by a Client Component, it becomes a Client Component.**

虽然我们 `HitCounter` 组件没有 `"use client"` 指令,它最终被包括在我们的 JS 捆绑, 这样可以处理在客户端上 。 这导致了同样的 `fs` 模块问题。

解决这个问题有两种方法。

**1. Pushing state to leaf nodes.**

一种选择是“滑动”结构,使顶层的页面组件是一个服务器组件,以及我们 `HitCounter` 组件变为客户组件:

```jsx
// Home.js
function Home() {
  let { hits } = JSON.parse(
    readFile(DATABASE_PATH)
  );

  hits += 1;

  writeFile(
    DATABASE_PATH,
    JSON.stringify({ hits })
  );

  return (
    <main>
      <h1>Welcome!</h1>
      <p>
        You are visitor number{' '}
        <HitCounter hits={hits} />.
      </p>
    </main>
  );
}
```

```jsx
// HitCounter.js
'use client';

function HitCounter({ hits }) {
  const [isCensored, setIsCensored] =
    React.useState(false);

  return (
    <button
      className={
        isCensored ? 'censored' : undefined
      }
      onClick={() => {
        setIsCensored(!isCensored);
      }}
    >
      {hits}
    </button>
  );
}
```

在这个策略中,我们做所有与服务器有关的工作 都很高 React 树,并尽可能地把州推下去。

这个 *works*但老实说 我不喜欢这样 我真的想移动数据库的东西 *into* HitCounter 组件, 将组件与其数据要求拼凑在一起 ! 这种模式吸引了我 React 服务器组件在首位!

幸运的是,我们还有另一种策略可以使用,但是它有点像脑筋.

**2: Leveraging slots**

首先,我们将创建一个新的客户端组件,叫做 `Censored`:

```jsx
'use client';

function Censored({ children }) {
  const [isCensored, setIsCensored] =
    React.useState(false);

  return (
    <button
      className={
        isCensored ? 'censored' : undefined
      }
      onClick={() => {
        setIsCensored(!isCensored);
      }}
    >
      {children}
    </button>
  );
}
```

这将是 *only* 整个项目都有客户部分

`HitCounter` 将成为管理文件系统内容的服务器组件:

```jsx
function HitCounter() {
  let { hits } = JSON.parse(
    readFile(DATABASE_PATH)
  );

  hits += 1;

  writeFile(
    DATABASE_PATH,
    JSON.stringify({ hits })
  );

  return hits;
}
```

还有我们的 `Home` 组成部分将以非常具体的方式加以合并:

```jsx
function Home() {
  return (
    <main>
      <h1>Welcome!</h1>
      <p>
        You are visitor number{' '}
        <Censored>
          <HitCounter />
        </Censored>
        .
      </p>
    </main>
  );
}
```

这似乎无法解决问题: `<HitCounter>` 是一个孩子, `<Censored>`那它不会被迫成为客户部分吗?

**There's a super-important subtlety here:** 这不是 *parent/child* 关系最重要,这是 *owner/ownee* 关系。

我们的高层 `Home` 组件是一个服务器组件,它“拥有”两个组件 `Censored` 和 `HitCounter` 组件。 这关系很重要!

当服务器生成此组件时, 它会产生每个服务器组件的不可改变输出 。 `HitCounter` 生成数字(例如42),该数字不可改变: `<HitCounter>` 无论客户端发生什么变化 都会产生42个

这个值,42,然后通过 `children` 改为: `Censored`. `Censored` 是一个客户端组件, 所以每当状态改变,它就会重新调用。 不过 `children` 道具永远不变:总是42.

内 React,“所有者”是使某一要素成为组成部分的组件。 由它决定通过什么道具. 而当所有者组件重新发售时,这些道具可能已经改变,因此"所有者"组件也需要重新发售.

这东西需要一段时间才能完全"点击",所以请不要担心你的头在旋转!

> 视频跳过 。

这一经验教训基于 [“Parents vs. Owners” distinction](https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/04-lifting-content-up) 我们从最后一个模块得知了 我建议你看看这个教训 如果你觉得有点失落 ❤️

你可以看我最后的解决方案 Github:

- 可切换点击计数器

> 小更正
>
> 上面的录像里 我忘了去掉 `isCensored`/`setIsCensored` 道具从 `HitCounter` 组件。 这些道具没有用,因为我们正在处理这些东西 `Censored` 组件。
>
> 这是正确的最终代码:
>
> ```jsx
> function HitCounter() {
>   let { hits } = JSON.parse(
>     readFile(DATABASE_PATH)
>   );
>
>   hits += 1;
>
>   writeFile(
>     DATABASE_PATH,
>     JSON.stringify({ hits })
>   );
>
>   return hits;
> }
> ```
>
> 本更正适用于: [Github solution](https://github.com/joy-of-react/hit-counter/compare/toggleable).
