# 挑战：复选框范围选择

构建一组保留普通原生行为、同时增加 Shift 点击范围选择的复选框。这取代了脆弱的点击拖动设计，因为后者会干扰焦点、标签、文本选择、触摸和预期的复选框事件。

## 验收标准

- 根据数据渲染选项，每项都有稳定 key 和唯一输入 ID。
- 所有复选框都由 React 状态控制。
- 普通点击、触摸和 Space 通过 `onChange` 切换单个复选框。
- Shift 点击会选择从上一个锚点到当前复选框的闭区间。
- 区间内每个复选框都采用当前复选框的新值；混合区间不会不可预测地逐项反转。
- 使用 fieldset 和 legend，不要移除原生输入行为。

## 提示

1. 把选中值保存在以选项值为键的对象中。
2. 用 ref 保存最近一次修改的索引；修改它不需要触发渲染。
3. Shift 点击时复制当前对象，把锚点与目标之间每个索引都赋为目标的 `checked` 值。

## 参考实现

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

## 边界情况与测试

分别从上到下和从下到上选择。先制造一个混合区间，再 Shift 点击未选中的目标，确认整个区间都变成未选中。创建两个组件实例，确认 ID 不冲突。完全不用鼠标，只用 Tab 和 Space，确认每个原生复选框仍然可用。

部分触摸和键盘用户无法调用 Shift 点击，所以单项切换必须始终高效。如果批量选择是核心任务，应增加明确的“全选”“清除”或分组操作，而不能只依赖隐藏的修饰键手势。
