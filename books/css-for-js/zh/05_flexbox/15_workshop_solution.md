# 讲习班的解决办法

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/14-workshop-solution

> 溶液视频中的过期代码
>
> 自从拍摄这些解答视频以来,我把这个工作坊从创建-反应-应用转移到了 Vite,并更新 React 改为19个。 这需要对文件结构进行一些小的修改. 例如,文件扩展名已经从 `.js` 改为: `.jsx`从 Vite 不允许 JSX 简单 JS 文档。
>
> 那个 [solution code](https://github.com/css-for-js/sole-and-ankle-v2/compare/main...solution) 而不是影片中的内容。

这里面有很多不同的移动片段! 让我们依次探索它们。

## 练习1:超级头目

> 视频跳过 。

- 查看密码 Github

> 高度修正
>
> 在解决方案中,我们明确设定了超级头盔的高度:
>
> ```jsx
> const Wrapper = styled.div`
>   height: 40px;
> `;
> ```
>
> 如果用户将默认字体大小突起,这会造成问题. 相反,我们应该要么设置 `min-height: 40px` (以便它能够在必要时增长),或 `height: 2.5rem` (使其以字体大小平稳地缩放).

## 作业2:标题

> 视频跳过 。

- 查看密码 Github

如第一演习所述,我们不应该设置 `height` 以像素表示。 我更新了这个解决方案 用rem斯。

## 演习3:壳牌

> 视频跳过 。

- 查看密码 Github

## 演习4:偷窥者 Grid

这个练习有两个不同的部分,所以分为两个不同的视频!

### A部分: Grid 编程 Flexbox

> 视频跳过 。

- 查看密码 Github

**Correction:** 在6分钟左右,我提到元素坐在一线,因为 `flex-shrink`事实上,他们压缩这么多的原因是 `flex: 1` 另设 `flex-basis` 改为: `0`.

### B部分:价格和旗帜

> 视频跳过 。

- 查看密码 Github

**Correction:** 旗帜中的字体大小应该是 `${14 / 16}rem;`没有 `${14 / 18}rem;`.

> 遗忘:边界半径!
>
> 所以,有一件事我完全忽略了: 设计在鞋的影像上绕了角! 对不起。
>
> 我们可以用以下方法解决这个问题: `border-radius` 声明 :
>
> ```jsx
> // ShoeCard.js
> const Image = styled.img`
>   width: 100%;
>   border-radius: 16px 16px 4px 4px;
> `;
> ```
>
> 我从法格玛的设计中得到这些价值:
>
> ![](../../images/05_flexbox_15_01_figma_radius.png)
>
> 通过将边线射线直接应用到图像上,我们避免了潜在的并发症(替代办法是将其应用到图像上)。 `<Wrapper>` 然后用 `overflow: hidden`但也将会剪断我们可爱的旗帜!
