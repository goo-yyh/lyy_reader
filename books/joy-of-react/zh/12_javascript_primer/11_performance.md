# 业绩

Source: https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/08.01-performance

当学习数组迭代方法时 `forEach` 和 `map`你可能会听到他们很慢 例如,有些人会说: `for` 循环更迅速地执行同样的任务:

```js
const students = [
  { name: 'Aisha', grade: 89 },
  { name: 'Bruno', grade: 55 },
  { name: 'Carlos', grade: 68 },
  { name: 'Dacian', grade: 71 },
  { name: 'Esther', grade: 40 },
];

const passedStudentNames = [];

for (let i = 0; i < students.length; i++) {
  const student = students[i];

  if (student.grade >= 60) {
    passedStudentNames.push(student.name);
  }
}
```

这种方法更快吗? 很难说 JavaScript 引擎总是被优化, 非常令人惊讶的是哪些方法慢,哪些方法快。 答案总是在变化,它可能因浏览器而异. **But, honestly, it doesn't matter.**

当人们说 `for` 循环比数组方法等效的要快,它们一般共享一些可以证明它的基准. 这些基准通常超过 *tens of millions of items*。如果您的数据集只有1,000或10,000个长项,那么这两种方法都将为0毫秒。

当我们在前端工作时, **we're never working with millions of items.** 假设我们在建立搜索结果页面. 我们可能会显示10、20或100项, 但我们永远不会显示 *millions*。为了向用户显示项目,我们需要从后端API中获取。 如果我们试图获取 *millions* API的东西, 请求会永远需要, 而且我们可能会耗尽 本地记忆。

宽宏大量,并说API发送1000项数据. 即使是一个10年的预算智能手机,也可以在不到一毫秒的时间里将1000多件物品进行电传,无论你选择哪种方法. JavaScript 是一种最优化的语言,即使是低端设备也应该能够一秒钟管理数百万个操作.

那个 `for` 循环方法可能是两倍的速度,但如果两个选项在不到一毫秒内完成,那真的不重要. **Humans can't perceive time differences at this scale.**

关于前端的网络表现,我们还有其他问题,影响到用户体验到 *much* 更高级。 这就像确保我们 CSS 动画精致优化,缩小了我们静态资产的规模,懒散装 JS 不需要的代码, 使用虚拟化, 类似的东西。
