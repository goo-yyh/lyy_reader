# 选择

Source: https://courses.joshwcomeau.com/css-for-js/03-components/19-workshop-select

下一个在名册上,a `Select` 组件。

> 一个有用的提示
>
> 这项工作最具挑战性的部分是: `<select>` 标记有一个内置的chevron。 为了使用 `<Icon>` 已经提供,我们需要隐藏这个默认字符!
>
> 读取提示 :
>

>
> 我们学到的 [in Module 2](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/18-hidden-content#opacity),则 `opacity` 属性允许我们使元素隐形。 与 `display: none`然而,元素并没有从 DOM。我们仍然可以聚焦并点击元素,好像它可见一样!
>
> 所以:一个可能的解决办法就是让本地人 `<select>` 无形元素 `opacity`,并将其堆放在我们自定义的用户界面前,以便它仍然收到点击。

> 视频跳过 。

[View the solution code on Github](https://github.com/css-for-js/mini-component-library/blob/solution/src/components/Select/Select.js)

> 一个重要的更正
>
> 在视频中,我漏掉了一个非常重要的宣言:
>
> ```js
> const NativeSelect = styled.select`
>   position: absolute;
>   top: 0;
>   left: 0;
>   width: 100%;
>   height: 100%;
>   opacity: 0;
>   appearance: none;
> `;
> ```
>
> 在萨法里 `<select>` 标记有默认的高度,不能被覆盖 `height` 属性。 那个 `appearance` 属性删除此限制。
>
> 若不使用 CSS 预处理器,您可能希望使用 `-webkit-appearance` 改为 `appearance`编辑 `appearance` 属性是 [supported in Safari 15.4+](https://caniuse.com/css-appearance)但还有很多人在Safari的旧版本上

影片中的重要内容:

## 甜点

一般来说,开发者在设计时选择两种策略之一。 `<select>` 元素 / 创建单选输入 :

1. 带土生土长
  
  <select>
  
  元素和样式,承认某些事物(如图标)不能定制,并且会因平台而异
2. 完全从零开始建造,这是在考虑移动装置和无障碍时面临的一项艰巨挑战

对于像 `<select>` 和 `<input type="file">`,第三个选项存在: 我们可以保留原生输入,但设置为隐形. 我们可以创建任何我们想要的演示文稿,当用户点击窗体控件时,真正的输入就会被激活,保留这些元素带来的巨大的跨平台,可访问的UX.

## 相邻的兄弟姐妹组合器

CSS 提供一种基于兄弟姐妹的元素样式方法: [the adjacent sibling combinator](https://developer.mozilla.org/en-US/docs/Web/CSS/Adjacent_sibling_combinator).

这样,当真正的元素被聚焦时,我们就能够样式化我们的演示元素:

```jsx
const NativeSelect = styled.select`
  /* styles */
`;

const PresentationalBit = styled.div`
  ${NativeSelect}:focus + & {
    outline: 1px dotted #212121;
    outline: 5px auto -webkit-focus-ring-color;
  }

  ${NativeSelect}:hover + & {
    color: ${COLORS.black};
  }
`;
```

请注意,在保持单一的样式来源方面,我们仍然遵循同样的最佳做法;所有影响样式的样式 `PresentationalBit` 仍然保存在相关的样式元素中。

还有 [*general* sibling combinator (~)](https://developer.mozilla.org/en-US/docs/Web/CSS/General_sibling_combinator),它的工作原理大致相同,但不需要元素直接相邻.

(最后,命令很重要: `div ~ p` 只会影响 `p` 标签来了 *after* `div` 标记。 )

> 恢复本地选择
>
> 几个学生写到,说他们找到了实现设计的方法 而没有隐藏本地人 `<select>`.
>
> 通过应用 `appearance: none`默认的chevron被剥离。 然后我们可以包括我们自己的 `<Icon>` ,并让它绝对位置 坐在前面 `<select>`.
>
> 这种方法行之有效,但有些方面需要意识到:
>
> - 因为
>
>   <Icon>
>
>   正在坐着
>
>   在前面 :
>
>   会 议 日 程 和 议 程
>
>   <select>
>
>   ,它有可能阻断点击,如果用户碰巧点击图标所在的位置。 我们可以通过应用来解决这个问题
>
>   指针事件: 无
>
>   我们将会更多地了解这个地产
>
>   模块9
>
>   .
> - 因为
>
>   <select>
>
>   用于布局计算,它将根据最长选项的长度拉长(而不是根据当前选定的选项进行动态调整大小)。 这不一定是一个问题,但它是值得注意的。
> - 外观
>
>   有相当好的浏览器支持, 虽然它缺少 Internet Explorer。 如果你没有使用预处理器,你会想要包含
>
>   - 网球出现
>
>   属性,以拉动浏览器支持
>
>   从~88%到~98%
>
>   .
>
> 但是,这是一个绝对有效的 解决问题的办法!
