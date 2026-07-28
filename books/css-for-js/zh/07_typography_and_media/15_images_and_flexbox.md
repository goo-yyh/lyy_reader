# 图像和 Flexbox

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/15-flexbox-interactions

由于图像标记基本上是怪异的,所以它与某些布局模式相互作用时,并不总是像我们所期望的那样表现. 这是 *especially* 当它涉及到 Flexbox.

例如,这里我们有一个在弹性容器中的图像。 尝试调整结果窗口的大小, 看看是否发生了什么奇怪的事情:

我们准备好了 `flex: 1`,设置 `flex-basis` 改为: `0`那么为什么它会用较小的窗户把容器溢出?

还有一个好奇心:我们有两个图像, 一个的消耗空间是其他的两倍。 看看窗子长大后会怎样

大多数开发者假设设置 `flex: 2` 将会使图像放大两倍, 因为这样的布局 :

你能理解吗? *why* 影像是像现在这样吗? 花几分钟考虑一下规则 Flexbox 以及如何在此适用。

我们将在此视频中探索:

> 视频跳过 。

## 练习

### 华丽的猫头鹰

你负责为新小说发行打造一个营销网页,展示一些发光的评论. 我们正在逐个模块建造,我们完成了"审查"部分.

将代码样本更新到下面,这样就可以了:

主要挑战在于 Flexbox 排版,但还有一个好对有: *the book should be truncated*。注意我们无法在GIF中看到书的左上角。

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```css
> main {
>   display: flex;
>   gap: 32px 0;
>   flex-wrap: wrap;
> }
>
> .image-wrapper, .reviews {
>   flex: 1;
> }
>
> .image-wrapper img {
>   width: 100%;
>   min-width: 300px;
>   object-position: -32px 0;
> }
>
> /* Everything else unchanged */
> ```
>
> ```html
> <main>
>   <div class="image-wrapper">
>     <img
>       alt=""
>       class="book-img"
>       src="https://courses.joshwcomeau.com/cfj-mats/whispering-owl.png"
>     />
>   </div>
>   <div class="reviews">
>     <!-- Reviews unchanged -->
>   </div>
> </main>
> ```
