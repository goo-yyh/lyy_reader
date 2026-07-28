# 复议

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/10-refs-revisited

早些时候,我们做了个习俗 [useIsOnscreen hook](https://courses.joshwcomeau.com/joy-of-react/03-hooks/06.01-custom-hook-exercises#useisonscreen).

不过有些怪异 当我们真的考虑它, 有点令人惊讶的是它是否奏效了!

更深入一点

视频摘要

(这是一段很难翻译成文字的视频,所以这个摘要将保持相当高的水平;检查录像以获取完整的故事!)

那个 `useIsOnscreen` 钩子可以让我们通过一个元素校对, 并找出它是否在视图端口:

```jsx
import useIsOnscreen from './hooks/use-is-onscreen.js';

function App() {
  // Create a ref that holds a DOM node:
  // { current: <div> }
  const elementRef = React.useRef();

  // Pass it into `useIsOnscreen`, get back
  // a boolean value.
  const isOnscreen = useIsOnscreen(elementRef);

  return (
    <>
      <header>
        Red box visible: {isOnscreen ? 'YES' : 'NO'}
      </header>
      <div className="wrapper">
        {/* Capture a reference */}
        <div ref={elementRef} className="red box" />
      </div>
    </>
  );
}
```

那个 `useIsOffscreen` 钩子然后使用该 ref 设置一个 `IntersectionObserver`:

```jsx
function useIsOnscreen(elementRef) {
  const [isOnscreen, setIsOnscreen] = React.useState(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const [entry] = entries;

      setIsOnscreen(entry.isIntersecting);
    });

    observer.observe(elementRef.current);

    return () => {
      observer.disconnect();
    };
  }, [elementRef]);

  return isOnscreen;
}
```

有些学生认为直接通过元素会更好,

```diff
// App.js
- const isOnscreen = useIsOnscreen(elementRef);
+ const isOnscreen = useIsOnscreen(elementRef.current);
```

```diff
// In useIsOnscreen.js
- observer.observe(elementRef.current);
+ observer.observe(elementRef);
```

奇怪的是,这导致了一个错误:

在“ Intersection Observator” 上执行“ 观察” 失败: 参数1 不是“ Element” 类型 。

为了理解为什么会这样 我们需要一步一步地走过去 这里的行动秩序是极其重要的. 事情是这样的:

1. 我们创造了一个新的
  
  元素参考
  
  ref,它被初始化为未定义.
  
  {当前: 未定义}
2. 我们叫
  
  使用 Is 屏幕
  
  函数,并将此对象输入。 结果是
  
  预定
  
  还没跑呢
3. 我们创造一堆 React 元素,然后从
  
  应用
  
  组件
4. 正如我们所见
  
  “核心 React 循环”课程
  
  , React 然后产生一堆
  
  真实
  
  DOM 节点,使用 React 要素作为指南。
5. 之后 DOM 节点已经创建, 我们的引用被捕获, 更新
  
  元素参考
  
  对象。
  
  {当前 : <div> }
6. 我们之前安排的效果 设置了交叉观察员。

此组件只制造一次,所以 `useIsOnscreen` 函数只调用一次。 目前,它被称为, 我们还没有参考 DOM 节点,因为 DOM 节点根本不存在!

但是,因为通过改变一个物体来反射工作,这不重要。 *effect* 运行中,该对象将被编辑以包含引用。

相反,当我们试图直接传递元素时(`useIsOnscreen(elementRef.current)`),我们提取值 *from* 对象。 这个值是 `undefined`在当时。

取决于你的舒适程度 JS要么说得通 要么就很迷惑 在影片中,我用其他几种方式解释:

1. 我们使用早期的"RAM可视化"来查看Ref对象是如何存储在内存中的.
2. 我们走 React 从等式中解开,看看如何用纯度来证明同样的问题 JS.

> 视频跳过 。

这是录像里的沙盒:

这是记忆的视觉:

计算机内存

参考

元素参考:{当前:未定义}

抓图 # 1
