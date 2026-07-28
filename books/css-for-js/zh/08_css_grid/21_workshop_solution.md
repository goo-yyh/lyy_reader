# 讲习班的解决办法

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/19.01-workshop-solution

> 溶液视频中的过期代码
>
> 自从拍摄这些解答视频以来,我把这个工作坊从创建-反应-应用转移到了 Vite,并更新 React 改为19个。 这需要对文件结构进行一些小的修改. 例如,文件扩展名已经从 `.js` 改为: `.jsx`从 Vite 不允许 JSX 简单 JS 文档。
>
> 那个 [solution code](https://github.com/css-for-js/new-grid-times-v2/compare/main...solution) 而不是影片中的内容。

## 作业1:标题

> 视频跳过 。

- 查看密码 Github

## 演习2:准备和波兰

这个练习有3个子任务,所以他们各自都获得了自己的视频:

### 文本切换

> 视频跳过 。

Discord 用户 Pawan 发现了这个问题的更优雅的解决方案: 而不是使用 `AbstractWrapper` 为了防止段落显示在椭圆以下,我们可以设定 `align-self: start` 在段落标签上。 这使得它无法伸展.

### 故事边框

> 视频跳过 。

### 意见

> 视频跳过 。

- 查看密码 Github

我还录制了一段快速视频,涉及使用 `white-space: pre-wrap` 在该项目中:

> 视频跳过 。

## 演习3:主故事网格

> 视频跳过 。

- 查看密码 Github

## 演练4:特写故事网格

> 视频跳过 。

**Correction:** 那个 `min-width: 220px` 声明会在窗口上造成大约500px宽的问题。 我们可以把它推进里面来修复它 `tabletAndUp` 媒体查询 :

```js
const SportsStoryWrapper = styled.div`
  @media ${QUERIES.tabletAndUp} {
    min-width: 220px;
  }
`;
```

- 查看密码 Github

> 更简单的方法?
>
> 这一解决办法包括: CSS:
>
> ```jsx
> const Wrapper = styled.div`
>   @media ${QUERIES.tabletAndUp} {
>     grid-template-columns: minmax(0px, auto);
>   }
> `;
> ```
>
> 我认为我之所以选择这个宣言,是因为我处于“沉思”的思维模式,但一名学生指出,下面的片段同样有效,而且更直截了当:
>
> ```jsx
> const Wrapper = styled.div`
>   @media ${QUERIES.tabletAndUp} {
>     grid-template-columns: 100%;
>   }
> `;
> ```
>
> 我们的目标是结束一个有限定宽度的单列(儿童网格可以使用),所以我们不需要参与 `minmax`.

## 练习 5: 页脚

> 视频跳过 。

- 查看密码 Github
