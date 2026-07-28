# 生态系统世界旅游

Source: https://courses.joshwcomeau.com/css-for-js/03-components/02-ecosystem-world-tour

## (备选课程)

写作的时候 CSS 在现代 JS 应用程序,有 *a lot of options*来啊! 我当开发商时, CSS 库和预处理器来去。 似乎每周都有新工具,

在这个可选的课中,我们将总结出各种流行的造型解决方案,谈论他们的利弊.

一个重要的背景: **these are my opinions.** 我与本列表中提到的每一个工具都合作过,我的观点都是基于这种第一手的经验,但它们也既不客观也不普遍. 很多非常聪明和经验丰富的开发者 都可能会不同意我的观点, 就是这样。

## 香草 CSS

**Pros:**

- 没有工具意味着复杂性降低,没有运行时间性能成本.
- 现代 CSS 特性使某些库/预处理器特性变得多余。 比如说,
  
  CSS 自定义属性 ?
  
  就像超强版本 Sass 变量。

**Cons:**

- 环球和无范围。 那个 CSS 您在一个地方写字,将应用到任何地方。 使用像BEM这样的命名公约可以有所帮助,但是它具有很高的防滑性,在规模上容易发生故障:命名碰撞仍然是可能的,它需要巨大的奉献精神和意志力来保持100%与之一致.
- 需要您记住为许多供应商添加供应商前缀 CSS 属性,以确保最佳浏览器支持。
- 无法轻易分享数据 CSS 和 JS.
- 说到现代 JS 应用开发,感觉有点像被挤进圆洞的方格. CSS 是为文档而不是应用程序而构建的。

## Sass / Less

正如我们在这个模块的导言中所看到的, [Sass](https://sass-lang.com/) 是编译到香草的预处理器 CSS它延伸 CSS 具有筑巢,变量,迭代等特征.

在操作中类似于 TypeScript: 全部有效 CSS 无效 Sass,以及 Sass 编译为 CSS 在建设时间,就像 TypeScript 编译为 JavaScript.

```scss
$font-stack: Helvetica, sans-serif;
$primary-color: #333;

.wrapper {
  font-family: $font-stack;

  h1 {
    font-size: 2rem;
    color: $primary-color;
  }
}
```

我分组 [Less](http://lesscss.org/) 因为它非常相似。 我广泛与两者合作过,我记得的主要区别是,它们使用不同的语法来表达变量: `@var: 10` 数字 `$var: 10`.

**Pros:**

- 包括强力工具,如卢布、搅拌和筑巢。
- 与香草相比, 开发者满意度非常高 CSS.

**Cons:**

- 需要一个建设步骤(与热重装相比,开发速度相当缓慢).
- 因为它编译为 CSS,它从性质上来说仍然是全球性的,并且没有被限定为特定的组件. 它从香草里继承了很多"囚犯" CSS,例如不自动添加供应商前缀。
- 一切发生在建设时间,因此无法实时对事物作出反应. 我们以后会知道的 Sass 变量远不如 CSS 为此原因,变量。
- 要求本地的依赖性能够失败或过时. 我无法进入我的老家 Sass 处理当地依赖性问题的项目不花时间。 我不能就这样
  
  npm 安装
  
  - 真让人痛
- CSS 这些年来增加了许多新的特征,并出现了命名冲突。 CSS 拥有本地
  
  分钟
  
  函数现在,它是
  
  办法
  
  胜过 Sass'
  
  分钟
  
  函数,但关键字已经保留。 有一些工作,但它增加了摩擦。
- 越来越不流行 JS 现场。 虽然受欢迎不是一切,但逐渐消退的解决方案将减少社区资源,减少支持,增加麻烦的可能性.

## CSS Modules

[CSS Modules](https://github.com/css-modules/css-modules) 是允许您写香草的工具 CSS并导入到 JS 文档。

“CSS Modules“是一个非常具体的第三方项目的名称, **not** a 内置 CSS 模块的特性。

```css
/* App.module.css */
.wrapper {
  background-color: gray;
  min-height: 200px;
}

@media (min-width: 1025px) {
  .wrapper {
    font-size: 1.25rem;
  }
}
```

```jsx
// App.js
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.wrapper}>
      Hello World!
    </div>
  );
}
```

**Pros:**

- 解决范围界定和特异性问题! 那个
  
  剪贴机
  
  你写的课会是全球独一无二的,即使不同 CSS 文件有一个
  
  剪贴机
  
  临Τ 如果你愿意的话
  
  控制台.log
  
  输入 JS 档案,你会看到类似的东西
  
  . wrapper-abc123.
  
  .
- 感觉像写直立 CSS,这是很好的和熟悉的。
- 提议a
  
  编曲
  
  特性,以扩展现有的 CSS 课程。

**Cons:**

- 并不真正提供任何现代的便利功能,比如自动前置.
- 难以在两者之间共享数据 CSS 和 JS.

CSS Modules 往往与 [PostCSS](https://postcss.org/),用于扩展的插件生态系统 CSS 以优美的方式, 这能稍微平息一下经验 但在我看来 现代人还是感觉不太舒服 JS 上下文作为其他一些选项。

## 单文件组件

Vue和Svelte都提供了一种创建范围的方法 CSS 与您的组件定义在同一文件中。

```html
// Hello.vue
<template>
  <p>Hello World</p>
</template>

<style scoped>
  p {
    background-color: gray;
    min-height: 200px;
  }

  @media (min-width: 1025px) {
    p {
      font-size: 1.25rem;
    }
  }
</style>
```

这个办法提醒了我 *a lot* 页:1 CSS Modules,而利弊基本相同: 我们可以扩大我们的范围。 CSS 并且不必担心错误的命名方法 但是这无助于我们分享数据 或状态 JS 和 CSS感觉就像写香草 CSS不论好坏

(为 [state-driven dynamic CSS](https://v3.vuejs.org/api/sfc-style.html#state-driven-dynamic-css),用于 CSS 将数据从 JS 改为: CSS但我没有亲自尝试过, 所以我不能保证它的有效性。 )

我认为,与类似选项相比最大的好处是,你的风格和标记都写在同一文件中. 这是真棒,并且需要 少跳跃在文件之间。 狦 JS 框架有“第一当事方”的写法 CSS说得没错,

## styled-components

正如我们已经讨论过的那样 [styled-components](https://github.com/styled-components/styled-components) 是一个“......CSS-in-JS有激进想法的解决办法:每一种风格都是一种 React 组件。

```jsx
import styled from 'styled-components';

function App() {
  return (
    <Wrapper>
      Hello World!
    </Wrapper>
  );
}

const Wrapper = styled.div`
  background-color: gray;
  min-height: 200px;

  @media (min-width: 1025px) {
    font-size: 1.25rem;
  }
`;
```

**Pros:**

- 以惊人的方式解决范围界定和具体化问题。 这个解决方案是针对组件驱动的架构量身定制的,它像手套一样合适.
- 感觉像是写作 CSS (因为你)
  
  已经
  
  只是写css!),随着一些生活质量的提高从. Sass/Less 卷进来
- 为动画和全局风格提供良好的解决方案——你可以100%地写作 CSS 用这个工具。
- 高开发者满意度.
- 坚固性能.
- 2026年1月更新为:
  
  兼容 React 服务器组件
  
  !

**Cons:**

- 虽然总的使用是:
  
  还在增长
  
  目前由资源较少的小组维持。
- 需要运行时间, 在您的捆绑中增加大约 11kb gzip, 并且可能减慢初始量( 尽管在我的测试中, 这种效果在大多数现实情况下是微不足道的) 。
- 这主要是一个 React 工具。 你们
  
  能够
  
  使用情况 styled-components 与
  
  阴
  
  可能还有其他框架,但这些社区将小得多。
- 迷惑了基础的标记标记, 这可能使更难 得到感知 HTML 语义一览.

> CSS-in-JS 和仇恨者
>
> styled-components 是一个“......CSS-in-JS“工具。 这意味着, CSS 正在使用 JavaScript,在浏览器中或在编译过程中。
>
> 名称“CSS-in-JS”我一直很烦恼, 这听起来像我们想出了一些纯...JavaScript 做造型的方式。 没有比这更离谱的了: 我们还在写100%的合情合理 CSS. JS 这是 *delivery mechanism* 为了我们 CSS就是这样

## Emotion

[Emotion](https://emotion.sh/docs/introduction) 不久就出现了 styled-components,主要介绍 *very similar* API,但性能特点有所改进.

随着时间的推移,业绩差异已经消失(两个图书馆都极快), Emotion 范围已经扩大一些。

**Pros:**

- 全部分享 styled-components专业。
- 可用于不使用 React (虽然语法不同).
- 与 styled-components: 8.5kb gzip 代替 11kb gzip.

**Cons:**

- 全部分享 styled-components骗子。
- 并不像在战斗中 styled-components - 根据 Github 在2024年12月,~320k项目取决于 Emotion,同时使用 ~260m 项目 styled-components因此,几乎有10x数 styled-components 在那里的项目。

最终 Emotion 简直跟 styled-components 我认为, 随便选一个 我觉得 styled-components 因为社区规模,

## Tailwind

[Tailwind](https://tailwindcss.com/) 是首先使用的工具 CSS 框架。

"Utitions"在这里是短的 CSS 列表,用于映射特定样式。 以下是一个例子:

```html
<div class="relative z-10 max-w-screen-lg xl:max-w-screen-xl mx-auto">
  Hello World
</div>
```

这些课程应用如下: CSS 页:1 `div`:

```css
z-index: 10;
position: relative;
max-width: 1024px;
margin-left: auto;
margin-right: auto;
```

**Pros:**

- Tailwind 在过去几年里, 爆炸的流行。 这已成为本列表最受欢迎的选项。
- 解决范围界定和具体化问题。
- 鼓励在遵循设计系统时有良好的习惯——而不是在像素中指定大小,比如说,这些大小是按大小来指定(例如:
  
  升( L)
  
  ,
  
  页:1
  
  ).
- 包括内置设计代币(颜色,尺寸.),可以更容易地提出一个很好的设计.
- 写得越快越好
- 没有 React- 具体

**Cons:**

- 相对陡峭的学习曲线,与其他工具相比.
- 制作单曲 CSS 用于整个工程的文件,在非常大的项目上可以是数百千字节. 其规模与列表上的其他选择不同。
- 不尽然 CSS 可以简洁地表示为公用事业类。 那个 Tailwind API在近年和大多数事情上变得更加灵活
  
  能够
  
  被表达,但它会感到混乱。
- 在你的标记上加了很多"bulk". 在现实世界的情景中,需要许多课程,这可能会使阅读更加困难. 例如:

```html
<div
  class="relative col-start-1 col-end-2 sm:col-start-2
  sm:col-end-3 lg:col-start-1 lg:col-span-full
  xl:col-start-2 xl:col-end-3 row-start-2 row-end-3
  xl:row-start-3 xl:row-end-4 self-center pr-8 sm:px-6
  md:px-8 pb-6 md:pb-8 lg:px-0 lg:pb-0 -mt-6 sm:-mt-10
  md:-mt-16 lg:-mt-32 xl:mt-0"
></div>
```

Tailwind 往往极化:开发者喜欢还是讨厌.

## Linaria

最受欢迎的 CSS-in-JS 工具, styled-components 和 Emotion,两者都需要运行时间。 不幸的是,这一策略在现代并不奏效。 React 采用 React 2024年服务器组件. 如果你好奇的话, 你可以在我的博客文章中多读一些, [CSS in React Server Components](https://www.joshwcomeau.com/react/css-in-rsc/).

我最近重建了我的博客, 我想找到一个 CSS 工具提供相同的“类”API,但不牺牲与 React 服务器组件. 我着陆了 [Linaria](https://github.com/callstack/linaria),一个美妙的工具,提供同样的 伟大的造型API, 但与其在运行时间发挥它的魔法, 它运行在建设步骤, CSS Modules.

**Pros:**

- 提供与 styled-components但是没有时间 也就是说,这给我们增加了0kb JavaScript 捆绑,就像香草一样 CSS 中浏览器,并完全兼容 React 服务器组件.
- 编译为 CSS Modules是最有战斗经验的可靠工具之一

**Cons:**

- 非常特别 虽年事已高 CSS-in-JS 工具,它从未吸引过大用户群。 社区很小
- React- 具体
- 和它合作是很困难的 Next.js.
- 因为没有运行时间, styled-components 无法工作 Linaria.

## 下一个基因 CSS-in-JS

一些图书馆已经兴起,提供了类似的API。 styled-components,但侧重于与现代 React.

以下是一些选项,

- 熊猫 CSS
  
  ——这个图书馆可能是藏书中最受欢迎的. 在引擎盖下,它编译到 Tailwind- 典型的实用课程。 不幸的是,这对我来说是个破门而入的话题,因为它取消了相互参照课程的能力(我们会了解的)
  
  稍后在此模块中
  
  ).
- 颜料 CSS
  
  - 这个图书馆是由材料UI小组建造的,以作为替补 styled-components它使用 Linaria盖子下的核心技术。 我对这个项目感到非常兴奋,但进展似乎停滞不前,目前仍不清楚这是否会出现大规模公开发布。
- 下一个 Yak
  
  - 图书馆还打算作为临时替代 styled-components,由欧洲大型电子商务平台创建. 这看起来不错, Next.js,它还没有找到一个庞大的用户基础。

老实说,这些选择对我都没有用 但我很挑剔 CSS 图书馆。 熊猫 CSS 特别是看起来是相当的战斗试验 对你来说也许是个伟大的选择

## 结论

这份名单会有点令人难以接受,

这也是一个有点棘手的时间 特别针对 React 开发者。 感觉我们身处悬崖, styled-components 但却没有其他东西来填补这一空白。 我希望颜料能成为第一 CSS-in-JS 但现在说起来还为时过早。

Tailwind 如果从受欢迎性和兼容性来判断, 我花了几周时间尝试喜欢,

**All of this said, though, it doesn’t really matter as much as you’d think.** 此课程使用 styled-components,但90Q 课程的重点是 CSS 原则,不管怎样 CSS 工具或选择使用的库。 过几年,我们可能都会用一些花样 CSS 工具,甚至还没有存在, 我感到有信心 你学到的技能 在这个课程仍然会帮助你 每天。

如果我不得不提出一个建议,那就是你选择一个默认的选项——使用香草 CSS 或 Sass 仍然是一条可行的道路,但它增加了许多精神上的管理费和不必要的挑战. 写作的乐趣都花了 CSS除此之外,他们都是很好的选择。 工具的重要性小于如何使用它。

正如我在最后一段视频中所提到的, 虽然,它值得 得到舒适的基本 styled-components 即使你不打算把它当作你的主要工具 这会帮助你在这个课程, 给你的想法 你可以拿回你选择的工具。
