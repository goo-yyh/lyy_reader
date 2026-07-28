# 练习：滑块

基于原生 [`<input type="range">`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/range) 构建一个可复用的 `Slider`。

起始组件只暴露了 `value` 和 `onChange`：

```jsx
import React from 'react';

import styles from './Slider.module.css';

function Slider({
  label,
  value,
  onChange,
}) {
  const id = React.useId();

  return (
    <div className={styles.wrapper}>
      <label
        htmlFor={id}
        className={styles.label}
      >
        {label}
      </label>
      <input
        id={id}
        type="range"
        value={value}
        onChange={onChange}
        className={styles.slider}
      />
    </div>
  );
}

export default Slider;
```

请重构它，让调用者无需为每个属性都新增组件属性，就能使用原生范围输入框的完整 API。

## 要求

- 将 `min`、`max`、`step`、`name`、`disabled`、`onChange`、`aria-*` 和 `data-*` 等未指定属性转发给输入框。
- 接受可选的 `id`；省略时使用 `useId` 生成。
- 保持标签与输入框之间的关联。
- 即使调用者传入其他 `type`，也始终渲染 `type="range"`。
- 在保留内置 CSS 类的同时，接受额外的 `className`。

请先尝试重构，再阅读解答。

## 解答

```jsx
import React from 'react';

import styles from './Slider.module.css';

function Slider({
  id,
  label,
  className = '',
  ...inputProps
}) {
  const generatedId = React.useId();
  const appliedId = id ?? generatedId;
  const appliedClassName = [
    styles.slider,
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={styles.wrapper}>
      <label
        htmlFor={appliedId}
        className={styles.label}
      >
        {label}
      </label>
      <input
        {...inputProps}
        id={appliedId}
        type="range"
        className={appliedClassName}
      />
    </div>
  );
}

export default Slider;
```

创建 `inputProps` 前会先移除 `id`、`label` 与 `className`，因为组件要自行处理它们。剩余属性则委托给输入框。

展开操作位于 `id`、`type` 和 `className` 之前。这三个值都是组件的不变量：ID 必须与标签匹配，控件必须保持为范围输入框，内置样式类也不能消失。因此，调用者传入的样式类需要手动合并，而不是与内置样式类互相覆盖。

重构后的组件无需继续修改，就能支持丰富的原生用法：

```jsx
<Slider
  label="Playback speed"
  name="playbackRate"
  min={0.5}
  max={2}
  step={0.25}
  value={playbackRate}
  aria-describedby="speed-help"
  data-testid="playback-speed"
  onChange={(event) => {
    setPlaybackRate(Number(event.target.value));
  }}
/>
```
