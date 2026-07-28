# 动作驱动动画

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/10-action-driven-animation

当我们大部分人想动画的时候,我们想的是 *states*: 模式是开放的(`opacity: 1`)或关闭(`opacity: 0`). 我们用 CSS 向状态变化动画过渡。

这种思维方式的麻烦在于它没有区分 **actions**的过渡。 *opening* 模式与当年相同 *closing* 模式,因为这两种行动都是在同一两个州之间的过渡。 但这是真的理想吗?

这里有我们之前看到的示范, 但有一些新的控制。 尝试在不同的设置下玩入出转换 :

打开模式

# 哈罗世界

这是一个模式!

输入持续时间

输入计时函数

线性

轻松

简易

轻松退出

简易出局

轻松

退出时间

退出时间函数

线性

轻松

简易

轻松退出

简易出局

轻松

> 我喜欢的设置
>
> 没有正确/错误的答案,
>
> 在你尝试了这些选项后, 扩展到显示我选择的价值观和为什么:
>

>
> - 输入持续时间 :
>
>   500亿
> - 输入计时函数 :
>
>   轻松退出
> - 退出时间 :
>
>   250毫米口径
> - 退出计时函数 :
>
>   简易
>
> 我为入场动画保留了同样的500m持续时间,因为这个值感觉"恰好是正确的",但我将出场动画缩短到250m. 用户取消了模式,他们想回到自己在做什么! 我更喜欢快速退出值,这样元素就能脱离它们.
>
> 对于计时功能,我选择 `ease-out` 用于输入,使其在用户面前慢到停止。 而对于出口,我选择了相反的, 让它在出口时加速。

我们如何在行动的基础上创造过渡? 不幸的是,它并不总是那么直截了当。

如果动画是基于一个伪选手 `:hover`,我们可以做到这一点 通过使用不同的 `transition` 数值 :

当鼠标在元素旁休息时, `:hover` 声明适用,所以将给出输入动画 `transition: transform 150ms`。鼠标离开元素时,它会回到默认状态 `transition: transform 500ms`,并在退出动画中使用该过渡。

> 快速对慢值
>
> 在之前的模式例子中,输入动画是典型的速度,退出动画的速度要快得多.
>
> 不过,在这个按钮示例中,它被切换:输入动画快,退出动画慢.
>
> 为什么?
>

>
> 模式动画是"过渡"类型的动画,按照我们五类. 当用户用该模式完成时,他们需要向不同的页面过渡,而该过渡是一个阻塞过程;在动画完成之前,他们无法做任何事情. 因此,我希望它能迅速发生。
>
> 不过,就这个按钮动画而言,它是一种"feedback"类型的动画. 它们不会被阻断 直到按钮缩回正常大小 所以我们没有同样的担忧
>
> 但为什么要改变价值观? 我喜欢这些按钮快速跳到注意点 就像他们渴望被点击一样 对于退出动画,虽然,用户的注意力很可能在别处,所以我希望它更细腻,这样就逐渐淡出背景.
>
> 这一切都不是一成不变的;可以自由地使用不同的价值观! 这只是我自己的一套原则。

因此,我们已经看到如何设置自定义转换 基于 CSS 伪选手喜欢 `:hover`但在其他情况下我们如何做到这一点? 像模式的例子吗?

我们需要使用 JavaScript 以动态改变持续时间。 举个例子 React:

```jsx
const ENTER_DURATION = '500ms';
const EXIT_DURATION = '250ms';
const ENTER_EASE = 'ease-out';
const EXIT_EASE = 'ease-in';

function Modal({ isOpen, children }) {
  return (
    <Wrapper
      style={{
        '--transition-duration': isOpen
          ? ENTER_DURATION
          : EXIT_DURATION,
        '--timing-function': isOpen
          ? ENTER_EASE
          : EXIT_EASE,
      }}
    >
      <DialogContent>
        {children}
      </DialogContent>
    </Wrapper>
  )
}

const Wrapper = styled(DialogOverlay)`
  transition:
    transform var(--transition-duration) var(--timing-function);
`;
```

这是一个快速的草图,它留下了很多细节——你也可以 [check out a full, live example](https://courses.joshwcomeau.com/playground/modal-transitions).

为了更多地了解动作驱动动画,我 *highly* 建议查看Tobias Ahlin的博客文章, [Meaningful Motion with Action-Driven Animation](https://tobiasahlin.com/blog/meaningful-motion-w-action-driven-animation/)。它包括一吨动作驱动动画的例子。
