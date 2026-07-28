# 找到的密钥

Source: https://courses.joshwcomeau.com/joy-of-react/02-state/07.01-key-gotchas

视频摘要

在上一节课中,我分享了针对我们的数据没有“内置”ID的情况的解决方案:当数据首次创建时,我产生独特的价值,并附在数据上。 然后,当我浏览数据时, 我可以用这个值作为关键。

不过,你可能会想:如果有更简单的解决方案,我为什么要经历这些麻烦?

例如,我可以使用数组索引作为关键:

```jsx
<button>
  {stickers.map((sticker, index) => (
    <img
      key={index}
    />
  ))}
</button>
```

或者,也许我可以使用 一个增加的计数器,与 `stickers.length`:

```jsx
<button
  onClick={(event) => {
    const stickerData = getSticker();
    const newSticker = {
      ...stickerData,
      x: event.clientX,
      y: event.clientY,
      id: stickers.length
    };
  }}
>
```

这两种解决办法都将在以下领域发挥作用: *this* 但是他们不会在 *every* 案例。 在其他情况下,这两种备选办法将产生重大的绩效问题。 它们甚至会导致令人困惑,难以理解的UIbugs.

在这部影片中,我们探索了两种情景,这两种解决方案都会产生问题. 首先,我们在“Sticker”的例子上看到一个细微的变体,我可以用右键点击删除标签:

我们还审查“邀请名单”申请:

不幸的是,很难对这两种情景的问题进行充分总结;我强烈建议观看(或重新观看)这段视频,看看问题到底是什么.

快速总结一下:

- 使用数组索引作为关键的问题在于我们永远不能删除或重新排序索引. 举例来说,如果删除数组中的第一个项目, React 将实际删除 DOM 与
  
  最后一个
  
  项,然后必须在所有其他项上做大量的工作 DOM 节点。
- 使用的问题
  
  标签。长度
  
  如果项目可以删除,则会导致重复键。

关键是如何 React 唯一识别每个 DOM 节点。 如果我们告诉 React 给定的 DOM 节点由 `0` 或 `1`, React 将更改 *that specific DOM node* 以匹配当前用户界面。

以下是影片中的图片图:

![Diagram from Figma showing what happens when we use array indexes as keys. The final item is deleted, and each sticker is updated](../../images/02_state_21_01_diagram_from_figma_showing_what_happens_when_we_use_array_indexes_as_keys_the_fi.png)

![Diagram from Figma showing 6 stickers with ID 0, 1, 2, 3, 4, 4. The first sticker, the cactus, is opaque, signifying that it's been deleted](../../images/02_state_21_02_diagram_from_figma_showing_6_stickers_with_id_0_1_2_3_4_4_the_first_sticker_the.png)

> 视频跳过 。

以下是以上影片中的两个沙盒,

**Removable stickers:**

**Invitee List:**

```html
import React from 'react';

function App() {
  const [invitees, setInvitees] = React.useState([
    'J. Jonah Jameson',
    'Mary Jane',
    'Aunt May',
  ]);

  // NOTE: This form is incomplete. It should have:
  // • A <label> for each input
  // • A <form> tag, with submission behaviour
  //
  // I'm omitting them here because they're not
  // relevant to the problem at hand. Please don't
  // use this markup as a template for anything real 😅

  return (
    <>
      <h1>Invitees</h1>
      <ul>
        {invitees.map((item, index) => (
          <li key={index}>
            <input
              // the `defaultValue` attribute
              // allows us to initialize the input
              // to a particular value, without
              // binding the input to it. This
              // will produce an *uncontrolled*
              // input.
              defaultValue={invitees[index]}
            />
            <button
              onClick={() => {
                const nextInvitees = [...invitees];
                nextInvitees.splice(index, 1);
                
                setInvitees(nextInvitees);
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
```

> 制定规则
>
> 在这个教训中,我们看到一些实例,说明如何利用阵列指数作为 `key` 会导致麻烦。 我在录像结尾提到,你可以遵循我在前一次课中分享的“随机产生价值”策略,避免所有这些问题。
>
> 但是,我们是否 *always* 需要这样吗? 或者有时使用数组索引作为密钥是肯定的?
>
> *Technically*,如果顺序保持100%的一致性,则可以将数组索引作为键。 如果物品永远不变位置,就不会有任何问题.
>
> **But here's the thing: it's not always obvious when the order changes.** 还有 *lots* 造成问题的局势。 以下是一份不完整的清单:
>
> - 删除项目 。
> - 在数组的起始/中间添加新项目 。
> - 改变项目排序方式( 例如升序)
>
>   →
>
>   下降).
> - 过滤项目以显示/隐藏某些元素。
>
> 曾经有我 *thought* 以数组索引为键是安全的,我发现错了。
>
> 最终,我到达了一个点 我得到了真正的舒适 与这些东西, *these* 我有时会把数组索引作为关键, 当我100%相信它不会引起任何问题(我觉得有点懒惰)。
>
> 但是,直到你达到舒适的程度, 我建议 *always* 以正确的方式进行工作,为阵列中的每个元素生成一个真正独特的值。 更前期工作,但可以避免 *lot* 混乱的路上。
