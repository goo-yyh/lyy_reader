# 纯元件

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/08.02-pure-components

在最后一课中,我们看到当一个组件的母机重置时,无论它的道具是否发生变化,它都会自动重置.

在较大的应用中,这会导致性能问题. 一个单一的状态改变可能会重新给数十个甚至数百个部件,即使实际上只有一小部分 *need* 以重新调遣。

幸运的是, React 提供可以使用的逃生舱: **the `React.memo` utility.**

是这样的:

```js
function Decoration() {
  return (
    <div className="decoration">
      ⛵️
    </div>
  );
}

const PureDecoration = React.memo(Decoration);

export default PureDecoration;
```

`React.memo` 是让我们知道 React:"嘿,这个组件是纯的! 除非它的道具或状态发生变化,它不需要重新交接. 如果得到同样的道具+状态,它将永远返回完全相同的UI”。

它以一个组成部分作为论据(`Decoration`并增强它,赋予它一个新的超级力量: **it can selectively ignore re-renders that don't affect it.**

当母部件重现时, React 将 *try* 重新交出孩子 `PureDecoration`不过 `PureDecoration` 并说,“我的道具没有改变过,所以这次我不会再放弃。”

这个技术叫做 *memoization*.

它缺少R, 但我们可以把它看成“memo”**r**” 这个想法是 React 将记住前一个快照。 如果道具没有改变 React 将重新使用这种僵硬的快照,而不是经历制造全新的快照的麻烦.

假设我把两个都包起来 `BigCountNumber` 和 `Decoration` 与 `React.memo` 帮手 情况是这样的:

应用

计数器

计数: 0

增加额

大数

道具 : {计 }

纯组件

装饰

纯组件

何时 `count` 改变,我们重新放弃 `Counter`,以及 React 将尝试使两个后代组成。

因为 `BigCountNumber` 带 `count` 作为道具, 由于道具已经改变, `BigCountNumber` 改为重置。 但因为 `Decoration`道具没有改变(因为没有), *original* 取而代之的是快照。

我喜欢假装 `React.memo` 有点像懒摄影师 如请其照五部同本同本异本,则取一照,分五本. 摄影师只有在你的指示改变时 才能拍出新照片

这里有一个直播码版本, 如果你想戳它自己。 每一个记忆部分都有 `console.info` 调用后,您可以在控制台中看到每个组件何时:

```html
import React from 'react';

function Decoration() {
  console.info('Decoration render');
  
  return (
    <div className="decoration">
      ⛵️
    </div>
  );
}

export default React.memo(Decoration);
```

总结如下:

- 唯一的办法 重新交出任何东西 React 通过调用状态制定函数来更新状态变量(如.
  
  设置
  
  ).
- 当一个组件重置时,它会自动重置其所有后代,即使他们的道具都没有改变.
- 我们可以把部件包起来
  
  React. memo.
  
  以优化它,因此它只有在自上次渲染后至少1个道具发生改变时才重新发售.

> 为什么这不是默认行为?
>
> 你可能想知道为什么 `React.memo` 行为不是默认的。 如果我们跳过不需要渲染的组件,我们肯定能提高性能?
>
> 我认为作为开发者,我们往往高估重新发货的花费。 至于我们 `Decoration` 组件,重击是闪电快。 如果一个组件有一堆道具 而不是很多后代, 它实际上可能是 *slower* 以检查道具与重交部件相比是否有变化。
>
> 因此,官方建议是使用 `React.memo` 在试图解决业绩问题时 你不必先发制人地应用它
