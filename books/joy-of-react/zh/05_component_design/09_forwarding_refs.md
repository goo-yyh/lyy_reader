# 转发参考文献

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/04-forwarding-refs

## (备选课程)

在上一个模块中,我们看到如何 [focus an input on mount using refs](https://courses.joshwcomeau.com/joy-of-react/03-hooks/05.04-running-on-mount).

内 React 18以及更早,当所有东西都包含在同一组件内时,这种技术就大有作用,但是当涉及多个组件时它就停止了作用. 如果我们想通过一个儿童部分的反驳,我们不得不跳过一个令人讨厌的呼号,即“前向参考”API。

开始于 React 19,但是,这已经不需要了! 抗体可以传给孩子 就像其他的道具一样

**This lesson was created before React 19 was released.** 为了展示所描述的问题,我已经“降级”了要使用的游乐场 React 18.

**Feel free to skip this lesson.** 除非您保留了使用旧应用程序 React 18岁或更早,
