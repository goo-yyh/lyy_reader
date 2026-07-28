# 动画

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/08.01-animated-clip-path

即使是一个静止的财产, `clip-path` 这很酷。 它可以使用动画 `transition` 或者键框动画更酷!

**Try focusing or hovering over this triangle** 要看到效果:

为了 `transition` 工作,两者 `polygon` 定义的点数必须相同。 它通过内插每个点来发挥作用;在上述例子中,第一个点从(0%,100%)到(0%,50%),直接向上移动到可用高度的一半.

如果您真的想要在两个元素之间以不同的点数进行激活,则需要在同一点上添加多个点来欺骗. 例如,这里介绍如何将四点的“停止”按钮转换成三点的“游戏”按钮:

最终状态仍然有4个点,但中间两个点位完全相同,因此似乎产生了3边形.

动画 `clip-paths` 为独特的微互动和动画解锁一吨有趣的选项.

> 层层升级
>
> 你可能注意到一些奇怪的事情: 我们正在改变 `clip-path` 但是我们已经设定 `will-change: transform`为什么不呢? `will-change: clip-path`?
>
> 在Chrome(可能还有其他浏览器),设置 `will-change: transform` 将促进元素到自己的层次。 奇怪的是,设置 `will-change: clip-path` 没有同样的效果。 因此,需要在每个框架上涂上更大的表面面积.
>
> 在我的传闻经历中 `will-change: transform` 似乎将平均油漆时间从~20ms减少到~0.5ms。
>
> 顺便说一句,Chrome已经表示他们是 [working on implementing hardware acceleration for clip-path](https://developer.chrome.com/blog/hardware-accelerated-animations/).
