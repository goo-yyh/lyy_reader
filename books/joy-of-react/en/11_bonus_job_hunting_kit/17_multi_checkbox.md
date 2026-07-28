# Challenge: Multi-Checkbox Range Selection

Build a checkbox group that preserves ordinary native behavior and adds Shift-click range selection. This replaces a fragile click-and-drag design that interferes with focus, labels, text selection, touch, and expected checkbox events.

## Acceptance criteria

- Render options from data with a stable key and a unique input ID.
- Keep every checkbox controlled by React state.
- Ordinary click, touch, and Space toggle one checkbox through `onChange`.
- Shift-click selects the inclusive range from the previous anchor to the current checkbox.
- Every checkbox in the range receives the current checkbox's new value; mixed ranges do not invert unpredictably.
- Use a fieldset and legend, and do not remove native input behavior.

## Hints

1. Store selected values in an object keyed by option value.
2. Keep the most recently changed index in a ref; changing it should not render.
3. During a Shift-click, copy the current object and assign the target `checked` value to every index between the anchor and target.

## Reference solution

```jsx
import * as React from 'react';

const DAYS = [
  { value: 'monday', label: 'Monday' },
  { value: 'tuesday', label: 'Tuesday' },
  { value: 'wednesday', label: 'Wednesday' },
  { value: 'thursday', label: 'Thursday' },
  { value: 'friday', label: 'Friday' },
];

function MultiCheckbox({ options = DAYS }) {
  const [selected, setSelected] = React.useState({});
  const anchorIndex = React.useRef(null);
  const groupId = React.useId();

  function handleChange(index, event) {
    const checked = event.target.checked;
    const isRangeSelection =
      event.nativeEvent.shiftKey && anchorIndex.current !== null;

    setSelected((current) => {
      const next = { ...current };

      if (isRangeSelection) {
        const start = Math.min(anchorIndex.current, index);
        const end = Math.max(anchorIndex.current, index);

        for (
          let optionIndex = start;
          optionIndex <= end;
          optionIndex += 1
        ) {
          next[options[optionIndex].value] = checked;
        }
      } else {
        next[options[index].value] = checked;
      }

      return next;
    });

    anchorIndex.current = index;
  }

  return (
    <fieldset>
      <legend>Delivery days</legend>
      {options.map((option, index) => {
        const inputId = `${groupId}-${option.value}`;

        return (
          <div key={option.value}>
            <input
              id={inputId}
              type="checkbox"
              checked={Boolean(selected[option.value])}
              onChange={(event) => handleChange(index, event)}
            />
            <label htmlFor={inputId}>{option.label}</label>
          </div>
        );
      })}
    </fieldset>
  );
}

export default MultiCheckbox;
```

## Edge cases and tests

Select from top to bottom and bottom to top. Start with a mixed range, then Shift-click an unchecked target and confirm the whole range becomes unchecked. Recreate the component with two instances and verify IDs do not collide. Use Tab and Space without a mouse and confirm each native checkbox remains usable.

Shift-click is an enhancement that some touch and keyboard users cannot invoke, so individual toggling must remain efficient. If bulk selection is central to the task, add explicit “select all,” “clear,” or group actions rather than relying only on a hidden modifier gesture.
