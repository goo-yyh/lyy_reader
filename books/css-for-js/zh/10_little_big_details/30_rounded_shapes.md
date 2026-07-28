# 圆形形状

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/08.02-round-shapes

那个 `polygon` 函数对切除直线形状很有用, 但是如果我们想要四舍五入的形状呢?

`clip-path` 支持两者 a `circle` 函数和一个 `ellipse` 函数 :

语法是这样的:

```css
.wrapper {
  clip-path: ellipse(
    xRadius yRadius at xPosition yPosition
  )
}
```

这实际上使它 像超级充电 `border-radius`。我们可以选择我们想要收割的元素的哪一部分。 我们可以创造出 有趣的离中心切割像这样:

像多边形的剪辑路径一样,我们也可以动画圆形剪辑路径! 尝试聚焦或徘徊在下面的图像上 :

> 路径定义
>
> 我们还可以说明 `path` 定义。 `path` 但是它允许我们绘制复杂的形状 来利用直线和曲线(使用弧线和贝塞尔线):
>

>
> 你可以多学点 `path` 和各种命令 [on MDN](https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/d#path_commands).
