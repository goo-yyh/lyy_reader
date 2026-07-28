# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/10.02-library-exercises

## 构建 FAQ

假设我们在构建一个“常问问题”部分:

在表面上,这种UI组件可能 *seem* 直截了当地说,但这里有一些可用性/可获取性问题。 而不是试图 解决所有的问题,我们用 [Radix Primitive “Accordion” component](https://www.radix-ui.com/docs/primitives/components/accordion).

你的任务是利用这个部分来实施常问的问题。

**Acceptance Criteria:**

- 使用
  
  内脏部分
  
  从Radix Primitives, 连接起来,让我们看到 四个肯达马相关问题。 点击问题应显示答案。
- 组件的样式应使其与上面的例子相符。 这些课程以下列方式提供:
  
  经常问的问题.module.css
  
  ,但你需要将其应用到正确的元素。
- 控制台中不应有关键警告。

> 提示
>
> 每个Annion子组件都有自己的一套道具. **Some of these props are required.** 所需道具以星号标出. 你可以在医院里了解他们的一切 [“API Reference” section](https://www.radix-ui.com/docs/primitives/components/accordion#api-reference).

**Solution:**

> 视频跳过 。

> 解决方案代码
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

### 缩放目标: 添加图标

像这样的手风琴大多都有一个护身符或切夫龙,在物品扩张时会摇晃. 这是一个很好的小细节,明确了预期的互动是什么.

更新您的解决方案以包含一个 chevron :

对于图标,你可以使用 `ChevronDown` 图标 React 羽毛 :

```js
import { ChevronDown } from 'react-feather';
```

翻转为向上指向的chevron,可以应用如下 CSS:

```css
svg {
  transform: rotate(180deg);
}
```

**This is a tricky problem,** 但医生应该有所帮助 一定要检查出来 [“Styling” page](https://www.radix-ui.com/docs/primitives/guides/styling) 从拉迪克斯原始文件!

**Solution:**

> 视频跳过 。

> 解决方案代码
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
