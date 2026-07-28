# 练习

## 构建无障碍常见问题列表

常见问题列表在视觉上很简单，但它的标题、按钮、展开状态、键盘行为和内容关系都需要保持无障碍。

使用仍在维护的 [Radix Accordion](https://www.radix-ui.com/primitives/docs/components/accordion) 基础组件，这样就能把练习重点放在组合和样式上，而不必重新实现它的交互模型。

### 验收标准

- 从数据中渲染全部四个常见问题条目。
- 使用单值手风琴，并允许收起当前打开项。
- 每一项都有稳定的 key 和 Radix `value`。
- 问题触发器使用与页面结构相符的标题层级。
- 组件支持指针和键盘输入，并且不会产生 key 警告。
- 应用给定的 CSS 类，同时保留可见的焦点样式。

### 解法

```jsx
// FrequentlyAskedQuestions.js
import { Accordion } from 'radix-ui';

import styles from './FrequentlyAskedQuestions.module.css';

const FAQ_DATA = [
  {
    id: 'what-is-kendama',
    question: 'What is a kendama?',
    answer:
      'A kendama is a Japanese skill toy with cups, a spike, and a ball connected by string.',
  },
  {
    id: 'beginner-size',
    question: 'Which kendama is best for a beginner?',
    answer:
      'Start with a standard competition-size kendama with a grippy finish and a visible tracking mark on the ball.',
  },
  {
    id: 'first-trick',
    question: 'Which trick should I learn first?',
    answer:
      'Practice catching the ball in the large cup before moving to the small cup, base cup, and spike.',
  },
  {
    id: 'replace-string',
    question: 'When should I replace the string?',
    answer:
      'Replace it when it frays, knots repeatedly, or no longer moves freely through the handle.',
  },
];

function FrequentlyAskedQuestions({
  data = FAQ_DATA,
}) {
  return (
    <Accordion.Root
      className={styles.root}
      type="single"
      collapsible
    >
      {data.map(({ id, question, answer }) => (
        <Accordion.Item
          key={id}
          className={styles.item}
          value={id}
        >
          <Accordion.Header asChild>
            <h3 className={styles.heading}>
              <Accordion.Trigger
                className={styles.trigger}
              >
                {question}
              </Accordion.Trigger>
            </h3>
          </Accordion.Header>
          <Accordion.Content
            className={styles.content}
          >
            <div className={styles.contentInner}>
              {answer}
            </div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}

export default FrequentlyAskedQuestions;
```

```css
/* FrequentlyAskedQuestions.module.css */
.root {
  width: min(100%, 720px);
}

.item {
  overflow: hidden;
  border: 2px solid;
  border-bottom: 0;
  background: white;
}

.item:last-child {
  border-bottom: 2px solid;
}

.heading {
  margin: 0;
}

.trigger {
  display: flex;
  justify-content: space-between;
  width: 100%;
  border: 0;
  background: transparent;
  padding: 12px 16px;
  color: inherit;
  font: inherit;
  font-weight: 650;
  text-align: left;
  cursor: pointer;
}

.trigger:focus-visible {
  position: relative;
  z-index: 1;
  outline: 3px solid hsl(220deg 90% 55%);
  outline-offset: -3px;
}

.content {
  overflow: hidden;
  border-top: 1px solid hsl(0deg 0% 0% / 0.75);
  background: hsl(130deg 100% 95%);
}

.content[data-state="open"] {
  animation: slideDown 200ms ease-out;
}

.content[data-state="closed"] {
  animation: slideUp 200ms ease-out;
}

.contentInner {
  padding: 12px 16px 16px;
}

@keyframes slideDown {
  from {
    height: 0;
  }
  to {
    height: var(--radix-accordion-content-height);
  }
}

@keyframes slideUp {
  from {
    height: var(--radix-accordion-content-height);
  }
  to {
    height: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .content {
    animation: none;
  }
}
```

Radix 会提供 `button`、`aria-expanded`、`aria-controls`、面板关联关系和键盘导航。应用仍需要负责标题层级、易读的内容、可见的焦点样式和视觉状态。

## 进阶目标：添加反映状态的箭头

添加一个装饰性箭头，并让它在当前项目打开时旋转。Radix 会在触发器上暴露 `data-state="open"`，因此不需要再维护一份重复的 React 状态。

### 解法

```jsx
// FrequentlyAskedQuestions.js
import { Accordion } from 'radix-ui';
import { ChevronDown } from 'lucide-react';

import styles from './FrequentlyAskedQuestions.module.css';

function FrequentlyAskedQuestions({ data }) {
  return (
    <Accordion.Root type="single" collapsible>
      {data.map(({ id, question, answer }) => (
        <Accordion.Item
          key={id}
          className={styles.item}
          value={id}
        >
          <Accordion.Header asChild>
            <h3 className={styles.heading}>
              <Accordion.Trigger
                className={styles.trigger}
              >
                <span>{question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={styles.chevron}
                />
              </Accordion.Trigger>
            </h3>
          </Accordion.Header>
          <Accordion.Content
            className={styles.content}
          >
            <div className={styles.contentInner}>
              {answer}
            </div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}

export default FrequentlyAskedQuestions;
```

```css
.chevron {
  flex: 0 0 auto;
  transition: transform 200ms ease;
}

.trigger[data-state="open"] .chevron {
  transform: rotate(180deg);
}

@media (prefers-reduced-motion: reduce) {
  .chevron {
    transition: none;
  }
}
```

箭头对辅助技术隐藏，因为触发器的展开状态已经通过语义传达。图标只用于强化视觉状态，不应该成为第二个重复标签。
