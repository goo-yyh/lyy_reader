# Margin Collapse

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/11-margin-collapse-intro

前面我们提到过，margin 很像“个人空间”。假设我们想保持 6 英尺*的个人空间。

不过仔细想想，这 6 英尺其实可以被“共享”。如果每个人都有一个 6 英尺的气泡，我们并不真的需要相隔 12 英尺！

![An illustration of a bus shelter. A person stands waiting for the bus, wearing a winter coat. They have a circle showing their “personal space”.](../../images/02_rendering_logic_i_11_01_an_illustration_of_a_bus_shelter_a_person_stands_waiting_for_the_bus_wearing_a_winter_coat_they_have_a_circle_showing_their_personal_space.png)

![](../../images/02_rendering_logic_i_11_02_person_standing.png)

![](../../images/02_rendering_logic_i_11_03_person_walking.png)

拖动这个小人

（或者聚焦到他身上，然后按 Left/Right）

![](../../images/02_rendering_logic_i_11_04_arrow_diagonal_2.png)

Margin 的工作方式也类似：相邻的 margin 有时会“折叠”，并彼此重叠。

这可能导致一些意外的行为。我们来看一个例子。

> 视频已跳过。

如果你愿意，可以[打开同一个例子自己试一试](https://courses.joshwcomeau.com/demos/margin-collapse)。

