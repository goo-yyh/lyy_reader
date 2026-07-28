# 下一个禁用动议

Source: https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/05.01-disabling-in-next-js

我在上一节课中提到, 包装这个 `<MotionConfig>` 环绕 *entirety* 我们的 React ,以确保所有 `motion` 要素尊重“降温动议”的偏好:

```jsx
import React from 'react';
import { MotionConfig } from 'motion/react';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      {/* The entire application here */}
    </MotionConfig>
  );
}

export default App;
```

这适用于像Parcel这样的客户端构建工具,但如何在Parcel的环境下工作。 Next.js我们没有 `App.js` 下一个。

我们最接近的东西 `App` 组件是根布局, 以 `/src/app/layout.js`。这是我最初的尝试 一个解决方案:

```jsx
// /src/app/layout.js
import React from 'react';
import { MotionConfig } from 'motion/react';

function RootLayout({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <html lang="en">
        <body>
          {children}
        </body>
      </html>
    </MotionConfig>
  );
}

export default RootLayout;
```

如果我们这样做,我们会得到一个错误:

你在输入一个需要使用效果的组件. 它只在客户端组件中工作,但是其父母都没有被标记为"使用客户端",因此默认它们是服务器组件.

我们没有用 `useEffect` 任何地方,不过 `MotionConfig` 当然 可惜的是,"运动"的维护者们没有加上 `"use client"` 指示。

这很常见;许多第三方图书馆尚未更新,无法与 React 服务器组件.

> 2026年最新情况
>
> 自从我第一次创造这个教训以来,运动 *has* 添加 `"use client"` 指令! 不幸的是,这还没有解决我们的问题。 我们现在遇到了一个新的相关问题:
>
> 错误:目前不支持在客户端边界中使用"export *". 请使用命名导出 。
>
> 这一问题与下文所述的同一根源以及同样的解决办法相同。

**So, how should we fix this?** 花点时间考虑一下问题 我们将探索以下可能的解决方案.

最简单的是添加 `"use client"` 给我们的指示 `layout.js` 文件 :

```jsx
// /src/app/layout.js
"use client";

import React from 'react';
import { MotionConfig } from 'motion/react';

function RootLayout({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <html lang="en">
        <body>
          {children}
        </body>
      </html>
    </MotionConfig>
  );
}

export default RootLayout;
```

这样做是因为将一个组件标为客户端组件会影响 *all components imported* 根据那个文件。 它的作用是治疗 `MotionConfig` 作为客户组成部分,无论是否包括 `"use client"` 不管有没有指示

但这不是一个 *great* 解决方案。 在真正的应用中,我们的根布局可能有很多我们不需要包含的东西 JS 捆绑! 此外, 我们通常想要使用此文件中的元数据 API来设置元标记, 而我们不能使用客户端组件中的元数据 API 。

相反,如果我们创建一个 *client wrapper component*举例来说:

```jsx
// src/components/RespectMotionPreferences.js
'use client';

import React from 'react';
import { MotionConfig } from 'motion/react';

function RespectMotionPreferences({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
    </MotionConfig>
  );
}

export default RespectMotionPreferences;
```

我创建了一个小部分,有1个工作: `MotionConfig` 组件,锁定在 `reducedMotion` 道具和设置 `"use client"` 指令。

然后我们用这个部件代替 `MotionConfig`:

```jsx
// /src/app/layout.js
import React from 'react';

import RespectMotionPreferences from '@/components/RespectMotionPreferences';

function RootLayout({ children }) {
  return (
    <RespectMotionPreferences>
      <html lang="en">
        <body>
          {children}
        </body>
      </html>
    </RespectMotionPreferences>
  );
}

export default RootLayout;
```

有了这个办法, `layout.js` 仍然是服务器组件。 我们进口 `RespectMotionPreferences`,客户端组件,并通过所有用户界面 `children` 螺旋桨。

基本上,我们做的 与我们在 [“Server Components and styled-components” exercise](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/03.04-client-components-exercises)。我们创建一个新的客户端组件,将需要客户端的代码块包起来 React那样我们就能减少 客户端必须运行的东西数量

正如我在模块6中所提到的,要习惯“......React 服务器组件(Server Consults)范式, 直觉随习而来. ❤️
