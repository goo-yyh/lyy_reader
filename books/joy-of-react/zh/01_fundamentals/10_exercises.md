# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/02.05-jsx-exercises

## 搜索窗体

在此练习中,我们将构建内置搜索表:

![Mockup of the final product](../../images/01_fundamentals_10_01_mockup_of_the_final_product.png)

下面,你会发现原始的 HTML 生成我们想要的UI的代码. 你的工作是把它转换成 JSX,使其可用于 React.

**Acceptance Criteria:**

- UI应该符合上面的截图.
- 不得在
  
  结果
  
  窗关。
- 警告不应记录在
  
  控制台
  
  窗关。
  
  - 说明:
    
    当警告确定后,控制台不会自动清除。 您可以刷新预览窗格
    
    图标。

**Solution:**

> 视频跳过 。

> 解决方案代码
>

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
