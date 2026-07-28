# 练习

## 搜索表单

这项练习要构建一个行内搜索表单：

![最终效果示意图](../../images/01_fundamentals_10_01_mockup_of_the_final_product.png)

起始代码提供了生成目标界面的原始 HTML。请把它转换为 JSX，以便在 React 中使用。

**验收条件：**

- 界面应与上方截图一致。
- 页面应正常渲染，不出现运行时错误。
- 浏览器控制台不应出现 React 警告。

  - 修复后应重新加载页面再检查，因为此前的控制台消息可能仍然保留。

**解答：**

> 解答代码
>
> ```jsx
> import React from 'react';
> import { createRoot } from 'react-dom/client';
>
> const element = (
>   <form>
>     <label htmlFor="search-input">Search:</label>
>     <input id="search-input" />
>     <button
>       aria-label="Submit"
>       className="submit-btn"
>     >
>       <img
>         alt=""
>         src="https://sandpack-bundler.vercel.app/img/arrow-right.svg"
>       />
>     </button>
>   </form>
> );
>
> const container = document.querySelector('#root');
> const root = createRoot(container);
> root.render(element);
> ```
