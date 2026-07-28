# 管弦乐

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/11-orchestration

在最后一课中,我们看到我们如何通过区分进出行动来改进模式动画。

我们可以改进这部动画 *sequencing it*.

再看看这个动画:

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

轻松退出

退出时间

退出时间函数

线性

轻松

简易

轻松退出

简易出局

简易

看上去还不错,但感觉有点机械化,有点僵硬。 我们可以大大改进这部动画 *orchestrating* 不同要素:

而不是同时发生的一切,个别的元素是错位的:

- 背景立即开始淡出,持续时间很长(1000ms).
- 模式等待250米,然后滑行超过400米
- 关闭按钮现在默认被隐藏,并被赋予自己独特的过渡. 它在600ms后开始动画,持续250ms.

我们可以在时间线上直观地看到,显示每个元素何时开始和完成. 以下是输入动画:

![A timeline showing the 3 moving elements, and when they start/stop](../../images/09_animations_12_01_a_timeline_showing_the_3_moving_elements_and_when_they_start_stop.svg)

出道动画的顺序如下:

![A timeline showing the 3 moving elements, and when they start/stop](../../images/09_animations_12_02_a_timeline_showing_the_3_moving_elements_and_when_they_start_stop.svg)

可能看起来是过度杀戮,但这种关注到细节的级别是制作下一级动画的关键. 这是秘密酱汁。

像苹果这样的公司理解这一点。 他们的动画 *so many little orchestrated details*。举例来说,当你把搜索栏的焦点放在 [apple.com](https://www.apple.com/ca/mac/):

以下是我发现的细节列表:

1. 一个背景逐渐消失
2. 标题导航逐渐淡出, 从被点击的图标向外突起
3. 滴滴会逐渐消失
4. 滴滴项目一旦可见就分别滑入
5. 搜索输入和关闭按钮滑入, 在下拉上方

## 执行协调

那么,我们如何利用管弦乐? 有许多三角形。

以下是我们系列模式动画的高级素描,使用 React:

```jsx
function Modal({ isOpen, handleDismiss, children }) {
  return (
    <Wrapper>
      <Backdrop
        style={{
          opacity: isOpen ? 0.75 : 0,
          transition: 'opacity',
          transitionDuration: isOpen
            ? '1000ms'
            : '500ms',
          transitionDelay: isOpen
            ? '0ms'
            : '100ms',
          transitionTimingFunction: isOpen
            ? 'ease-out'
            : 'ease-in',
        }}
        onClick={handleDismiss}
      />
      <DialogContent
        style={{
          transform: isOpen
            ? 'translateY(0vh)'
            : 'translateY(100vh)',
          transition: 'transform',
          transitionDuration: isOpen
            ? '400ms'
            : '250ms',
          transitionDelay: isOpen
            ? '250ms'
            : '0ms',
          transitionTimingFunction: isOpen
            ? 'ease-out'
            : 'ease-in',
        }}
      >
        <ButtonWrapper>
          <CloseButton
            onClick={handleDismiss}
            style={{
              opacity: isOpen ? 1 : 0,
              transform: isOpen
                ? 'translateY(0)'
                : 'translateY(25%)',
              transition: 'opacity, transform',
              transitionDuration: '250ms',
              transitionDelay: isOpen ? '600ms' : '0ms',
            }}
          />
        </ButtonWrapper>
        {children}
      </DialogContent>
    </Wrapper>
  )
}
```

因为我们需要单独的进/出动画,我们需要为一组基于是否 `isOpen` 被设定为真实。

无可否认的是 这东西会弄得一团糟 当我拥有这么多属性时, 我喜欢把它们嵌入一个帮助器函数中, 这样动画设置就不会妨碍理解整个结构/业务逻辑:

```jsx
function Modal({ isOpen, handleDismiss, children }) {
  const {
    backdropStyles,
    modalStyles,
    closeButtonStyles
  } = getTransitionStyles(isOpen);

  return (
    <Wrapper>
      <Backdrop
        style={{
          opacity: isOpen ? 0.75 : 0,
          ...backdropStyles,
        }}
        onClick={handleDismiss}
      />
      <DialogContent
        style={{
          transform: isOpen
            ? 'translateY(0vh)'
            : 'translateY(100vh)',
          ...modalStyles,
        }}
      >
        <ButtonWrapper>
          <CloseButton
            onClick={handleDismiss}
            style={{
              opacity: isOpen ? 1 : 0,
              transform: isOpen
                ? 'translateY(0)'
                : 'translateY(25%)',
              ...closeButtonStyles,
            }}
          />
        </ButtonWrapper>
        {children}
      </DialogContent>
    </Wrapper>
  );
}

function getTransitionStyles(isOpen) {
  /* Return 3 objects, one for each animated element */
}
```

我漏掉了那些内容 `getTransitionStyles` 函数。 [View the complete, live demo](https://courses.joshwcomeau.com/playground/modal-orchestrations).

它超出了本课程的范围, 但动画库喜欢 [React Spring](https://react-spring.io/) 和 [GSAP](https://greensock.com/gsap/) 还可以更容易地协调多个移动元素.

> 过渡结束事件
>
> 另一种管理管弦乐的方法是使用 `transitionEnd` 活动。
>
> 我们可以像其他任何事件一样将事件听众捆绑起来:
>
> ```js
> element.addEventListener('onTransitionEnd', () => {
>   // Whenever a transition completes on the target element,
>   // this function will be called.
> });
> ```
>
> 我们指示一个动画片 开始另一个动画片结束的时刻 这可以清理我们的代码, 并更容易解释 元素之间的关系。
>
> 缺点在于其灵活性较低. 我不总是想等待一个元素停止移动 直到另一个元素开始! 在上述例子中,我们的模式开始滑动,而背景却在逐渐消失。 没有办法做到这一点 `transitionEnd`.
>
> 如果你有兴趣开发你的动画技能集,这个工具在工具带里值得使用,但它当然不能取代过渡延迟.
