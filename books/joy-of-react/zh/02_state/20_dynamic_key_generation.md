# 动态生成 Key

上一模块介绍了 [React key](../01_fundamentals/22_keys.md)。使用 `.map` 遍历数据时，需要为每个 React 元素提供唯一的 `key`，帮助 React 判断两次渲染之间应执行哪些 DOM 操作。

在之前的示例中，每项数据恰好都有唯一标识，可以直接使用：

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

如果数据本身**没有**可用的唯一标识，该怎么办？

这是开发者最常遇到的问题之一。React 要求每一项都有唯一值，但原始数据并不总会提供它。

下面通过一个示例来研究这个问题。

## 贴纸

这个组件会在用户点击的位置添加随机贴纸。

核心逻辑已经完成，但控制台会显示缺少 `key` 的警告。请先阅读代码，尝试理解它的工作方式，并思考可能的解决方案。

**目标是动态为每张贴纸生成 key，从而消除控制台警告。**

```jsx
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

这段代码比较复杂，下面逐步分析它，并解决 `key` 警告：

- 首先了解代码的工作过程：

  - 用户在视口中点击时，代码获取一个随机的“贴纸”对象，加上光标的 X/Y 坐标，再使用展开语法把它追加到 `stickers` 状态数组中，避免修改原数组。
  - 接着遍历贴纸数组，为每一项渲染一个 `<img>` 标签，并应用贴纸对象中的数据。
- 代码还没有设置任何 `key`，而且应该使用什么值并不明显。如果使用 `src`，就会遇到重复值：贴纸图形的数量有限，但用户可以添加任意多张贴纸。
- 即使把已有数据组合成一个“复合” key，也无法保证唯一，因为用户可以在完全相同的位置放置多张相同贴纸。
- 如果把 `key` 设为 `Math.random()`，虽然警告会消失，却是非常糟糕的做法。

  - 每次添加贴纸都会让组件重新渲染，并再次运行全部代码。如果在渲染期间调用 `Math.random()`，每次渲染时，每张贴纸都会得到全新的 key。
  - React 发现某项的 key 发生变化时，会把它视为全新项目。即使所有属性完全相同，React 也会移除原元素，再从头创建一个新元素。
  - 假设数组中已有 10 张贴纸，再添加第 11 张时，React 会删除 10 张旧图像并创建 11 张新图像，而不是只创建新增的一张并保留其余 10 张。
  - 操作 DOM 是 JavaScript 中开销最大的工作之一，应尽量减少。
- 为每张贴纸分配随机值这个思路本身没有问题，问题在于每次渲染都重新分配。
- 更好的做法，是在贴纸创建时，也就是 `onClick` 处理函数中生成随机 ID：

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

- 这样就不会在每次渲染时重新生成 ID，效果要好得多。
- 创建唯一标识符的方法有很多。除了 `Math.random()`，还可以使用 `crypto.randomUUID()`，它会生成更长的字母数字随机值。

最终代码如下：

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

> 使用了其他解法？
>
> 如果你尝试过这个问题，很可能想出了不同的方案，甚至看起来比这里的解答简单得多。
>
> 许多貌似更简单的方案在特定场景中都有明显缺点，可能造成性能问题或难以理解的界面故障。
>
> 下一课会深入分析两种常见替代方案，说明它们具体存在哪些风险。
