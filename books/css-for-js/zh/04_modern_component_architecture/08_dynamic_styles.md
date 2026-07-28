# 动态样式

Source: https://courses.joshwcomeau.com/css-for-js/03-components/08-dynamic-styles

使用工具的伟大之处之一 styled-components 它可以让我们根据我们的应用状态 动态地改变我们的风格。 在这个课中,我们将研究一些选项 如何管理动态样式 styled-components.

> 视频跳过 。

**Correction:** 在影片中,我用“背钩”一词来形容开头的人物。 CSS 变量(`--hover-color`). 抱歉弄错了!

在这部视频中,我们看到了管理动态风格的三种不同方法. 概述如下:

## 内嵌样式

```jsx
const Button = ({ color, onClick, children }) => {
  return (
    <Wrapper onClick={onClick} style={{ color }}>
      {children}
    </Wrapper>
  );
}

const Wrapper = styled.button`
  color: black;
  padding: 16px 24px;
`;
```

内置样式很快容易添加,但带有两个显著的缺点:

1. 他们更难理解什么是 "分享"在哪里 CSS 定义实况
2. 与媒体查询、伪课和任何 CSS 这不是直立的财产/价值。

### 骆驼案属性

设置属性时 JavaScript,我们使用“骆驼案”版本的财产名称:

```jsx
<a
  style={{
    // Instead of `border-radius`:
    borderRadius: '8px',
    // Instead of `text-decoration`:
    textDecoration: 'none',
    // Instead of '-webkit-font-smoothing':
    WebkitFontSmoothing: 'antialiased',
  }}
>
  Hello
</a>
```

**This isn't React-specific!** 风格是这样用香草写成的 JavaScript 还:

```js
const anchor = document.querySelector('a');

console.log(anchor.style.borderRadius); // 8px;

anchor.style.borderRadius = '16px';
console.log(anchor.style.borderRadius); // 16px;
```

## 内插函数

官员 styled-components 管理动态样式的方法是使用 [interpolation functions](https://styled-components.com/docs/basics#adapting-based-on-props):

```jsx
const Button = ({ color, onClick, children }) => {
  return (
    <Wrapper onClick={onClick} color={color}>
      {children}
    </Wrapper>
  );
}

const Wrapper = styled.button`
  color: ${props => props.color};
  padding: 16px 24px;
`;
```

此API 杠杆标记了模板文字 。 如果你对这一切感兴趣的话 MDN 有一些 [great documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#tagged_templates) 关于这个主题。

## CSS 变量

最后,我们可以利用 CSS 变量( AKA) CSS 自定义属性 :

```jsx
const Button = ({ color, onClick, children }) => {
  return (
    <Wrapper onClick={onClick} style={{ '--color': color }}>
      {children}
    </Wrapper>
  );
}

const Wrapper = styled.button`
  color: var(--color);
  padding: 16px 24px;
`;
```

CSS 变数很整齐,我们稍后会了解更多。

这种方法提供了巨大的开发者经验——快速和容易添加新风格,感觉比使用更低调的软体. styled-components 内插

也就是说,它们有点不太灵活;它们只能用来提供财产价值,这在媒体查询时会受到限制.

在影片中, [CSS Variables aren't supported in Internet Explorer](https://caniuse.com/css-variables)。如果需要支持IE,请使用 styled-components 换成插值

## 媒体查询

我们还没接触媒体的询问 styled-components 还没有! 我们在未来的模块中会学到更多关于它们的知识,但对于这些好奇的人,这里有一个简单的例子:

```jsx
const Wrapper = styled.button`
  color: black;

  @media (min-width: 1200px) {
    color: red;
  }
`
```

请注意你 *don't* 需要在 `@media` 标签,你对香草的方式 CSS这样做是为了让我们的生活更加轻松
