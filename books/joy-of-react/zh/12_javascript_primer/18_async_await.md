# 自动 / 等待

Source: https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/15-async-await

JavaScript 因其复杂的同步代码而臭名昭著。 幸运的是,它得到了 *way* 在过去十年里合作的更好!

工具箱中最新的工具是一对 `async` 和 `await` 关键词 使用这些关键词,我们可以写出一个同步代码,看起来和感觉就像我们所了解和喜爱的同步代码.

在这个课中,我们将学习 如何Aync/await工作。

> 假定的知识
>
> 这个课假设你熟悉 JavaScript 承诺。 你可以了解承诺 [on web.dev](https://web.dev/promises).
>
> 这个课还假设你知道同步码和同步码的区别. 如果你不确定的话,你看看 [“Introducing asynchronous JavaScript”](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous/Introducing) 打开 MDN.

## 基本构想

让我们假设我们想要写一个功能,将一个URL复制到用户的剪贴板上,这样他们就可以轻松地粘贴并去.

以下代码 *looks* 不错,但实际上不工作:

```js
function copyUrlToClipboard(url) {
  try {
    navigator.clipboard.writeText(url)
      .then(() => {
        console.info('Successfully copied URL');
      });
  } catch (err) {
    return { error: err }
  }

  return { success: true }
}
```

**Here's the problem:** 那个 `writeText` 生成一个 *promise*.

承诺是同步的,意味着它们不会"屏蔽"代码. 我们的程序不等待看操作是否成功完成,它立即进入下一行.

这意味着我们的节目会 **always** 返回时 `{ success: true }`即使方法失败了!

*In general*,我们不能使用同步代码的尝试/捕获。 到了破例的时候,我们已经解决了试捕声明!

代码的顺序如下:

![Illustrated diagram of the code snippet above showing the order of operations](../../images/12_javascript_primer_18_01_illustrated_diagram_of_the_code_snippet_above_showing_the_order_of_operations.svg)

很难跟随,对吧?

这是相同的代码,使用 async/await:

```js
async function copyUrlToClipboard(url) {
  try {
    await navigator.clipboard.writeText(url);

    console.info('Successfully copied URL');
  } catch (err) {
    return { error: err }
  }

  return { success: true }
}
```

通过切换到sync/await,我们解决了两个问题:

1. 试验/渔获物现在如愿以偿。 如果
  
  写入文本
  
  方法抛出一个例外, 我们会返回错误。
2. 密码按我们预期的顺序运行 从第一行到最后一行

## 如何运作

使用ASync/await的第一步是,我们需要通过前缀关键词来声明该函数是“同步函数”。 `async` 在函数之前。

这同时具有标准函数和箭头函数:

```js
// Standard function:
async function doSomethingAsynchronous() { }

// Arrow function:
const doSomethingAsynchronous = async () => { }
```

在同步函数中, `await` 关键词可以用于"暂停"此功能,直到ASync操作完成:

```js
async function doMultipleThings() {
  await doFirstThing();
  await doSecondThing();
  return "done!"
}
```

在这个例子中,我们等待 `doFirstThing` 已经解决,然后转到 `doSecondThing`然后,我们等待 `doSecondThing` 在返回之前完成。

(技术上,这个代码仍然是同步的. 我们没有挡住任何东西,它就像承诺一样有表现力!)

那个 `await` 表达式还生成一个值,我们可以将该值分配给变量:

```js
// This function adds two numbers together,
// but instead of doing the work synchronously,
// it returns a promise.
//
// (This is a silly thing to do! But more-realistic
// examples are annoyingly complicated.)
function addNumsAsync(num1, num2) {
  return new Promise((resolve) => {
    resolve(num1 + num2);
  })
}

async function doTheMath() {
  const result = await addNumsAsync(1, 2);

  console.log(result); // 3
}
```

当我们 `await` 一个承诺,它等待着看这个承诺会如何解决, 并前进解决的价值, 让我们把它分配给一个变量!

最后,合成/等待是“合成糖”吗? 我们可以用承诺做同样的事情。 但是,我认为,Aync/await是 *significantly* 更亲切 更容易跟随。 我用Aync/await作为我最喜欢的工具 用于Aync代码 几年了, 而且它非常有用和值得。

> 浏览器支持吗 ?
>
> async/await自2016/2017年开始在主流浏览器中提供.
>
> 目前唯一缺少的浏览器支持是IE10/11. 如果需要支持Internet Explorer,则需要包含一个多填充,以便使用async/await.
