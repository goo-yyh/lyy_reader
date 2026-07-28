# 懒惰装入下一个

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/10.01-lazy-loading-in-next

那个 `React.lazy()` 我们一直在学习关于工作的方法 React 二、背景情况,包括 Next.js说到这里,在下一个应用中,有一种比较常规的方法来解决这个问题。

它有一个熟悉的API:

```js
import dynamic from 'next/dynamic';

const Latex = dynamic(() => import('react-latex-next'));
```

盖下,这个 `dynamic` 函数用途 `React.lazy`它是一个滴入式的替代, 工作的方式完全一样。 我们以前学到的一切都在这里适用。

但是通过切换到 `dynamic`我们得到一些小铃声和哨声。

## 内置装入状态

与 `React.lazy`中,我们通过将懒惰的组件包装到 `<React.Suspense>`:

```jsx
const Latex = React.lazy(() => import('react-latex-next'));

<React.Suspense fallback={<Spinner />}>
  {showMath && <Latex>{'$2^4 - 4$'}</Latex>}
</React.Suspense>
```

与 `dynamic`,我们可以通过第二个配置参数。 配置选项之一是装入组件 :

```jsx
const Latex = dynamic(
  () => import('react-latex-next'),
  { loading: Spinner }
);

<Latex>{'$2^4 - 4$'}</Latex>
```

那个 `dynamic` 函数结束 `<React.Suspense>` 因此,我们可以“进入”这一特定部分的装载状态。 不必自设悬断界.

这不一定 *better*与 `React.lazy`我们有更多的控制,因为我们是 放置悬疑边界的人。 这使得我们能在一个装载状态下“批量”多个懒惰的组件:

```js
const Latex = React.lazy(() => import('react-latex-next'));
const Fireworks = React.lazy(() => import('some-fireworks-package'));

function App() {
  const [showLatex, setShowLatex] = React.useState(false);

  return (
    <>
      <React.Suspense fallback={<Spinner />}>
        <Latex />
        <Fireworks />
      </React.Suspense>
      <button onClick={() => setShowLatex(!showLatex)}>
        Toggle
      </button>
    </>
  );
}
```

在这种情况下,我们 *two* 大量第三方组件: `<Latex>` 和 `<Fireworks>` (这大概会让屏幕上有些闪闪发光的烟火). 与 `React.lazy`,我们可以将这两个组件组合在一个悬浮边界下,显示一个倒转的UI,直到两个都装完. 我们从Facebook广告经理的例子中 看到了同样的想法

老实说,很难想出现实的情景 *want* 百分之九十九的时间,我们所做的权衡 `dynamic` 这是值得的。 但偶尔,你可能会遇到一个情况, 你需要更多的控制比 `dynamic` 提议。

## 残废 SSR

下一步让我们可以禁用伺服器侧面渲染懒惰的组件:

```js
const Fireworks = dynamic(() => import('../components/fireworks'), {
  ssr: false,
  loading: Spinner,
});
```

当我们这样做时, 下一个会使 *fallback* 在服务器侧渲染过程中的组件。 初始数据 HTML 装有旋转器 一旦装上捆绑物 就会被交换给客户端

**We don't generally want to do this.** 这太可怕了,我们可以把这些重的部件纳入我们 HTML 不影响初始 JS 捆绑! 但有时,我们会发现自己与第三方组件合作,这些组件只是在服务器上不起作用.

在那个 [“SSR Gotchas” lesson](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/03.05-ssr-gotchas)我们看到完美有效的 JavaScript 喜欢 `window.localStorage.getItem()` 将崩溃服务器,因为没有“窗口”对象 Node. Js.

有点 NPM 软件包, *especially* 外边的 React 假设他们只是来浏览的 如果你试图用在一个 Next.js 应用,他们会爆炸。

这个 `dynamic` 函数给我们一个工具,我们可以跳过在服务器上渲染一个组件,并且只能跳过客户端。 这不是唯一的办法(我们也可以使用 [two-pass rendering strategy](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/03.05-ssr-gotchas#two-pass-rendering)但它是一个方便的方式, 特别是如果第三方模块是相当厚的!

---

最终,两者 `React.lazy` 和 `dynamic` 用于懒惰装入的合适工具 Next.js因为它们都使用相同的基础技术,它们具有完全相同的性能特征. 这都是你喜欢的API。

你可以多学点 `dynamic` 输入 Next.js 文档 :

- “懒惰装载” Next.js 文档
