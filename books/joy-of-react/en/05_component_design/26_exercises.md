# Exercises

## Build an accessible FAQ

An FAQ is visually simple, but its headings, buttons, expanded state, keyboard behavior, and content relationships all need to remain accessible.

Use the maintained [Radix Accordion](https://www.radix-ui.com/primitives/docs/components/accordion) primitive so the exercise can focus on composition and styling rather than rebuilding its interaction model.

### Acceptance criteria

- Render all four FAQ entries from data.
- Use a single-value accordion that allows the open item to collapse.
- Each item has a stable key and Radix `value`.
- Question triggers use the correct heading level for the page.
- The component works with pointer and keyboard input and produces no key warnings.
- Apply the supplied CSS classes without removing visible focus styles.

### Solution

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

Radix supplies the `button`, `aria-expanded`, `aria-controls`, panel relationship, and keyboard navigation. The application still owns the heading level, readable content, visible focus style, and visual states.

## Stretch goal: add a stateful chevron

Add a decorative chevron that rotates when its item opens. Radix exposes `data-state="open"` on the trigger, so no duplicate React state is required.

### Solution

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

The chevron is hidden from assistive technology because the trigger's expanded state is already communicated semantically. The icon reinforces the visual state without becoming a second, redundant label.
