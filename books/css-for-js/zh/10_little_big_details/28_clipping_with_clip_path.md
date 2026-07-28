# 用剪辑路径剪切

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/08-clip-path

最受贬低的 CSS 属性是 `clip-path`这是 *incredible*.

`clip-path` 允许我们修剪一个 DOM 节点为特定形状. 例如,这里我们可以用它来创建三角形:

喜欢 `transform` 财产, `clip-path` 对布局没有任何影响。 一个元素 `clip-path` 应用将仍然占用在 DOM.

很久以来,我们不得不依靠黑客的伎俩,比如使用透明的边框来创造形状 CSS这些天,这是 *way easier* 与 `clip-path`.

有几种方法可以使用 `clip-path`但是现在我们把注意力放在 `polygon()` 函数。

此功能依赖于坐标系统. 我们会在录像里探索这个系统:

> 视频跳过 。

**Correction:** 在绘制对角小时玻璃形状时,我根据我如何添加点来按错误顺序绘制点。 应该从左到右 *top* 到底边。

> 饼干
>
> 使用 `polygon` 函数,我们可以手动提出三角形或小时镜等简单形状的值。 但如果我们想要更复杂的东西呢?
>
> 一个由贝内特·费利创造的美妙工具 让我们创造 `clip-path` 使用动态交互的 UI 字符串。
>
> [Learn more in the Treasure Trove](https://courses.joshwcomeau.com/css-for-js/treasure-trove/001-clippy)

> 浏览器支持
>
> `clip-path` 支持横跨 [all major browsers](https://caniuse.com/css-clip-path)和很多好东西一样 互联网探索公司不支持它
>
> 从技术上讲,财产只在Chrome和Safari中得到部分支持,但这个课中的所有内容都得到了所有浏览器的支持. "Partial support"是指我们不能参考外部SVG中定义的路径,这是我们不需要担心的边缘情况.
