# 特莱洛克隆

Source: https://courses.joshwcomeau.com/joy-of-react/bonus-job-hunting-kit/05.08-trello

在这项挑战中,你会加入“拖拉机”功能来创建类似Trello的UI:

Trello的拖拖拉拉执行是十分复杂的。 要让这个挑战 少一点不可能, 你不必担心放弃牌 *between* 其他的卡片。 上面GIF中的通知,投放的牌总是添加到 *end* 栏目。

## 困难

这个问题对我来说又有点困难了 这种问题所需的状态相当复杂,很容易丢失/不堪重负.

我没有 *think* 这个问题需要超出我们课程范围的一切 相当于课程中的一种外加硬性锻炼.

## 规则

- 不允许使用任何拖放库.
- 你可以上网浏览你想要的任何东西, 包括从头开始执行拖放的方法。
- 你可以用来
  
  燃烧
  
  它被预先安装在这个游乐场。
- 你不必为这个挑战担心触摸屏的支持.

## 游戏场

> 提示
>
> 即使我们到达拖拉和下降之前,我们还需要找出如何追踪状态下的牌.
>
> 这是我在尝试中想到的国家结构:
>
> ```jsx
> const [columns, setColumns] = React.useState([
>   {
>     name: 'Upcoming',
>     columnId: 'column-a',
>     cards: [
>       {
>         id: 'a',
>         label: 'Buy cat food',
>       },
>       {
>         id: 'b',
>         label: 'File taxes',
>       },
>     ],
>   },
>   {
>     name: 'Finished',
>     columnId: 'column-b',
>     cards: [
>       {
>         id: 'c',
>         label: 'Buy Amina’s birthday present',
>       },
>       {
>         id: 'd',
>         label: 'Schedule haircut',
>       },
>     ],
>   },
> ]);
> ```
>
> “拖放”互动将拖动的牌从一个阵列移动到另一个阵列。

> 提示
>
> 您需要跟踪当前被拖动的卡片 。 我建议建立一个 `draggingId` 状态变量。

> 提示
>
> 有本地HTML5"Drag and Drop" API,但是我个人并不特别喜欢它,尤其是当与 React.
>
> 相反,我建议利用我们在整个课程中一直从事的活动:
>
> - 移动下
>
>   用于启动拖动进程
> - 移动输入
>
>   以触发将牌从一列移动到另一列
> - 移动时
>
>   执行拖曳

## 我的尝试

> 视频跳过 。

**Clarification:** 在这段视频中,我提到我决定添加 `immer` 作为一个依赖, 不幸的是,你不能增加依赖。 但是,这个游乐场确实伴随着 `immer` 已安装。

我把这些尝试记录下来 之前,我真正想出了 依赖是什么, 因为我第一次解决这个问题。 抱歉弄错了!

> 尝试代码
>

>
> ```jsx
> import React from 'react';
> import { produce } from 'immer';
>
> function App() {
>   const [columns, setColumns] = React.useState([
>     {
>       name: 'Upcoming',
>       columnId: 'column-a',
>       cards: [
>         {
>           id: 'a',
>           label: 'Buy cat food',
>         },
>         {
>           id: 'b',
>           label: 'File taxes',
>         },
>       ],
>     },
>     {
>       name: 'Finished',
>       columnId: 'column-b',
>       cards: [
>         {
>           id: 'c',
>           label: 'Buy Amina’s birthday present',
>         },
>         {
>           id: 'd',
>           label: 'Schedule haircut',
>         },
>       ],
>     },
>   ]);
>   const [draggingId, setDraggingId] = React.useState(null);
>
>   function handleStartDrag(id) {
>     setDraggingId(id);
>   }
>
>   function handleHoverOverColumn(hoveringOverColumnIndex) {
>     if (!draggingId) {
>       return;
>     }
>
>     const { columnId: hoveringOverColumnId } =
>       columns[hoveringOverColumnIndex];
>
>     const draggingFromColumnIndex = columns.findIndex(
>       (column) =>
>         column.cards.some((card) => card.id === draggingId)
>     );
>
>     const draggingFromColumnId =
>       columns[draggingFromColumnIndex].columnId;
>
>     if (draggingFromColumnId === hoveringOverColumnId) {
>       return;
>     }
>
>     const cardIndex = columns[
>       draggingFromColumnIndex
>     ].cards.findIndex((card) => card.id === draggingId);
>
>     const card =
>       columns[draggingFromColumnIndex].cards[cardIndex];
>
>     setColumns(
>       produce(columns, (draftColumns) => {
>         draftColumns[draggingFromColumnIndex].cards.splice(
>           cardIndex,
>           1
>         );
>
>         draftColumns[hoveringOverColumnIndex].cards.push(
>           card
>         );
>       })
>     );
>   }
>
>   return (
>     <main>
>       {columns.map(
>         ({ name, columnId, cards }, columnIndex) => (
>           <section
>             key={columnId}
>             className="column"
>             onMouseEnter={() =>
>               handleHoverOverColumn(columnIndex)
>             }
>             onMouseUp={() => {
>               setDraggingId(null);
>             }}
>           >
>             <header>{name}</header>
>             <div className="cards">
>               {cards.map(({ id, label }) => {
>                 const isDraggingThisCard = id === draggingId;
>                 return (
>                   <button
>                     onMouseDown={() => handleStartDrag(id)}
>                     key={id}
>                     className="card"
>                     style={{
>                       opacity: isDraggingThisCard ? 0.5 : 1,
>                     }}
>                   >
>                     {label}
>                   </button>
>                 );
>               })}
>             </div>
>           </section>
>         )
>       )}
>     </main>
>   );
> }
>
> export default App;
> ```
