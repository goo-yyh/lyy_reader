# 圆形半径

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/02.02-circular-radius

假设我们想制作这种圆角:

**Try resizing this element** 以观察角落如何表现 形状的变化。 您应该可以通过拖曳右下角( 在桌面上) 来调整大小 。

这个元素的酷点在于它的角总是对称和循环的. 他们从不伸进椭圆形

与此相对照,请检查这个可以产生椭圆的示例,除非元素是一个完美的方块:

如果我们知道元素的确切宽度和高度,我们可以设定 `border-radius` 至该数额的一半。 但是,如果容器大小是动态的,就像这里一样呢?

有个黑手党的简单办法 *very very large* 编号 :

这就是为什么这个工作: `border-radius` 算法有一个内置的极限:它不会让角生长得如此之大以至于它们互相碰撞.

如果我们的元素是200×100,每个角的最大半径将是: `50px`数学上他们不可能变大:

边框线

我们设定的数字有多高并不重要;如果数字大于50,那也不会有什么区别,因为角落只是不能再生长了. 两人相遇.

那为什么不把它设为50px? 50px只是魔法数字 如果我们的容器是100px高。 如果容器为1000px乘以800px,那么魔法编号为400px.

这就是为什么我选择了5000px;这是不现实的庞大. 它会产生我想要的结果, 即使应用到一个相对大的元素。

## 不对称圆

好吧,还有一个谜题:如果我们想创造这种形状呢?

和以前一样,我们的角落是圆形的,它们随着元素的大小和形状的变化而随着元素的大小和形状的大小而放大. 除了这一次,它们并不对称;顶角比底角大5×.

我们可以通过选择大,不对称的值来做到这一点:

```html
<style>
  .card {
    width: 200px;
    height: 100px;
    border: 3px solid hsl(225deg, 12%, 40%);
    border-radius: 5000px 5000px 1000px 1000px;
  }
</style>

<article class="card"></article>
```

当给定过大的值时,浏览器会将其夹住,并尽力保持它们之间的比例. 实际上,这就像 `flex-grow` 数字,而不是绝对像素值*。

我们可以看到这个算法是如何运作的:

顶半径

下半径

两角触动时,当结合半径超过元素高度时,像素值成为假设值.

这种行为是 [described in the specification](https://www.w3.org/TR/css-backgrounds-3/#corner-overlap),并被所有浏览器忠实执行! 这样你就可以用这个把戏 不必担心你所依赖的是一个未知的黑客。

## 使用 vmax 代替

Discord用户Micha分享了一个相当酷的现代方法来完成这个任务. 与其选一个专横的庞大数字,不如选一个 `100vmax`:

```html
<style>
  .card {
    border-radius: 100vmax;
  }
</style>

<div class="card"></div>
```

我们学到的 [earlier in the course](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/11-viewport-units),则 `vmax` 单位将在 `vw` (视频)和 `vh` (Viewport Height),取决于哪个更大. 基本上,每个 `vmax` 单位在景观方向时等于窗口宽度的1%,在肖像方向时等于窗口高度的1%。

通过将角半径设定为景点最大面积的100%,我们保证只要景点本身小于景点本身,它就会比元素大.

归根结底,这是同样的事情 设置 `border-radius: 10000px`但它感觉有点少 黑客对我来说。
