# 建立你自己 React

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/01.01-byor

学习东西如何工作的最好方法之一是建立我们自己的简化版本.

在这个运动中,你会创造一个 `render` 函数需要 React 元素和生成等效物 DOM 结构!

为了让事情尽可能简单,我们不费心 `createRoot` API在上一节课中讨论. 相反,我们将写一个 `render` 函数需要两个参数:

1. 那个 React 元素,描述我们要的UI.
2. 一个目标 DOM 是我们申请的节点

**This is meant to be a challenging exercise.** 解决不了就百分百了 在上面花5-10分钟 然后看下面的视频

**Acceptance criteria**?**:**

- “结果”面板应显示下列内容: React 键。 它应该包含一个锚标签,该标签链接到维基百科,并包含文本"更多阅读维基百科".
- 它应该与
  
  任意元素类型
  
  (如锚,段落,按钮.
- 它应该处理
  
  全部 HTML 属性
  
  (如: )
  
  资源
  
  ,
  
  编号
  
  ,
  
  已禁用
  
  …)
- 该要件应载有下列案文:
  
  儿童
  
  .
  
  儿童
  
  永远是弦。

> 与 DOM
>
> 为了解决这一挑战,你需要知道如何与 DOM,做的东西 像创造 DOM 元素并附加到页面中。
>
> 我们调查你需要的所有方法 [“Interacting with the DOM” reference lesson 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/01-dom-operations).

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```js
> function render(reactElement, containerDOMElement) {
>   // 1. create a DOM element
>   const domElement = document.createElement(reactElement.type);
>
>   // 2. update properties
>   domElement.innerText = reactElement.children;
>   for (const key in reactElement.props) {
>     const value = reactElement.props[key];
>     domElement.setAttribute(key, value);
>   }
>
>   // 3. put it in the container
>   containerDOMElement.appendChild(domElement);
> }
> ```

## 生产失败

所以,你刚刚尝试了 课程的第一次练习! 怎么样?

我怀疑这很棘手 除非你已经熟悉了 DOM 互动方法。 您可能没有成功完成 。 你可能会觉得有些沮丧或沮丧

**If so, I have some good news for you:** 你可能学到了 *a lot more than you think* 从这个练习!

大部分在线课程在一开始就给你所有你需要的东西。 你可以和教官一起用密码 而不流汗 并且不费力地滑行 一个月后 *you won't remember any of it.*

原来 **struggling and failing** 是快速学习新技能的最有效方法之一!

在学术界,这被称为 *productive failure*。这里引自一个 [2019 scientific article](https://www.nature.com/articles/s41539-019-0040-6):

> 在生产失败中,常规教学过程被逆转,使学习者试图在接受明确教学之前解决具有挑战性的问题。 虽然学生往往不能找到令人满意的解决办法(因此“失败”), **these attempts help learners encode key features and learn better** 从后续指示(即“生产”)。

**In other words:** 如果你遇到麻烦 就放弃吧 *and then* 看解答视频,你是 **much more likely to fully understand and remember things.** 这就是我们如何建立持久,通用的技能!

当然,它可能会使斗争士气低落. 它会引发我们的冒牌货综合症 使我们怀疑自己 但这是错误的解释! **All it means is that you're being challenged,** 你试图解决你目前无法解决的问题 这是最有效的学习方法! 挣扎并不意味着你没有能力, *it means that you're growing!*

当我在汗学院工作时,我们经常谈论“增长思维”。 成长的思维方式是相信我们的大脑具有弹性,我们通过实践变得更加聪明, *failure is the fastest way to learn*. *This mindset is a superpower for developers.* 就个人而言,它对我自己的发展,事业产生了巨大影响.

因此,这个课程的设计具有挑战性,特别是对初学者来说。*It won't be *全部* struggle** — I want us to have fun, after all! But occasionally, the exercises and projects will push you to go *除了我们学到的教训

在Google的演讲中, [“Mindset: The New Psychology of Success”](https://www.youtube.com/watch?v=-71zdXCMU6A).

> 这个课程是给你的
>
> 我记得高中时参加考试 老师们会在书桌之间流通, 笼罩在我们上面, 确保我们没有试图欺骗。
>
> 这条路不是这样的 我不是一个专制的任务主管。 **This is your course, and you should use it however you like.**
>
> 如果你愿意,你可以先看解答视频,然后尝试重建解答. 或者,你可以编码 与视频。 没有错误的做法。
>
> 可能不如我说的"生产失败"那样有效 但比说得更有效 *screw this* 放弃吧!
