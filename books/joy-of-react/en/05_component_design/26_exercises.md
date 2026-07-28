# Exercises

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/10.02-library-exercises

## Building a FAQ

Let's suppose we're building a “Frequently Asked Questions” component:

On the surface, this sort of UI component might *seem* straightforward, but there are a bunch of usability/accessibility concerns here. Rather than try to tackle them all ourselves, we'll use the [Radix Primitive “Accordion” component](https://www.radix-ui.com/docs/primitives/components/accordion).

Your mission is to use this component to implement the Frequently Asked Questions.

**Acceptance Criteria:**

- Using the
  
  Accordion component
  
  from Radix Primitives, wire it up so that we see the 4 Kendama-related questions. Clicking the question should reveal the answer.
- The component should be styled so that it matches the example above. The classes are provided in
  
  FrequentlyAskedQuestions.module.css
  
  , but you'll need to apply them to the correct elements.
- No key warnings should be present in the console.

> Hint
>
> Each Accordion sub-component has its own set of props. **Some of these props are required.** Required props are marked with an asterisk. You can learn all about them in the [“API Reference” section](https://www.radix-ui.com/docs/primitives/components/accordion#api-reference).

**Solution:**

> Video skipped.

> Solution code
>

>
> ```jsx
> import React from 'react';
> import * as Accordion from '@radix-ui/react-accordion';
>
> import styles from './FrequentlyAskedQuestions.module.css';
>
> function FrequentlyAskedQuestions({ data }) {
>   return (
>     <Accordion.Root type="single" collapsible={true}>
>       {data.map(({ id, question, answer }) => (
>         <Accordion.Item key={id} value={id} className={styles.item}>
>           <Accordion.Header>
>             <Accordion.Trigger className={styles.trigger}>
>               {question}
>             </Accordion.Trigger>
>           </Accordion.Header>
>           <Accordion.Content className={styles.content}>
>             {answer}
>           </Accordion.Content>
>         </Accordion.Item>
>       ))}
>     </Accordion.Root>
>   );
> }
>
> export default FrequentlyAskedQuestions;
> ```

### Stretch goal: Add an icon

Most accordions like this have a caret or chevron that swivels when the item is expanded. It's a nice little detail that makes clear what the expected interaction is.

Update your solution to include a chevron:

For the icon, you can use the `ChevronDown` icon from React Feather:

```js
import { ChevronDown } from 'react-feather';
```

To flip it to an upwards-pointing chevron, you can apply the following CSS:

```css
svg {
  transform: rotate(180deg);
}
```

**This is a tricky problem,** But the docs should help. Be sure to check out the [“Styling” page](https://www.radix-ui.com/docs/primitives/guides/styling) from the Radix Primitives docs!

**Solution:**

> Video skipped.

> Solution code
>

>
> ```jsx
> // FrequentlyAskedQuestions.js
> import React from 'react';
> import * as Accordion from '@radix-ui/react-accordion';
> import { ChevronDown } from 'react-feather';
>
> import styles from './FrequentlyAskedQuestions.module.css';
>
> function FrequentlyAskedQuestions({ data }) {
>   return (
>     <Accordion.Root type="single" collapsible={true}>
>       {data.map(({ id, question, answer }) => (
>         <Accordion.Item
>           key={id}
>           value={id}
>           className={styles.item}
>         >
>           <Accordion.Header>
>             <Accordion.Trigger className={styles.trigger}>
>               {question}
>               <ChevronDown />
>             </Accordion.Trigger>
>           </Accordion.Header>
>           <Accordion.Content className={styles.content}>
>             {answer}
>           </Accordion.Content>
>         </Accordion.Item>
>       ))}
>     </Accordion.Root>
>   );
> }
>
> export default FrequentlyAskedQuestions;
> ```
>
> ```css
> /* FrequentlyAskedQuestions.module.css */
> .item {
>   border: 2px solid;
>   border-bottom: 0px;
>   background: white;
>   overflow: hidden;
> }
> .trigger {
>   display: flex;
>   justify-content: space-between;
>   width: 100%;
>   background: transparent;
>   border: none;
>   cursor: pointer;
>   padding: 8px 16px;
>   text-align: left;
>   outline: none;
> }
> .content {
>   border-top: 1px solid hsl(0deg 0% 0% / 0.75);
>   background: hsl(130deg 100% 95%);
>   padding: 8px 16px 16px;
>   animation: fadeIn 200ms;
> }
> .trigger[data-state="open"] svg {
>   transform: rotate(180deg);
> }
>
> /* Other styles omitted for brevity */
> ```
