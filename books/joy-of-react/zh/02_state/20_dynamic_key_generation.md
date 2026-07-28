# 动态密钥生成

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/07-key-generation

在最后一个模块中,我们了解到 [React keys](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/06.02-keys)。当浏览数据时 `.map`,我们需要给每个 React 元素一个独特的 `key` 属性 React 知道哪个 DOM 操作可以触发 。

在早先的例子中,我们的数据很方便地为每个项目带来了独特的符号,我们能够使用这些符号:

```jsx
const inventory = [
  {
    id: 'abc123',
    name: 'Soft-boiled egg press',
  },
  {
    id: 'def456',
    name: 'Hello Kitty toothbrush',
  },
];

// We can use the `id` field in our iterations:
inventory.map(item => (
  <ShopItem key={item.id} item={item} />
));
```

但是如果我们的数据没有 *have* 独具一格的标志 我们可以使用?

事实上,这是开发者最常见的问题之一. React *needs* 每件物品都有独特的价值 但我们并不总是有的!

举个例子吧

## 贴纸!

在下面的沙盒中,可以点击生成随机化的标签:

核心逻辑已经完成,但我们在控制台得到一个关键警告! 师曰修.

我会仔细研究这个代码是如何工作的,我们如何解决这个问题, 但我鼓励你花几分钟时间自己去修补, 看看你们能否理解发生了什么, 并想出任何解决办法。

**The goal is to fix the key warning by dynamically generating the keys for each sticker.**

```html
import React from 'react';

import styles from './StickerPad.module.css';
import { getSticker } from './Stickers.data';

function StickerPad() {
  const [stickers, setStickers] = React.useState([]);

  return (
    <button
      className={styles.wrapper}
      onClick={(event) => {
        const stickerData = getSticker();
        const newSticker = {
          ...stickerData,
          x: event.clientX,
          y: event.clientY,
        };

        const nextStickers = [...stickers, newSticker];
        setStickers(nextStickers);
      }}
    >
      {stickers.map((sticker) => (
        <img
          className={styles.sticker}
          src={sticker.src}
          alt={sticker.alt}
          style={{
            left: sticker.x,
            top: sticker.y,
            width: sticker.width,
            height: sticker.height,
          }}
        />
      ))}
    </button>
  );
}

export default StickerPad;
```

**This code is pretty complex.** 让我们谈谈这个问题,看看我们如何解决关键警告:

视频摘要

- 首先,我们来看看代码是如何工作的:
  
  - 点击视图端口拉出一个随机的“粘贴器”对象,添加用户的 X/Y 光标位置,并将其推入
    
    贴纸
    
    状态阵列(使用散开操作符防止突变).
  - 我们制作各种贴纸,指定
    
    <img>
    
    每个标记,并应用标签对象的数据。
- 我们没有设置任何类型的
  
  键
  
  属性还不清楚 如果我们尝试使用
  
  曲线
  
  ,我们会遇到重复,因为我们只有有限的贴纸形状,用户可以添加无限贴纸.
- 即使我们试图创建一个"聚合"键,结合我们所有的数据,它仍然不能保证足够! 用户可以将多个贴纸放在完全相同的位置.
- 如果我们设置 键等于
  
  数学随机( )
  
  好吧,这解决了警告, 但这是一个非常糟糕的主意。
  
  - 每次我们添加新的贴纸, 我们的组件会重新发回, 运行所有这些代码。 这意味着,在每个渲染物上,我们的每个贴纸图像都得到全新的钥匙(因为
    
    数学随机( )
    
    每次生成不同的数字!)
  - 何时 React 看到一个东西的关键变化,
    
    它假设这是一个全新的项目!
    
    即使所有财产都完全一样 React 用推土机将元素推平 并创建一个全新的元素
  - 这意味着,如果我们有10个贴纸 在我们的阵列,我们加一个11, React 删除10张图像并创建11张图像,而不是创建单一的图像,而不会触碰没有改变的10张图像.
  - 与 DOM 是我们最慢的动作之一 JavaScript我们
    
    痷
    
    想要把它减到最小
- 给每个贴纸贴一个随机值的核心想法是好的,但当我们...
  
  重新指派
  
  每一个渲染值。
- 反之,如果我们在贴纸被创建时,在
  
  点击
  
  管理者?

```jsx
<button
  className={styles.wrapper}
  onClick={(event) => {
    const stickerData = getSticker();
    const newSticker = {
      ...stickerData,
      x: event.clientX,
      y: event.clientY,
      // Generate the random number on click, not during render!
      id: Math.random(),
    };

    const nextStickers = [...stickers, newSticker];
    setStickers(nextStickers);
  }}
>
```

- 有了这个方法,我们不会重新生成 每一个渲染的ID。 这样效果好得多!
- 有很多方法可以创建独特的标识符. 况乎.
  
  数学随机( )
  
  ,我们也可以使用
  
  密码.randomUID ()
  
  ,它会产生更长和α数字的随机值。

> 视频跳过 。

这是录像的最后密码:

```jsx
function StickerPad() {
  const [stickers, setStickers] = React.useState([]);

  return (
    <button
      className={styles.wrapper}
      onClick={(event) => {
        const stickerData = getSticker();
        const newSticker = {
          ...stickerData,
          x: event.clientX,
          y: event.clientY,
          // Come up with a unique value for this sticker.
          id: crypto.randomUUID(),
        };

        const nextStickers = [...stickers, newSticker];
        setStickers(nextStickers);
      }}
    >
      {stickers.map((sticker) => (
        <img
          // Use that previously-created unique value
          // for the key:
          key={sticker.id}
          className={styles.sticker}
          src={sticker.src}
          alt={sticker.alt}
          style={{
            left: sticker.x,
            top: sticker.y,
            width: sticker.width,
            height: sticker.height,
          }}
        />
      ))}
    </button>
  );
}
```

> 又解决了?
>
> 如果你给这个问题一个机会, 这很可能是你想出了一个不同的解决方案。 你的解决办法可能比我想到的简单得多!
>
> 结果,许多看似简单的解决方案在某些情况下有相当大的缺点:它们会导致性能问题,或者微弱的UIbug.
>
> 在接下来的课中,我们将探索两个共同的替代解决方案, 并确切地看这些风险是什么。
