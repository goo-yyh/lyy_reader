# 烧成垃圾

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/10.02-lazy-by-default

之前我们说过 [producers and consumers](https://courses.joshwcomeau.com/joy-of-react/04-component-design/00-introduction#producers-and-consumers)作为快速的复习,这是一种区分两种不同类型工作的心理模型:

- 生产
  
  行为
  
  大楼
  
  开发者将用来制造产品。 例如,我们可以建立一个通用的
  
  按钮
  
  组件。
- 消费
  
  行为
  
  使用
  
  那个东西 比方说,刺杀
  
  按钮
  
  ,创建用户将使用的实际UI。

过去几堂课,我们一直在研究 如何执行懒惰装填,我们一直在思考 *exclusively from the consumer perspective*. 当我们想要使用一个组件时——它是否是一个第三方组件,比如: `react-latex-next` 或自定义组件, 我们交换进口:

```js
// From this...
import HeavyComponent from '@/components/HeavyComponent';

// ...to this:
const HeavyComponent = dynamic(() => import('@/components/HeavyComponent'));
```

**This places the burden on the consumer.** 如果我们用 `HeavyComponent` 在我们的应用中,10次不同的时间, 我们必须记住使用替代 `import()` 语法每次.

相反,我宁愿“加入”制作方的懒惰装货。 这样,我们保证组件永远是懒散的,消费者不需要做任何特殊的事情.

让我们来谈谈如何做到这一点,为我们 `react-latex-next` 软件包。

## 创建组件包装

眼下的问题是 我们实际上不是制片人 `react-latex-next` 软件包。 我们没有创造它, 这不是我们的代码。

我们用我们自己的薄薄包装包 来解决这个问题:

```jsx
// src/components/Latex.js
import Spinner from '@/components/Spinner';

const LazyLatex = dynamic(
  () => import('react-latex-next'),
  { loading: Spinner }
);

function Latex({ children, ...delegated }) {
  return (
    <LazyLatex {...delegated}>
      {children}
    </LazyLatex>
  );
}

export default Latex;
```

这个新的 `Latex` 组件是细的包装 `react-latex-next`我们把所有的道具都转发过来, 这样它就可以和第三方的基本部件完全一样使用。

当我们需要格式化一些LaTeX时,我们将使用标准导入来导入这个新组件:

```js
import Latex from '@/components/Latex';
```

通过创建这个薄薄的包装 `react-latex-next` 软件包, **we've taken on the mantle of “producer”.** 这个新的 `Latex` 组件是我们自己的创造, 我们可以利用它锁定任何我们想要的。 在这种情况下,我们实施了一个完全懒惰的装填设置,包括装填指标.

**We've removed the burden from the consumer.** 当我们处于“消费者模式”时,我们不需要做任何特殊的事情来获得懒惰装载的所有好处。 已经烤好了

很酷,对吧?

> 表面图案
>
> 这里有一个名字,我们所做的: **facade pattern.**
>
> “窗帘”一词一般是指建筑物的面部,即你从街上实际看到的行人部分。 建筑本身更大,更复杂,但我们看到一个友好的外观.
>
> 同样,我们 `Latex` 组件是一个很薄的抽象。 这不是真的 *do* 任何东西;所有的复杂性都由 `react-latex-next` 软件包。
>
> 我们以前见过这种模式 在单元4中,我们 [migrated our `Modal` component](https://courses.joshwcomeau.com/joy-of-react/04-component-design/10.01-leveraged-modal) 以使用未设置的组件库。 我们把所有的硬通路 都推迟到了Radix Primitives, 但创造了一个外观来烤制所有样式和结构。
>
> 还有一个 *huge* 有利于使用外观模式: **we can swap one NPM package out for another.**
>
> 比如,让我们想象一下,在6个月内,一个新的LaTeX formatter发布, `fancy-new-latex`它更小 更轻 也更好
>
> 如果我们使用 `react-latex-next` 直接把整个密码库 手动换掉 除非我们得到 *very* 幸运的是,这两个软件包不会共享相同的API,所以它不是我们能找到和替换的东西. 做这次迁移可能很无聊!
>
> **But, if we had created a facade, we'd only have to change a single file!** 我们换一个 `react-latex-next` 动态导入用于 `fancy-new-latex`,并在 `Latex` 用于“翻译”道具的组件,使其与新包兼容。 整个迁移可能只需要5分钟。
>
> 我在课程平台上碰到了这种情况。 在我身边 CSS {\fn黑体\fs22\bord1\shad0\3aHBE\4aH00\fscx67\fscy66\2cHFFFFFF\3cH808080}我有一个500+个人代码游乐场 {\fn黑体\fs22\bord1\shad0\3aHBE\4aH00\fscx67\fscy66\2cHFFFFFF\3cH808080}他们都用了一个小型的开源图书馆 2023年,我移民到桑德帕克,这个美妙的工具在我开始课程平台时并不存在. 因为我瘦了 `<Playground>` 包装,我不用更改500+不同的文件. 我改编了我的外表。
>
> 您可以更多地了解这种模式, 以及其他设计模式。 [refactoring.guru](https://refactoring.guru/design-patterns/facade).
