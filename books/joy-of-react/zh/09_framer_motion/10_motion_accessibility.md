# 运动无障碍

Source: https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/05-accessibility

一般来说,我认为动议是任何网络应用的重要组成部分. 它能提供一种连续性感,使UI感觉更加有形. 也为我们提供了一个机会,

但并不是每个人都有同样的运动 对一些人来说,运动会引发诸如眩晕,恶心,以及疾病等生理症状.

操作系统提供了一个设置用户可以切换的功能,以禁用可能设置的动画:

![macOS system preferences showing the “Reduce Motion” setting](../../images/09_framer_motion_10_01_macos_system_preferences_showing_the_reduce_motion_setting.png)

在 macOS 上, 您可以在“ 显示” 下找到此设置 。 在Windows上,它是在“视觉效果”下。 您也可以在浏览器中复制这个设置; 更多关于这个动作。 Name

有一点好新闻坏新闻的情况

- 那个
  
  差劲
  
  消息是这个设置对网络动画没有效果. 它只禁用操作系统本身内的运动(如最小化窗口).
- 那个
  
  不错
  
  新闻是,我们可以通过网络访问这个设置,以媒体查询的形式!

工作的时候 CSS,我们只能对没有选择退出的用户应用过渡/键框动画:

```css
@media (prefers-reduced-motion: no-preference) {
  .some-elem {
    animation: swoop 700ms;
  }

  .some-other-elem {
    transition: transform 300ms;
  }
}
```

关于Motion,我们可以告诉它尊重用户的喜好,有一个特殊的组件, `MotionConfig`。这里是这样运作的:

```jsx
import React from 'react';
import { MotionConfig } from 'motion/react';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      {/* The entire application here */}
    </MotionConfig>
  );
}

export default App;
```

通过设置 `reducedMotion` 改为: `"user"`我们告诉动议服从 `prefers-reduced-motion` 媒体查询。 如果用户切换“Reduce Movement”设置,所有动画都将被禁用,元素将立即传送到新位置,而不是顺利滑翔。

我希望这个设定不存在动议。 这对我来说更有意义。 但是,由于它没有,我们需要自己设置它。

**I recommend wrapping this component around our entire application.** 下一课,我们来讨论如何设置这个 Next.js 应用。

## 模拟偏好减少动作

偶尔值得测试我们的应用程序, 要确保我们的应用仍然清晰,便于使用,即使动画被禁用.

与其在操作系统上大惊小怪,我们可以 *emulate* 此设置在浏览器中。

在 Chrome 中, 您可以通过启用调试器、 打开命令调色板( + Shift + P) 以及输入“ 减少” 来切换此设置 :

![Screenshot of the Chrome devtools, showing the option to emulate prefers-reduced-motion](../../images/09_framer_motion_10_02_screenshot_of_the_chrome_devtools_showing_the_option_to_emulate_prefers_reduced.png)

对于其他浏览器,您可以google“模拟偏好减速动作”来找到具体的指示。

**Let's give it a shot.** 下面,你会找到我们的 `Toggle` 使用 `MotionConfig` 以尊重用户的偏好。 你的任务是在浏览器演示工具中模仿“Reduce Movement”,

**Note:** 你需要这样 *refresh the iframe* 启用模拟后使用按钮。

```html
import React from 'react';
import { MotionConfig } from 'motion/react';

import Toggle from './Toggle';

function App() {
  const [isEnabled, setIsEnabled] = React.useState(false);
  
  return (
    <MotionConfig reducedMotion="user">
      <Toggle
        value={isEnabled}
        onChange={setIsEnabled}
      />
    </MotionConfig>
  );
}

export default App;
```

跳跃应该立即从一边跳到另一边:

等着瞧吧 `MotionConfig` 但如果你想再多练习一点 我建议先练习一下 并增加对减少运动的支持

## 越来越深

如果你想多了解一些这些东西 我有博客文章 [“Accessible Animations in React”](https://www.joshwcomeau.com/react/prefers-reduced-motion/)我们更深入地探讨为什么要注意我们的动画

还有一个钩 与运动, `useReducedMotion`,如果你想有更精细的纹理控制,它会有所帮助;而不是直接使动画失效,我们可以提供替代动画(例如使用不透明而不是运动). 你可以多学点 [the “useReducedMotion” documentation](https://motion.dev/docs/react-use-reduced-motion).

这么说吧,我觉得我们不需要 过于复杂。 只要你用这个 `MotionConfig` 本节所述组成部分以及 `prefers-reduced-motion` 任何媒体查询 CSS- 根据动议,你该走了
