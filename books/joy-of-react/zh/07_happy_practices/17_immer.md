# Immer 为什么有用

React 状态应该被视为只读数据。无论状态来自 `useState` 还是 `useReducer`，更新对象或数组都意味着生成一个新值，而不是修改当前值。

浅层更新通常很直观。对于深层嵌套更新，则需要复制发生变化的每一层，同时保留未变化数据的引用。

以日历数据为例：

```js
const events = [
  {
    id: 'focus-time',
    title: 'Focus time',
    metadata: {
      notes: 'Draft the project plan',
      invitees: [],
    },
  },
  {
    id: 'team-meeting',
    title: 'Team meeting',
    metadata: {
      notes: 'Weekly project review',
      invitees: [
        {
          name: 'Gerarda',
          email: 'gerarda@example.com',
        },
        {
          name: 'Denis',
          email: 'denis@example.com',
        },
      ],
    },
  },
];
```

任务是从某个事件中移除一位受邀者，同时不修改 `events`、其中任意事件对象、任意 metadata 对象或 invitees 数组。

## 手动不可变解法

```js
function removeInvitee(
  currentEvents,
  eventId,
  email
) {
  return currentEvents.map((event) => {
    if (event.id !== eventId) {
      return event;
    }

    const nextInvitees =
      event.metadata.invitees.filter(
        (invitee) => invitee.email !== email
      );

    if (
      nextInvitees.length ===
      event.metadata.invitees.length
    ) {
      return event;
    }

    return {
      ...event,
      metadata: {
        ...event.metadata,
        invitees: nextInvitees,
      },
    };
  });
}

const nextEvents = removeInvitee(
  events,
  'team-meeting',
  'gerarda@example.com'
);
```

外层数组、发生变化的事件、metadata 和 invitees 数组都会获得新引用。未修改的事件则被复用：

```js
console.assert(nextEvents !== events);
console.assert(nextEvents[0] === events[0]);
console.assert(nextEvents[1] !== events[1]);
console.assert(
  nextEvents[1].metadata !== events[1].metadata
);
```

这就是**结构共享**：只复制从根节点到变化值的路径，其他部分全部复用。

直接修改的代码更短，但不能用于 React 状态：

```js
// Do not do this to an object held in React state.
events[1].metadata.invitees.splice(0, 1);
```

困难之处不在业务规则本身，而在于需要手动维护每一层的不可变引用。[Immer](https://immerjs.github.io/immer/) 会提供一个可以使用常规可变 JavaScript 操作编辑的临时 draft，然后通过结构共享生成不可变的下一状态。
