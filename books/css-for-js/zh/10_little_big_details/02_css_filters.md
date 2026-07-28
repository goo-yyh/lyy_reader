# CSS 过滤器

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/01-filters

CSS 过滤器可以让我们利用 可笑的力量 SVG 从内部过滤器 CSS以直截了当的弓形

如果您不熟悉 SVG , 它是一个图像文件格式, 允许我们使用一个 HTML- 就像语法:

让SVG如此强大的原因之一是 *rich filter API*.

SVG 过滤器往往非常复杂和难懂。 这里有个例子 SVG 用于创建滴影效果的过滤器 :

```html
<svg xmlns="http://www.w3.org/2000/svg">
  <filter id="drop-shadow">
    <feGaussianBlur in="SourceAlpha" stdDeviation="5" />
    <feOffset dx="4" dy="8" result="offsetblur" />
    <feFlood flood-color="hsl(0deg 0% 0% / 0.2)" />
    <feComposite in2="offsetblur" operator="in" />
    <feMerge>
      <feMergeNode />
      <feMergeNode in="SourceGraphic" />
    </feMerge>
  </filter>
</svg>
```

怎么会这样? - 我不知道 - 额...

这是很酷的事情,虽然: 我们可以访问这个 SVG 从内部过滤 CSS,使用一个 *much* 更容易理解的接口 :

```css
.box {
  filter: drop-shadow(4px 8px 5px hsl(0deg 0% 0% / 0.2));
}
```

CSS 大约一打普通电话 SVG 过滤器,通过使用过滤器功能,例如 `drop-shadow()`.

在接下来的课中,我们将探索其中的一些!
