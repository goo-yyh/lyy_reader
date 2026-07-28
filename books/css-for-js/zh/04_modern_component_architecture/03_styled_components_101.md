# styled-components 101

Source: https://courses.joshwcomeau.com/css-for-js/03-components/03-styled-components-101

不久,我们将经历一些练习 帮助我们获得舒适的写作 CSS 这边 首先,我想研究一下我们在导言中谈到的一些想法, 并探索几个更多的概念。

以下是“你好世界”的例子:

```jsx
const Button = styled.button`
  font-size: 2rem;
`;
```

这个图书馆用一个模糊的 JavaScript 名为特性 [tagged template literals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#tagged_templates). `styled.button` 是函数,它通过模板字符串作为参数。 这是合成糖吗?

styled-components *also* 使用a Sass-就像幕后预处理器 [stylis](https://stylis.js.org/)。它自动添加供应商前缀,用于最大浏览器兼容性。 它也允许我们使用 Ampers 和 字符 (`&`)参考即将创建的类,如:

```jsx
const Button = styled.button`
  display: flex;

  &:hover {
    color: red;
  }
`;
```

这是 CSS 将产生:

```css
.abc123 {
  display: flex;
}

/* Plucks out the `hover` pseudo-class:  */
.abc123:hover {
  color: red;
}
```

请注意: *component names don't have to be globally unique* - 几乎每个 React 我写一个 `Wrapper` styled component 进去吧 何时 styled-components 生成类,它每次选择一个独特的散列,甚至对同名的组件也是如此.

那个 `&` 字符可以被视为占位符:一旦该类生成,它将被类名所取代。 这允许我们使用额外的选择器,比如 `&:hover` 或 `&:first-of-type`它允许我们充分利用 CSS 虽然我们不是 *typically* 指定选择器。

> 来香草 CSS!
>
> 这个便捷的运算符在 CSS 预处理器数年,但最终被列入 CSS 规格 [CSS Nesting](https://www.w3.org/TR/css-nesting-1/).
>
> 截至2024年12月,浏览器支持开始到达. 这是 [currently around 91%, according to caniuse](https://caniuse.com/css-nesting)多数 CSS 工具内置支持这个操作员, 因此除非我们使用香草, CSS.

最后一点: `styled` 对象有方法 **every HTML tag**实例将经常使用 `styled.div`但重要的是要指出还有 `styled.a`, `styled.cite`, `styled.canvas`, `styled.marquee`,还有其他的 语义 HTML 这很重要,我们需要在使用 styled-components!

## 实例

让我们从零开始构建一个组件 使用 styled-components!

> 视频跳过 。

在视频中,我提到 [CSS Tricks article](https://css-tricks.com/quoting-in-html-quotations-citations-and-blockquotes/) 关于引用的语义结构。 如果你对修饰你的语义感兴趣的话...HTML 砍伤!

以下是这段视频中我们最终使用的源代码:

> 与视频的差异
>
> 这个模块中的视频是用老版的游乐场拍摄的. 在较旧的版本中,依赖性如: `styled` 自动注入了帮助器, 并且有一个神奇的 `render()` 函数用于渲染我们的组件。
>
> 现代版的游乐场并没有起到任何神奇的作用. 相反,这个代码的结构是以一种更真实的方式构建的. 我们输入我们使用的依赖, 并结束我们的 JSX 在一个 `App` 组件。
>
> 我还没有找到一个方法支持语法强调 CSS 使用 styled-components现在,你 CSS 将全部黄色。 对不起! 好消息是,这一限制是课程平台特有的;您的本地代码编辑器应该有完整的语法,强调支持 styled-components.
>
> 如果您想要查看整个应用程序的结构, 您可以点击按钮查看全部代码 。 CodeSandbox.

> 一两个结肠?
>
> 在视频中,我提到我使用一个带有伪元素的单结肠,比如: `&:before`,即使“适当”语法是使用两种(`&::before`).
>
> 老实说,不管怎样都没什么大不了的,但我 *have* 开始对所有伪元素使用两个结肠. 以上代码已经更新以反映这一点.
>

>
> 这就是为什么,我意识到, *all* 伪元素支持单号变体;例如, `::placeholder` ([seen in Module 0](https://courses.joshwcomeau.com/css-for-js/00-recap/04-selectors))要求两个结肠有效.
>
> 如果所有伪选者都支持一个结肠, 我很乐意用它,让事情简单一些。 但由于情况并非如此,所以最好保持一致性,并始终使用两个结肠作为伪元素.
>
> 说到这里,还有许多比这更大的鱼要煎! 所以请不要太担心 无论是哪种方式。

## CSS 道具

styled-components 带有替代写法: `css` 道具 :

```jsx
const Title = ({ id, children }) => {
  return (
    <h1
      id={id}
      css={`
        font-size: 2rem;
        font-weight: bold;
    `}
    >
      {children}
    </h1>
  )
};
```

这种方法在外观上与内在风格相似,但是是全脂的 CSS ——同样包的诡计也可用,包括使用伪类和媒体查询,用内线样式是不可能做到的. 更接近公用第一框架 比如 Tailwind.

我个人不喜欢这种写作风格 CSS 它会膨胀 JSX 感觉很乱 但归根结底,这是一个主观的,审美的选择. 我们仍然在具体性和范围界定方面获得同样的益处。 所以,如果你喜欢这种风格,去它的!

[Read more about the `css` prop](https://styled-components.com/docs/api#css-prop) 编辑 styled-components 医生

*Note that the `css` prop requires a Babel plugin, and as such, it won't work in the playgrounds on this course platform.*

## 继续学习

如果你有兴趣学习更多如何 styled-components 我写了一篇博客文章, [“Demystifying styled-components”](https://www.joshwcomeau.com/react/demystifying-styled-components/).

如果你已经使用 styled-components 这篇文章会帮助你理解魔法,
