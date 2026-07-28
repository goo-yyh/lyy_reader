# 魔术 React

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/00-magic-of-react

![React Fundamentals cover](../../images/01_fundamentals_01_cover.png)

2010年代初,Facebook出现了问题. 数千人抱怨"幽灵信息".

用户会看到"消息"图标上的1个小通知徽章,暗示他们有新消息. 但当他们点击它, **there wouldn't be anything new**只是旧消息

当时,UI有3个不同地点显示消息状态:

![Screenshot of the Facebook UI from 2014, showing a header with a chat icon and a red notification badge, a chat widget at the bottom, and a main view consisting of chat messages](../../images/01_fundamentals_01_01_screenshot_of_the_facebook_ui_from_2014_showing_a_header_with_a_chat_icon_and_a.png)

用户正在得到奇幻消息,因为UI的这3个部分由单独的视图提供动力,而这些视图正在脱离同步.

但Facebook是一个非常复杂的应用, 数十个团队都有数百名开发者合作, 每周都会出现新的边缘情况 导致幻影信息 就像是在玩恶作剧 每一次他们修一个虫子 就会有新的虫子出现

团队最终通过向实验性的新内部工具迁移来解决这个问题: React这个问题和许多其他问题一起消失了。

如果你有兴趣听到一个更详尽的版本,这个故事是由陈静在谈话中讲述的, [Rethinking Web App Development at Facebook](https://youtu.be/nYkdrAPrdcw?t=624)*.

---

真正神奇的东西 React 我们不必担心保持状态 JavaScript和我们的UI(在 DOM在同步。

与 React,我们正在描述 我们希望的UI是什么, 根据目前的应用状态。 React 拿上这些描述 并让它真实。

我开始建造与 React 2015. 我有幸在很多大型 React 包括可汗学院(Khan Academy),这是Facebook外最早向它迁移的大型应用程序之一,还有Unsplash,互联网最受欢迎的第250网站*.

老实说,我从来不想以任何其他方式建立动态网络应用程序。 一旦你变得自在 React它变成 *such* 一个强大的工具。

我太兴奋了,分享欢乐 React 与你为伴. 让我们开始吧!
