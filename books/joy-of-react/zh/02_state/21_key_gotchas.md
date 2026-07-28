# Key 的常见陷阱

上一课介绍了原始数据没有“内置” ID 时的常用方案：创建数据时生成一个唯一值并把它附加到数据上；之后遍历数据时，再把这个值用作 key。

你可能会想，既然还有更简单的写法，为什么要这么麻烦？

例如，可以使用数组索引作为 key：

```jsx
<button>
  {stickers.map((sticker, index) => (
    <img
      key={index}
    />
  ))}
</button>
```

也可以把 `stickers.length` 当作递增计数器：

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

这两种方案在**当前这个特定场景**中都能工作，却不能适用于**所有场景**。在其他情况下，它们可能造成严重的性能问题，甚至引发令人费解的界面 Bug。

下面分析两个会暴露这些问题的场景：一个是允许右键删除贴纸的变体，另一个是“受邀者名单”应用。

先快速总结结论：

- 把数组索引用作 key 的问题在于，删除项目或重新排序后，索引会发生变化。例如删除数组第一项时，React 实际上会删除与最后一项关联的 DOM 节点，再逐一更新其他 DOM 节点，产生大量额外工作。
- 把 `stickers.length` 用作 ID 的问题在于，只要允许删除项目，新添加的数据就可能得到一个已经存在的 key。

React 使用 key 在同级列表中唯一标识元素，并据此对应相关 DOM 节点。如果告诉 React 某个节点由 `0` 或 `1` 标识，React 每次渲染时就会更新**由该 key 对应的特定节点**，让它匹配当前界面。

下面两张图分别展示了数组索引错位和重复 ID 的结果：

![使用数组索引作为 key 时，最后一个 DOM 项被删除，其余贴纸依次更新](../../images/02_state_21_01_diagram_from_figma_showing_what_happens_when_we_use_array_indexes_as_keys_the_fi.png)

![六张贴纸的 ID 为 0、1、2、3、4、4，其中第一张仙人掌贴纸已被删除](../../images/02_state_21_02_diagram_from_figma_showing_6_stickers_with_id_0_1_2_3_4_4_the_first_sticker_the.png)

下面的“受邀者名单”代码进一步展示了数组索引作为 key 时的问题。代码注释还说明了为聚焦本问题而省略的表单结构：

```jsx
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

> 什么时候可以打破规则？
>
> 本课展示了把数组索引用作 `key` 可能造成的问题。按照上一课的方案，为每项数据生成随机且稳定的唯一值，就能避开这些问题。
>
> 但是否**永远**都必须这样做？数组索引有没有安全适用的场景？
>
> 从技术上讲，如果项目顺序百分之百保持不变，使用数组索引作为 key 是安全的。只要项目永远不会改变位置，就不会发生问题。
>
> **但关键在于：顺序什么时候会变化，并不总是显而易见。** 许多操作都可能造成问题，包括但不限于：
>
> - 删除项目。
> - 在数组开头或中间添加新项目。
> - 改变项目排序方式，例如从升序改为降序。
> - 过滤项目，以显示或隐藏某些元素。
>
> 作者也曾误以为某些场景可以安全使用数组索引，最后却发现判断错了。
>
> 在充分掌握这些机制后，如果百分之百确定不会出问题，偶尔可以为了简便使用数组索引作为 key。
>
> 在达到这种熟练程度之前，建议始终多花几分钟，为数组中的每个元素生成真正唯一且稳定的值。前期虽然多做一点工作，却能避免后续大量困惑。
