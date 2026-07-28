# 讲习班的解决办法

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/18-workshop-solution

> 溶液视频中的过期代码
>
> 自从拍摄这些解答视频以来,我把这个工作坊从创建-反应-应用转移到了 Vite,并更新 React 改为19个。 这需要对文件结构进行一些小的修改. 例如,文件扩展名已经从 `.js` 改为: `.jsx`从 Vite 不允许 JSX 简单 JS 文档。
>
> 那个 [solution code](https://github.com/css-for-js/sole-and-ankle-animated-v2/compare/main...solution) 而不是影片中的内容。

## 练习1:闪烁的缩放

> 视频跳过 。

- 查看密码 Github

本工作坊的每次练习都鼓励您扩展或替换指定的动画. 以下是一个例子,说明我如何通过使用 CSS 用于增强效果的过滤器和旋转:

> 视频跳过 。

## 操作2:导航链接翻转

> 视频跳过 。

- 查看密码 Github

> 解决无障碍问题
>
> 在以上影片中,
>
> ```jsx
> <Wrapper {...delegated}>
>   <MainText>{children}</MainText>
>   <HoverText>{children}</HoverText>
> </Wrapper>
> ```
>
> 这里有个无障碍问题 因为... `{children}` 重复两次,使用屏幕阅读器的人会两次听到链接文本(如"出售"而不是"出售").
>
> 我们可以通过添加来解决这个问题 `aria-hidden` 到其中的包装符 :
>
> ```jsx
> <Wrapper {...delegated}>
>   <MainText>{children}</MainText>
>   <HoverText aria-hidden={true}>{children}</HoverText>
> </Wrapper>
> ```
>
> 这一改动已添加到关于 Github。感谢Discord用户企鹅的报告!

## 动作3: Modal 输入动画

> 所使用的不同对话框库
>
> 在那个 [Module 5 workshop solution](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/20.01-workshop-solution#significant-differences-here),我解释说,这次讲习班是从Reach UI更新到 [Radix Primitives](https://www.radix-ui.com/primitives/)。这意味着您将在此解析视频中看到的代码将会与您在自己的存储器中拥有的稍有不同。
>
> 好消息是,由于在Radix Primitives中如何叠加,最终代码实际上有点简单. 坏消息是 解答视频做了一些 不需要更长时间的工作(创建单独的 `<Backdrop>` 元素,大约4分钟。

> 视频跳过 。

- 查看密码 Github
