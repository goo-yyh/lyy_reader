# 黑暗模式

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/11-dark-mode

几年前,我创建了一个博客,叫做 [The Quest for the Perfect Dark Mode](https://www.joshwcomeau.com/react/dark-mode/)我写道:

> 也许这个博客建设中最困难/最复杂的部分是加入了"黑暗模式"(Dark Mode).
>
> 不是活化的代码片段,也不是管理和汇总所有内容和数据的统一的GraphQL层,也不是自定义分析系统,也不是数不清的奇异现象。 恐怖的黑暗模式。

结果发现,“黑暗模式”是一个令人惊讶的深层兔子洞。 这似乎比较直截了当,但有一个根本的问题,使得正确执行变得十分困难.

在这个教训中,我们将审视几个“暗模式”的实施,并讨论各种取舍,然后才能找到我知道的最佳解决办法。

视频摘要

最直接的“黑暗模式”执行方式是完全以下列方式进行: CSS,使用 `prefers-color-scheme` 媒体查询 :

```css
html {
  --color-text: hsl(0deg 0% 5%);
  --color-background: hsl(230deg 20% 95%);
  --color-primary: hsl(245deg 100% 50%);
  --color-secondary: hsl(345deg 100% 50%);
}

@media (prefers-color-scheme: dark) {
  html {
    --color-text: hsl(0deg 0% 100%);
    --color-background: hsl(230deg 20% 8%);
    --color-primary: hsl(50deg 100% 50%);
    --color-secondary: hsl(345deg 100% 70%);
  }
}
```

在执行过程中,我们创建了 CSS 变量,并挂在根上 `html` 标记。

然后我们用这些变量 CSS,在整个应用程序中:

```css
button {
  background: var(--color-primary);
}
```

价值 `--color-primary` 取决于用户操作系统的颜色模式。

这不是我们想要的 我通常在系统偏好中使用“灯光模式”, 理想的是,我们想赋予我们的用户在轻/暗主题之间切换的能力,而用这种方法是不可能做到的.

或者,我们可以使用 React 州政府来为我们管理这件事 首先,我们需要储存我们的颜色 JS我更喜欢把它们留在 `constants.js` 文件,像这样 :

```js
export const LIGHT_COLORS = {
  text: 'hsl(0deg 0% 5%)',
  background: 'hsl(230deg 20% 95%)',
  primary: 'hsl(245deg 100% 50%)',
  secondary: 'hsl(345deg 100% 50%)',
};

export const DARK_COLORS = {
  text: 'hsl(0deg 0% 100%)',
  background: 'hsl(230deg 20% 8%)',
  primary: 'hsl(50deg 100% 50%)',
  secondary: 'hsl(210deg 100% 70%)',
};
```

这是我最初的尝试:

```jsx
'use client';

function RootLayout({ children }) {
  const [theme, setTheme] = React.useState('light');

  const COLORS = theme === 'light'
    ? LIGHT_COLORS
    : DARK_COLORS;

  function flipTheme() {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }

  return (
    <html
      data-color-theme={theme}
      style={{
        '--color-text': COLORS.text,
        '--color-background': COLORS.background,
        '--color-primary': COLORS.primary,
        '--color-secondary': COLORS.secondary,
      }}
    >
      <body>
        <DarkLightToggle
          theme={theme}
          handleClick={flipTheme}
        />
        {/* ✂️ The rest of the app here */}
      </body>
    </html>
  );
}
```

我们正在追踪用户在一个新的状态变量中选择的主题, `theme`中单击按钮 `DarkLightToggle` 以在浅/暗之间翻转。 然后运用我们的 CSS 变量 `<html>` 使用内线样式的标签。

由于这个组件使用状态,我们不得不将其转换成客户端组件,配有 `"use client"`。这意味着,任何组件属于 `RootLayout` 也将成为客户部分(虽然幸运的是,特定页面的内容通过 `children`,因此它仍然可以是一个服务器组件。

**This approach is missing something important.** 我们不是在挽救用户的偏好 因此,喜欢暗模式的用户必须在每次访问时不断粘贴.

也许我们可以用本地存储器来做这个? 以下是一个执行( 确保避免服务器崩溃或水合不匹配):

```jsx
'use client';

function RootLayout({ children }) {
  const [theme, setTheme] = React.useState('light');

  React.useEffect(() => {
    const savedValue =
      window.localStorage.getItem('color-theme');

    if (savedValue) {
      setTheme(savedValue);
    }
  }, [])

  React.useEffect(() => {
    window.localStorage.setItem(
      'color-theme',
      theme
    );
  }, [theme]);

  // The rest unchanged
}
```

当此组件首次在服务器上渲染时, `theme` 会很轻的 在客户端上,在水合后,我们检查是否一直存在偏好;如果存在,我们将更新状态.

第二个效果是坚持将主题修改为本地存储,为下一次访问设定内容。

这种办法 *technically* 工作,但它产生 粗糙的闪烁器:

发生这种情况是因为客户端之间有相当长的时间接收服务器生成 HTML (将永远是轻主题),客户端重新给出正确的主题值.

**This is why Dark Mode is such a dastardly problem!** 我们需要从第一幅画中 找到正确的主题

静态生成( 放弃 HTML 在建设时间,这是一个特别严重的问题。 每个用户都收到同样的信息 HTML 不管他们喜欢什么颜色 我唯一熟悉的解决方案 就是注射一个小的 `<script>` 标记进入 HTML 文件将块渲染到本地存储的主题被读取, DOM 已变异。 这是我采取的方法 [“The Quest for the Perfect Dark Mode”](https://www.joshwcomeau.com/react/dark-mode/).

**Fortunately, with Next.js, we don't have to stick to the static approach.** 相反,我们可以动态生成 HTML 需求,并使用 *cookies* 为每个用户定制。

我们还没有真正处理 饼干在这个课程。 本质上,它们是一种存储用户设备上小块数据的方法,类似于本地存储. 但是,饼干会随HTTP的每一个请求一起自动发送.

这意味着我们可以进入他们的偏好 同时产生 HTML 在服务器上 :

```jsx
import React from 'react';
import { cookies } from 'next/headers';

function RootLayout({ children }) {
  const savedTheme = cookies().get('color-theme');
  const theme = savedTheme?.value || 'light';

  const COLORS =
    theme === 'light'
      ? LIGHT_COLORS
      : DARK_COLORS;

  return (
    <html
      data-color-theme={theme}
      style={{
        '--color-text': COLORS.text,
        '--color-background': COLORS.background,
        '--color-primary': COLORS.primary,
        '--color-secondary': COLORS.secondary,
      }}
    >
      <body>
        <DarkLightToggle initialTheme={theme} />
        {/* ✂️ The rest of the app here */}
      </body>
    </html>
  );
}
```

`cookies` 是一种方法,由 Next.js,这让我们可以访问 请求饼干。 那个 `theme` 变量将等于先前保存的值,或 `"light"` 如果不包括饼干。

这种方法只能用于服务器组件内部. 因此,我们将处理 动态的东西 `DarkLightToggle`.

**This is where things get a bit icky.** 代码是这样的:

```jsx
'use client';
import React from 'react';
import { Sun, Moon } from 'react-feather';
import Cookie from 'js-cookie';

import { LIGHT_COLORS, DARK_COLORS } from '@/constants';

function DarkLightToggle({ initialTheme }) {
  const [theme, setTheme] = React.useState(initialTheme);

  function handleClick() {
    const nextTheme = theme === 'light' ? 'dark' : 'light';

    // Update the state variable.
    // This causes the Sun/Moon icon to flip.
    setTheme(nextTheme);

    // Write the cookie for future visits
    Cookie.set('color-theme', nextTheme, {
      expires: 1000,
    });

    // Apply the new colors to the root HTML tag.
    const COLORS =
      nextTheme === 'light'
        ? LIGHT_COLORS
        : DARK_COLORS;

    const root = document.documentElement;

    root.setAttribute(
      'data-color-theme',
      nextTheme
    );

    root.style.setProperty(
      '--color-text',
      COLORS.text
    );
    // ✂️ Repeat for all colors
  }

  return (
    <button
      className={styles.wrapper}
      onClick={handleClick}
    >
      {theme === 'light' ? (
        <Sun size="1.5rem" />
      ) : (
        <Moon size="1.5rem" />
      )}
    </button>
  );
}
```

当用户点击切换时,我们做一些事情.

首先,我们更新状态变量。 这保证了我们在制作正确的图标.

接下来,我们更新 `color-theme` 饼干,用于以后的访问。 与本地存储不同,使用cookie工作的内置API有点痛苦,所以我们通常会为此使用一个库. 我用着 `js-cookie`,但没有什么特别的; 任何饼干管理库都会起作用.

最后——这是粗略的部分——我们编辑根上的属性 HTML 标记,交换数据属性(用来识别当前主题)和所有内线样式。

一个组件编辑另一个组件拥有的标记一般是不好的形式. 在这种情况下, `<html>` 标记为 `RootLayout` 组件。

不过 `RootLayout` 是一个 *Server* 成分,并且必须是,以便使用 `cookies()` 方法。 而在这个野生的新RSC世界中,旧规则不一定适用.

“进入”和修改另一组成部分拥有的加价是不好的,因为这意味着: DOM 节点可以在多个地方修改. 不过如果 DOM 节点是由服务器组件创建的,不是 *really* 正在积极管理。

对我来说还是有点好笑 但归根结底 我没有任何更好的想法 有了这个方法,UX是完美的:一切正常工作,没有闪烁,表现良好. 最大的含义是它意味着每个路线最终都会被动态渲染,而不是静态生成. 但是在一个流淌的世界 SSR +悬疑,我不认为这是件可怕的事情.

关于这个执行的另一个非理想的事情是,每当我想添加新的颜色时,我需要编辑三个独立的文件:

1. 那个
  
  常数.js
  
  文件,以创建颜色本身
2. 那个
  
  版式.js.
  
  文件,将该颜色附加到初始服务器生成的 HTML
3. 那个
  
  黑暗灯塔gle.js
  
  组件,用于在用户单击切换时更新颜色

幸运的是,这是一个可以解决的问题。 在这段视频之下,你会找到一个链接 到一个更加混乱的解决方案, 它增加了一个 `theme-helpers.js` 文档。 在溶液中,只需要将颜色添加到 `constants.js`其它一切都会自动发生

> 视频跳过 。

> 下15次更新
>
> 喜欢 `params`,则 `cookies` 帮助器也在下15中同步完成. 我们需要 `await` 目标:
>
> ```jsx
> async function RootLayout({ children }) {
>   const savedTheme = (await cookies()).get('color-theme');
>   const theme = savedTheme?.value || 'light';
>
>   const themeColors = theme === 'light' ? LIGHT_COLORS : DARK_COLORS;
>
>   return (
>     /* ✂️ */
>   );
> }
> ```
>
> 这一变动已添加到 [Github repository](https://github.com/joy-of-react/next-dark-mode).

> 不要忘记一个过期的日期!
>
> 在以上影片中,
>
> ```js
> Cookie.set('color-theme', nextTheme);
> ```
>
> 根据规格,没有过期日期设定的饼干会变成"会话饼干",当用户关闭标签时会自动删除! QQ
>
> 我应该这样做:
>
> ```js
> Cookie.set('color-theme', nextTheme, {
>   expires: 1000,
> });
> ```
>
> 我是说 饼干应该在1000天后过期 在实践中,它不会持续那么长的时间(例如Chrome caps cookie at 400 days),任何大的数字都足够了.
>
> 这一变化已在下文共享的代码中实施。

谁知道黑暗模式会有这么多麻烦?

你可以查看完整的解决方案,包括我承诺的优化。 Github:

- 暗模式执行

以下是重点:

```js
// src/constants.js

/*
  I updated the keys on these theme objects to be formatted
  as CSS variables. Honestly this is something I should've done
  from the start, it makes things much simpler! 😅
*/
export const LIGHT_COLORS = {
  '--color-text': 'hsl(0deg 0% 5%)',
  '--color-background': 'hsl(230deg 20% 95%)',
  '--color-primary': 'hsl(245deg 100% 50%)',
  '--color-secondary': 'hsl(345deg 100% 50%)',
};

export const DARK_COLORS = {
  '--color-text': 'hsl(0deg 0% 100%)',
  '--color-background': 'hsl(230deg 20% 8%)',
  '--color-primary': 'hsl(50deg 100% 50%)',
  '--color-secondary': 'hsl(210deg 100% 70%)',
};
```

在树根里面 `layout.js`,我适用目前适用的主题对象:

```jsx
// src/app/layout.js

async function RootLayout({ children }) {
  const savedTheme = (await cookies()).get('color-theme');
  const theme = savedTheme?.value || 'light';

  const themeColors = theme === 'light'
    ? LIGHT_COLORS
    : DARK_COLORS;

  return (
    <html
      lang="en"
      data-color-theme={theme}
      style={themeColors}
    >
      {/* Inner content unchanged */}
    </html>
  );
}
```

内部 `DarkLightToggle`,我在主题对象中的密钥/值配对上排列,并覆盖该对象的值。 CSS 变量 :

```jsx
function handleClick() {
  const nextTheme = theme === 'light' ? 'dark' : 'light';

  setTheme(nextTheme);

  Cookie.set('color-theme', nextTheme, {
    expires: 1000,
  });

  const root = document.documentElement;
  const colors = nextTheme === 'light' ? LIGHT_COLORS : DARK_COLORS;

  root.setAttribute('data-color-theme', nextTheme);
  Object.entries(colors).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
}
```

> 使用router.refresh( ) 吗 ?
>
> 几个学生建议了另一种解决方案;而不是编辑根上的样式 HTML 标签,我们可以使用 `router.refresh()`:
>
> ```jsx
> 'use client';
> import React from 'react';
> import { useRouter } from 'next/navigation'
> import { Sun, Moon } from 'react-feather';
> import Cookie from 'js-cookie';
>
> import { LIGHT_COLORS, DARK_COLORS } from '@/constants';
>
> function DarkLightToggle({ initialTheme }) {
>   const [theme, setTheme] = React.useState(initialTheme);
>   const router = useRouter();
>
>   function handleClick() {
>     const nextTheme = theme === 'light' ? 'dark' : 'light';
>
>     // Update the state variable.
>     // This causes the Sun/Moon icon to flip.
>     setTheme(nextTheme);
>
>     // Write the cookie for future visits
>     Cookie.set('color-theme', nextTheme, {
>       expires: 1000,
>     });
>
>     router.refresh();
>   }
>
>   // ✂️ The rest unchanged
> }
> ```
>
> `router.refresh()` 向服务器请求为当前路由重新发送所有服务器组件。 我们更新后再打电话 `color-theme` cookie,服务器以更新的颜色生成标记.
>
> **Unfortunately, this approach produces a significantly worse user experience.** 我建议不要这样
>
> 我们的目标应该是当用户点击暗/光切换时,颜色应立即更新. 为了感觉瞬间,必须在100毫秒内发生. 在这么长的时间里 根本没法做服务器的往返
>
> 我决定测试,发现它花了 **around 400ms on average.** 当我把网络连接推向3G速度时 有时需要 **over a second.** 😬
>
> 这是欺骗,因为如果你测试 它在当地的主机, *feels* 快速,因为服务器和浏览器在同一台机器上. 但在制作中,当服务器距离数百公里或数千公里时,则是一个不同的故事.
>
> 我认识到我的解决方案——编辑 HTML 标签——感觉相当混乱,但这种混乱的方法只需要3或4毫秒. 我宁愿把用户的经验放在优先位置.
>
> 你可以更多地了解 `useRouter` 钩子 [Next.js docs](https://nextjs.org/docs/app/api-reference/functions/use-router).
