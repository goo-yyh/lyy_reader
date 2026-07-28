# Why Immer Helps

React state should be treated as read-only. Whether state comes from `useState` or `useReducer`, updating an object or array means producing a new value rather than mutating the current one.

Shallow updates are straightforward. Deeply nested updates require copying every changed level while preserving references to unchanged data.

Consider calendar data:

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

The task is to remove one invitee from one event without mutating `events`, either event object, either metadata object, or the invitees array.

## Manual immutable solution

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

The outer array, changed event, changed metadata, and changed invitees array all receive new references. The untouched event is reused:

```js
console.assert(nextEvents !== events);
console.assert(nextEvents[0] === events[0]);
console.assert(nextEvents[1] !== events[1]);
console.assert(
  nextEvents[1].metadata !== events[1].metadata
);
```

This is **structural sharing**: copy the path to the changed value and reuse everything else.

Direct mutation is shorter but invalid for React state:

```js
// Do not do this to an object held in React state.
events[1].metadata.invitees.splice(0, 1);
```

The difficulty is not the business rule; it is manually maintaining immutable references at every level. [Immer](https://immerjs.github.io/immer/) provides a temporary draft that can be edited with familiar mutable JavaScript operations, then produces an immutable next state with structural sharing.
