# 练习：编写消息

构建一个带字符计数器的消息表单：

![显示剩余字符数的消息编辑器](../../images/07_happy_practices_06_01_screenshot_of_the_old_twitter_ui_showing_130_characters_left_after_the_user_has.png)

消息文本是事实来源，剩余数量必须始终与它一致。

## 要求

- 状态中只保存消息文本。
- 在渲染期间派生剩余字符数。
- 不要使用 Effect 同步计数。
- 阻止空白消息或超过限制的消息提交。
- 为按钮设置明确类型，确保“Clear”绝不提交表单。
- 把计数器与文本区域关联起来，供辅助技术使用。

## 解答

```jsx
import React from 'react';

import VisuallyHidden from './VisuallyHidden';
import styles from './ComposeMessage.module.css';

function ComposeMessage({
  maxChars = 280,
  onSubmit,
}) {
  const [message, setMessage] =
    React.useState('');
  const inputId = React.useId();
  const counterId = `${inputId}-remaining`;

  const charsRemaining =
    maxChars - message.length;
  const isBlank =
    message.trim().length === 0;
  const isOverLimit =
    charsRemaining < 0;
  const countStatus = isOverLimit
    ? 'over'
    : charsRemaining <= 15
      ? 'warning'
      : 'normal';

  function handleSubmit(event) {
    event.preventDefault();

    if (isBlank || isOverLimit) {
      return;
    }

    onSubmit(message);
    setMessage('');
  }

  return (
    <form
      className={styles.wrapper}
      onSubmit={handleSubmit}
    >
      <div className={styles.header}>
        <label htmlFor={inputId}>
          Message
        </label>
        <span
          id={counterId}
          className={styles.count}
          data-status={countStatus}
        >
          <VisuallyHidden>
            Characters remaining:
          </VisuallyHidden>
          {charsRemaining}
        </span>
      </div>

      <textarea
        id={inputId}
        className={styles.textarea}
        value={message}
        required
        aria-describedby={counterId}
        aria-invalid={isOverLimit}
        onChange={(event) => {
          setMessage(event.target.value);
        }}
      />

      <div className={styles.footer}>
        <button
          type="button"
          disabled={message.length === 0}
          onClick={() => {
            setMessage('');
          }}
        >
          Clear
        </button>
        <button
          type="submit"
          disabled={isBlank || isOverLimit}
        >
          Send
        </button>
      </div>
    </form>
  );
}

export default ComposeMessage;
```

每次按键都会更新 `message` 并触发渲染。`charsRemaining`、`isBlank`、`isOverLimit` 与 `countStatus` 都会在 React 提交 UI 前，根据同一份快照重新计算，因此不会落后于文本区域。

Effect 会在提交之后运行。把计数镜像到状态中会额外触发一次渲染，并短暂产生文本与计数不一致的渲染结果。Effect 用于同当前渲染计算之外的系统同步；减法本身就是渲染的一部分。

提交处理函数会再次检查有效性，因为表单不仅能通过点击禁用按钮提交，还可能通过键盘或代码提交。
