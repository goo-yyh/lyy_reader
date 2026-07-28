# 共享布局

Source: https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/04-layout-id

Vercel仪表板有一部有趣的导航动画:

当我在不同的导航链上徘徊时,一个灰色的盒子在它们后面,沿着光标。

我从头到尾创造了这种效果 我可以告诉你,这是一个 *ton* 麻烦。 幸运的是 *much* 更方便的动作。 在此课中,我们将看看如何再现这种效果.

**Let's do things a bit differently for this lesson.** 我们从功能性(但并不完全)执行开始. 我稍后会告诉你它是如何运作的, 但首先,我要你做一些实验 自己。

**Here's the code.** 花5分钟戳它, 看看能不能找出它的工作原理。 绕过每个导航器

你的任务是看能不能理解代码 找出如何将代码转化为现实 DOM。使用演示台的“元素”面板来帮助您挖掘正在发生的事情。

**Also:** 这个方法有微妙的视觉问题. 你能发现吗?

好吧,现在你花了几分钟 来探索这个执行,让我们谈谈它。

视频摘要

> 这是另一个必须观看的视频
>
> 这段视频将难以总结,因为它涉及到许多编舞和视觉解释中的修饰. 提供这个摘要是为了提醒你,视频覆盖的内容,而不是作为视频的替代.

这个演示涉及一些诡计。 事情并不像现在这样

幻觉是,我们有一个单一的背景矩,沿着光标从项目到项目之间滑动。 但是,当我们看代码的时候,我们开始意识到,事情并没有真正增加。

我们累坏了 `LINKS` 数组,创建一个 `<li>` 每一个。 这意味着我们有3个列表项目,有3个锚标记,还有3个有条件的 `<motion.div>` 元素。

通过应用a `layoutId` 我们告诉Motion,我们想创建 *illusion* ,而实际上有几种个别要素。 我们这样做,让每个运动部件都一样 `layoutId` 数值。

要真正看到发生了什么, 我们可以对每个背景元素应用不同的背景颜色:

在API方面, `layoutId` prop接受一个字符串. 一般来说,我们不想用硬码来编码;否则,如果同时存在多个组件实例,事情可能无法预料.

相反,我们应该使用 `React.useId()` 为每个实例创建唯一ID的钩子 :

```jsx
function Navigation() {
  const [hoveredNavItem, setHoveredNavItem] = React.useState(null);
  const id = React.useId();

  return (
    <nav onMouseLeave={() => setHoveredNavItem(null)}>
      <ul>
        {LINKS.map(({ slug, label, href }) => (
          <li key={slug}>
            {hoveredNavItem === slug && (
              <motion.div
                layoutId={id}
                className="hovered-backdrop"
              />
            )}

            <a
              href={href}
              onMouseEnter={() => setHoveredNavItem(slug)}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
```

上面,我提到这个办法有一个微妙的视觉问题。 问题在于圆角在某些过渡期间会有些扭曲.

这个效果比较明显 如果我们启动 `border-radius`:

这是另一个不幸的副作用 使用 CSS 规模转换。 “整合”一词比“Usage”长,因此背景矩形在它们之间移动时需要增加/缩小。 它最终会伸展或压扁矩形,这影响了所感知的边界半径.

运动确实知道如何解决这个问题,但我们需要明确地告诉它边界半径. 我们可以这样做:

```jsx
{hoveredNavItem === slug && (
  <motion.div
    layoutId={id}
    className="hovered-backdrop"
    animate={{
      borderRadius: 32,
    }}
  />
)}
```

这解决了我们的问题,但它引入了一个新的问题:我们创造了一个“进入动画”,其中元素动画从默认边界半径到32px:

我们可以通过禁用输入动画来解决这个问题:

```jsx
{hoveredNavItem === slug && (
  <motion.div
    layoutId={id}
    className="hovered-backdrop"
    initial={false}
    animate={{
      borderRadius: 32,
    }}
  />
)}
```

也有一个比较简单的方法,我们可以设定 `initial` 直接值 :

```jsx
{hoveredNavItem === slug && (
  <motion.div
    layoutId={id}
    className="hovered-backdrop"
    initial={{
      borderRadius: 32,
    }}
  />
)}
```

这解决了问题,但怎么解决?

它使用一个熟悉的技巧: 它动态更新 `border-radius` 属性为 *inverse* 它看起来是什么。 基本上,它通过采取相反的做法,消除了拉伸/挤压的角落。

现在,动态改变 `border-radius` 每个框架都比改变要贵一点 `transform`,这是 *super* 优化了 我猜这就是为什么我们需要 明确选择进入这种行为。 *could* 读取 `border-radius` 价值直接来自元素, 但最后它可能会做 昂贵和不必要的边线调整。

这段录像中最后的报导是共同的“gotcha”, 有时,分层是错的, 而我们共享的元素会出现在它应该落后的东西面前。

注意,当光标移动到"Usage"时,金色框似乎覆盖了"Home"一词:

因为我们三个都这样 `<li>` 兄弟姐妹们处于同样的"收集水平". 因此,层层的划分取决于 DOM 秩序。 秩序。 一号 `<li>` 将会在二号后面,二号将会在三号后面。

为了解决这个问题,我们需要动态地改变 `z-index` 属性,使当前覆盖的元素退一步,然后坐 *behind* 他们的兄弟姐妹。

我们是这样做的:

```jsx
<li
  key={slug}
  style={{
    zIndex: hoveredNavItem === slug ? 1 : 2,
  }}
>
  {/* Stuff here is unchanged */}
</li>
```

共享的布局过渡很棘手,需要一些时间才能真正地构建出一种直觉来说明它们是如何工作的,以及如何有效利用它们. 但它们在动画方面确实打开了很多门,否则不会付诸实施.

> 视频跳过 。

这个技术被称为“共享布局动画”,您可以在 Motion Docs 中学到更多:

- 共享布局动画

还有 如果你不知道为什么 `z-index` 你也许想看看我的博客文章, [“What the Heck, z-index??”](https://www.joshwcomeau.com/css/stacking-contexts/).

这是最后的游乐场 从视频:

```html
import React from 'react';
import { motion } from 'motion/react';

function Navigation() {
  const [hoveredNavItem, setHoveredNavItem] =
    React.useState(null);

  const id = React.useId();

  return (
    <nav
      onMouseLeave={() => setHoveredNavItem(null)}
    >
      <ul>
        {LINKS.map(({ slug, label, bg, href }) => (
          <li
            key={slug}
            style={{
              zIndex:
                hoveredNavItem === slug ? 1 : 2,
            }}
          >
            {hoveredNavItem === slug && (
              <motion.div
                layoutId={id}
                className="hovered-backdrop"
                initial={{
                  borderRadius: 8,
                }}
                style={{
                  backgroundColor: bg,
                }}
              />
            )}

            <a
              href={href}
              onMouseEnter={() =>
                setHoveredNavItem(slug)
              }
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const LINKS = [
  {
    slug: 'home',
    label: 'Home',
    href: '/',
    bg: 'hsl(250deg 100% 45%)',
  },
  {
    slug: 'usage',
    label: 'Usage',
    href: '/usage',
    bg: 'hsl(50deg 100% 35%)',
  },
  {
    slug: 'integrations',
    label: 'Integrations',
    href: '/integrations',
    bg: 'hsl(350deg 100% 40%)',
  },
];

export default Navigation;
```
