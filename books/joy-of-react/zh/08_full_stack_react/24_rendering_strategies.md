# 制定战略

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/07-rendering-strategies

我们首先对Next做的一件事就是建立一个“服务器时间戳”。 我们这样做的方式是在我们的脚印上约会 `layout.js` 组件,即服务器组件:

但是,如果你尝试部署这个项目, 会发生一些怪事:

注意时间戳没有改变, 即使我刷新页面?

**Here's the deal:** 当我们处于“发展模式”,下一个总是使用“动力” SSR 战略。 根据请求,每个路线都按需提供。

内 *“production* 但是,情况不同。

之前我们谈过几个 [different flavors of SSR](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/01.02-taste-the-rainbow)我们看到三种不同的策略:

1. “按需” SSR时, HTML 按请求生成。
2. “Statistic site 生成”,其中: HTML 用于创建应用程序时的每个路径。
3. “递增静态再生”,每条路线都是按要求提出的,但 HTML 用于未来的请求。

在过去,框架必须选择一个策略,并在整个应用中的每一条路线都使用它. 但是,与下一个, **it uses different strategies depending on the route.**

因此,对于我们的“服务器时间戳”例子来说,一切都很好。 *development*因为它正在做 SSR 动态,点播。 但是,当我们部署应用程序, 它使用 *production* 建设。 而对于这一特定路线,下一个选择的是“静态”渲染策略。 那个 HTML 在建构过程中生成,脚印被冻结。

当我们建立我们的应用程序时, 下一个试图找出每个路线的最佳策略。 默认行为是使用一种"静态"策略,因为它更能表现. 如果我们正在做一些在构建过程中无法计算到的事情(比如试图读取请求的饼干,访问请求头等),它就会翻转到“动态”策略.

总结如下:

- 在开发中,Next总是使用“动态”点播 SSR 战略
- 在生产中,Next将尝试逐条选择最佳策略.
- 那个
  
  默认
  
  战略是“静态的”,预先生成所有 HTML 在建设过程中。
- 使用某些 Next API 会导致 Next 转换为特定路径的“ 动态” 策略 。 例如,如果我们试图访问饼干, Next知道它需要做 SSR 每一次请求都要充满活力
- 因为我们的“服务时间戳”例子没有使用任何这些API, 下一个无法说我们希望它能动态地完成。

好消息是,我们不必依赖Next来正确推断我们的意图。 我们可以明确告诉它该用什么策略!

## 切换渲染策略

我们可以指示下一步使用“按需” SSR 通过导出一个特殊的变量来导出此路由 :

```jsx
// src/app/layout.js
export const dynamic = 'force-dynamic';

function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <footer>
          Page rendered on{' '}
          {new Date().toLocaleString()}
        </footer>
      </body>
    </html>
  );
}
```

我们可以导出这个 `dynamic` 任意变量 `page.js` 或 `layout.js` 文档。 有几个有效的值:

- 自动
  
  (default) — Next将尝试并选择基于代码的最优化渲染策略.
- 动力学
  
  下一步将使用“按需”服务器侧渲染。
- 强态静态
  
  ——下一步将在构建过程中进行服务器侧渲染,就像静态站点生成器一样.
- 错误
  
  - 类似
  
  强态静态
  
  ,但如果代码尝试做动态事项(例如尝试访问 cookie),则会丢出错误。

请注意, 你并不总是需要设置这个值 。 在许多情况下,Next将正确选择最佳办法。 这个配置选项是作为逃生舱提供的,在这种情况下,Next不能推断它需要切换到动态渲染策略.

你可以多了解这些 [in the Next docs](https://nextjs.org/docs/app/api-reference/file-conventions/route-segment-config).

## 动态片段

早些时候,我们看到如何使用 [dynamic segments](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/04.03-dynamic-segments) 创建与各种URL相匹配的“包罗万象”路径,捕捉作为变量的值,并提供给我们的组件。

我们使用的例子是一个社交网络,其中URL采用了格式 `/profile/[profileId]`.

![Screenshot of a social media profile](../../images/08_full_stack_react_24_01_screenshot_of_a_social_media_profile.png)

当我们使用动态段时, Next 将自动切换到“按需”渲染策略。

这有道理,当我们考虑它。 与“事先编译的”特别工作组? 战略,我们需要创建 HTML 每一个可能的 URL 的文件,如果 URL 的一部分是动态的, 并且可以是任何东西, 我们不能做到这一点 !

尽管如此,还有其他一些情况 可能性并不巨大。

例如,我们 [Screen Saver exercise](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/04.04-routing-exercises#screensaver)我们用的是动态部分,但只有140个 HTML 颜色 理论上,我们 *could* 全部放弃 HTML 文件在构建时, 用于最佳性能 !

我们能做到这一点 在帮助 `generateStaticParams` 函数 :

```jsx
import React from 'react';

import ScreenSaver from '../../components/ScreenSaver';

async function ScreenSaverExercise({ params }) {
  const { color } = await params;

  return (
    <main className="screen-saver-wrapper">
      <ScreenSaver color={color} />
    </main>
  );
}

const COLORS = [
  "AliceBlue",
  "AntiqueWhite",
  "Aqua",
  // ...
  "WhiteSmoke",
  "Yellow",
  "YellowGreen",
];

export function generateStaticParams() {
  return COLORS.map((color) => ({
    color,
  }));
}

export default ScreenSaverExercise;
```

下一个预期 `generateStaticParams` 返回包含所有有效动态段数据的数组。 在这种情况下,生成的数组会像这样:

```json
[
  { "color": "AliceBlue" },
  { "color": "AntiqueWhite" },
  { "color": "Aqua" },
  { "color": "Aquamarine" },
  // ...and so on, for all 140 options
]
```

建造期间,下一个将生成140个 HTML 每个文件 `ScreenSaverExercise` 具有不同值的组件 `color` 参数,由此数组指定。

**We don't have to set the `dynamic` constant in this case.** 通过指定 `generateStaticParams`我们给了Next足够多的提示 它可以使用静电生成。

我冒昧创建和部署这个项目。 你可以自己检查出来在这里:

- 源代码于 Github
- 在Vercel上部署的版本

您可以更多地了解此功能 [in the Next docs](https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes#generating-static-params).

> 有用吗?
>
> 你可以通过检查建筑输出来判断是否正确配置了东西.
>
> 例如,当我部署这个屏幕保护应用程序时,它记录了以下表格:
>
> ![Screenshot of the Next build output, showing individual SSG routes for each named HTML color](../../images/08_full_stack_react_24_02_screenshot_of_the_next_build_output_showing_individual_ssg_routes_for_each_named.png)
>
> 我看到每个名字都生成的网页 HTML 颜色,填充的圆圈告诉我它使用SSG. 看上去不错!
