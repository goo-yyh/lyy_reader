# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/05-happy-practices/08.02-immer-exercises

好吧,让我们得到一些练习与伊默!

## 渐变生成器

下面,你会找到我们之前的解决方案 对于梯度发电机,使用 `useReducer`您的工作是更新它,以便使用 Immer。

**Acceptance Criteria:**

- 你应该用
  
  生产
  
  从 Immer 函数生成新状态,在
  
  减号
  
  函数
- 调整状态更新逻辑以使用突变编辑草稿状态,而不是返回一个新的状态对象.
- 输入已经为您提供了, 就在
  
  React
  
  导入。

**Solution:**

> 视频跳过 。

> 命名为默认导出
>
> 在这段视频里,我输入 `produce` 函数如同 *default* 导出 :
>
> ```js
> import produce from 'immer';
> ```
>
> 然而,在上一课中,我们插入了 *named* 导出 :
>
> ```js
> import { produce } from 'immer';
> ```
>
> 在最近版本的immer(v 10.0)中, `produce` 函数从默认导出切换到命名导出。 我更新了所有的课/游乐场,但解题视频仍然显示旧的导入风格.
>
> 幸运的是,这是唯一的实质性区别; `produce` 函数本身的工作方式相同(除了一些边缘例外,你可以 [check out the release notes](https://github.com/immerjs/immer/releases/tag/v10.0.0) 如果你好奇的话
>
> 抱歉弄错了!

> 解决方案代码
>

>
> ```jsx
> function reducer(state, action) {
>   return produce(state, (draftState) => {
>     switch (action.type) {
>       case 'add-color': {
>         draftState.numOfVisibleColors += 1;
>         break;
>       }
>
>       case 'remove-color': {
>         draftState.numOfVisibleColors -= 1;
>         break;
>       }
>
>       case 'change-color': {
>         draftState.colors[action.index] = action.value;
>         break;
>       }
>     }
>   });
> }
> ```
