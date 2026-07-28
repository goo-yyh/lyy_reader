# 样式的单一来源

Source: https://courses.joshwcomeau.com/css-for-js/03-components/15-single-source

> 视频跳过 。

在影片中,我们看到一个涉及“文字风格”的具有挑战性的问题。 我们如何允许组件在不同背景下采用不同的风格 *without* "影响"和造型 其他元素?

我们的目标是更新下面的代码,以便 `TextLink` 有黑色的,下划线的文本,当它位于 `Quote` 组件。 当它被制造出来时 `Quote` 它应该是蓝色的,没有下划线。

有必要强调: **we haven't learned how to do this yet.** 我想给你一个机会 思考这个问题,看看 *why* 这是棘手的。 但我不指望你能解决它

这里是游乐场。 花几分钟时间研究这个问题,然后看视频看看如何解决.

作为提示: [“Referring to other components”](https://styled-components.com/docs/advanced#referring-to-other-components) 医生会帮忙的!

## 解决问题

> 视频跳过 。

我们的解决方案应用 TextLink 样式 `TextLink` 可见于 `QuoteContent`:

```jsx
const TextLink = styled.a`
  /* Standard styles: */
  color: blue;
  text-decoration: none;

  /* Styles when rendered inside a quote: */
  ${QuoteContent} & {
    color: black;
    text-decoration: revert;
  }
`;
```

我称之为这种方式 **“Inversion of control nesting”**。这与有多少开发者考虑筑巢相反,我们总是从父母开始:

```jsx
// Standard nesting.
// **DON'T do this**
const Aside = styled.aside`
  /* Standard styles */

  ${TextLink} {
    color: black;
    text-decoration: revert;
  }
`;
```

通过这种方法,我们避免"影响",从另一个组件内设置TextLink样式. 作为奖金,它将所有相关的TextLink风格汇集在同一地方.

另一个巨大的奖金: *we aren't relying on our own memory*.

想象一下如果我们用 `variant` 道具代替 :

```jsx
<Quote by="unknown">
  Using a
  <TextLink variant="quote" href="">variant</TextLink>
  is one possible way to do this.
</Quote>
```

这种方法是可行的,但它要求我们 **remember** 用于 `variant="quote"` 每当我们添加一个新的引用。 我完全了解自己,知道 我将不记得 100%的时间做到这一点, 导致一个非常不一致的UI。

(此外,如果引用和链接来源于CMS或用Markdown写成的话,有时不可能添加这样的特定道具!)

然而,这种办法有一个缺点:我们需要导入母部分,这样我们才能在风格上参考它。 这个 *can* 撕裂我们的包, 伤害性能。

我们如何避免这种不利情况? 我们只应该对"常见"的情况采用这种方法,而不是一劳永逸.

我们将在下一节课中更深入地讨论这个方法,我们审查我们管理风格的不同工具.
