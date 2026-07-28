# 布局动画

Source: https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/03-layout-animations

视频摘要

> 这是一个必须观看的视频
>
> 这段视频将难以总结,因为它涉及到许多编舞和视觉解释中的修饰. 提供这个摘要是为了提醒你,视频覆盖的内容,而不是作为视频的替代.

在这个视频中,我们探索如何使用布局动画来激活一个绿色的盒子,这个盒子通过在一首歌上转动而得到"最大". `maximized` 类 :

```css
.wrapper {
  width: 180px;
  height: 180px;
  /* Cosmetic styles omitted for brevity */
}

.maximized {
  position: absolute;
  inset: 0;
  width: revert;
  height: revert;
}
```

默认情况下,我们立即从一个布局切换到另一个布局,产生一个相当热闹的经验:

不幸的是,没有办法 动起来这种事情 CSS 过渡。 我们不会把属性从一个值滑到另一个值,而是将整个属性交换出去!

为了解决这个问题,我们需要使用 *layout animation*摩托的杀手特征

首先,我们将作出以下修改:

```jsx
import { motion } from 'motion/react';

function App() {
  const [isMaximized, setIsMaximized] = React.useState(false);

  return (
    <>
      <motion.div
        layout={true}
        className={`wrapper ${isMaximized ? 'maximized' : ''}`}
      />

      <button onClick={() => setIsMaximized(!isMaximized)}>
        Toggle
      </button>
    </>
  );
}
```

那个 `layout` Prop告诉Motion神奇地激活任何布局变化,它使用现代,精密的FLIP技术来完成这个任务.

理解FLIP技术超出了本课程的范畴,你不应该为了使用Motion来理解它,但是如果你好奇的话,我在这个视频下分享了一些链接,你可以在那里学到更多的东西.

“Cliff Notes”版本是,我们确定原始状态的大小/位置,然后确定最终状态的大小/位置。 我们用大小和位置来计算它们之间的“德尔塔”,然后使用 CSS `transform` 从原来的州到新的州

正如我们在上一课中看到的, 我们可以定制 过渡与 `transition` 螺旋桨。 我应用了我自己的定制弹簧:

```jsx
<motion.div
  layout={true}
  transition={SPRING}
  className={`wrapper ${isMaximized ? 'maximized' : ''}`}
/>

const SPRING = {
  type: 'spring',
  stiffness: 200,
  damping: 40,
};
```

**Layout animations have a steep learning curve.** 没那么简单 `layout` 道具和让一切工作。 如果你试图在自己的项目中使用这个, 你可能会碰到一些怪怪的怪怪的 / 事情不像你预期的那样。

在引擎盖下,运动是 *incredibly* 复杂,有时, 复杂 渗出,成为一个问题 我们必须处理。

最常见的问题是动画元素何时有内容. 例如,如果我们加入"你好世界"的文字,我们会发现它会扭曲:

事情之所以发生 是因为 CSS 通过向图形卡发送原始像素数据来转变工作. 举例来说, `transform: scale(2)` 将所有东西都伸展到原来的大小的两倍。 基本上,你可以把它当成一个截图 DOM一个被拉伸和扭曲的图像。

幸运的是,有一个解决方案。 我们需要用一个 *nested* 布局动画 :

```jsx
<motion.div
  layout={true}
  transition={SPRING}
  className={`wrapper ${isMaximized ? 'maximized' : ''}`}
>
  <motion.p layout="position">
    Hello world
  </motion.p>
</motion.div>

const SPRING = {
  type: 'spring',
  stiffness: 200,
  damping: 40,
};
```

我们用新的文字包起来 `motion` 组件。 我选择使用 `motion.p` 因为它是最适切的 但是这个技术可以和任何 DOM 键。

我们准备好了 `layout="position"`因为我们只想调整元素的位置 而不是大小 那个 `layout` 属性取3个值:

- "姿势"
  
  ——使用
  
  翻译
  
  .
- "尺寸"
  
  ——使用
  
  缩放
  
  .
- 真实
  
  ——使位置和大小都动起来.

这样做后,案文不再扭曲:

有意思 如果我们检查一下 `<p>` 在过渡期间,我们看到 `scale` 价值 *is* 被操纵:

本款属于父母一方 `<motion.div>`,而该父母正与 `scale()`。为了避免文本被扭曲,我们必须适用 *opposite* 缩放,取消变换。

嵌入式布局组件往往是必要的,以防止这样的扭曲问题.

现在,让我们假设我们想 将文字放在文字盒里。 我们可以在 CSS 与 `text-align: center`.

这会产生一种怪异的效果:

之所以发生这种情况,是因为Motion实际上对个体角色的地位一无所知. 它只知道我们的立场 `<p>` 框中输入。 而这个框会根据状态变化大小:

![Screenshot of the devtools showing a paragraph that is 148px wide, inside a narrow green box](../../images/09_framer_motion_04_01_screenshot_of_the_devtools_showing_a_paragraph_that_is_148px_wide_inside_a_narro.png)

![Screenshot of the devtools showing a paragraph that is 516.8px wide, inside a wide green box](../../images/09_framer_motion_04_02_screenshot_of_the_devtools_showing_a_paragraph_that_is_516_8px_wide_inside_a_wid.png)

我们需要做的是缩小 `<p>` 这样它就能清晰地围绕角色。 有几种方法可以做到这一点, 但我更喜欢使用 Flexbox 关于父母:

```css
.wrapper {
  display: flex;
  justify-content: center;
  align-items: flex-start;
}
```

完成这项工作后,该段将文字围起来:

![Screenshot of the devtools showing a paragraph that is 130px wide, inside a wide green box. The paragraph wraps neatly around the “Hello world” text.](../../images/09_framer_motion_04_03_screenshot_of_the_devtools_showing_a_paragraph_that_is_130px_wide_inside_a_wide.png)

当我们测试出来,事情是 *better*但他们还是有点古怪:

问题是 **transition settings aren't inherited.** 父母亲 `<motion.div>` 有我们的习惯 `SPRING` 设置,但孩子没有。 因此它们都根据不同的春季设置来进行动画制作.

我们可以通过复制 `transition` 给孩子的道具:

```jsx
<motion.div
  layout={true}
  transition={SPRING}
  className={`wrapper ${isMaximized ? 'maximized' : ''}`}
>
  <motion.p
    layout="position"
    transition={SPRING}
  >
    Hello world
  </motion.p>
</motion.div>

const SPRING = {
  type: 'spring',
  stiffness: 200,
  damping: 40,
};
```

我们的动画就是 *finally* 完毕 看上去还挺滑的:

运动是令人难以置信的酷, 它打开了很多门 在什么是可能的。 同时,虽然这个工具并不容易使用. 带有布局动画的旅程涉及许多速度突起,当动画没有做我们想要的事时,往往会令人沮丧,我们也不知道为什么.

但有一条光明线:如果是的话 *trivial* 做排版动画 每个人都会做 它们会成为网络的一个标准部分, 桌子的桩子,一个精心建造的产品。

因为它们是非三角形的,也非常罕见. 并且因为它们是罕见的,它们能捕捉到用户的注意力. 精心执行的布局动画是一个令人愉快的惊喜.

所以,尽管它并不总是平滑的航行, 我绝对认为它值得对运动感到舒适。

> 视频跳过 。

> 一点澄清
>
> **Clarification:** 在录像中,我提到运动使用“FLIP”技术。 我最近得知这不太对劲;FLIP只处理位置,而不是大小. 相反,它使用了一种称为“抛射投影”的东西,这是FLIP的精神继承者。 这是一个非常相似的想法,但更为精密.
>
> 如果你愿意多学点的话,我有足够的资源来应付这些事情!

嘘! 我们在那个视频中覆盖了很多地方。 以下是一些关键外卖:

- 我们用
  
  版式
  
  启用布局动画的道具
  
  动议
  
  组件。
- 版式
  
  可设置为
  
  "姿势"
  
  ,
  
  "尺寸"
  
  ,或
  
  真实
  
  (无论是位置还是大小).
- 使用布局动画
  
  CSS 转换
  
  ,基本上将该元素当作是
  
  图像
  
  。如果该元素包含文字或其他元素,则可能造成扭曲。 我们来解决这个问题
  
  筑巢
  
  移动组件,以“取消”这些转换。
- 运动对所有元素使用边框. 它不知道每个角色在一个段落中的位置. 为了避免出现问题,我们应该围绕其特点“缩小”内容。
- 过渡设置没有被继承; 请确定复制
  
  过渡
  
  从父母到孩子的道具,这样他们就都使用相同的弹簧参数.

**Here's the playground from the video.** 我强烈建议花几分钟的时间去修理它。 看看你能不能开始建立直觉 如何运作:

```html
import React from 'react';
import { motion } from 'motion/react';

function App() {
  const [isMaximized, setIsMaximized] = React.useState(false);

  return (
    <>
      <motion.div
        layout={true}
        transition={SPRING}
        className={`wrapper ${isMaximized ? 'maximized' : ''}`}
      >
        <motion.p layout="position" transition={SPRING}>
          Hello world
        </motion.p>
      </motion.div>
      
      <button onClick={() => setIsMaximized(!isMaximized)}>
        Toggle
      </button>
    </>
  );
}

const SPRING = {
  type: 'spring',
  stiffness: 200,
  damping: 40,
};

export default App;
```

> 预览不断刷新!
>
> 使用布局动画的游乐场停用“热装填器”。 因此,你所做的每一次更改都会引起整页重载.
>
> 我承认这很烦人 但不幸的是 这很有必要 布局动画在交换代码时经常会断开,并可以导致 *super* 混淆了代码正确但动画似乎不起作用的情况.

> 额外资源
>
> 如果你想更多地了解 如何在地球上运动的魔法, 我有几种资源 你可以检查出来:
>
> - 内置运动的布局动画
>
>   ,马特·佩里(英语:Matt Perry (create of Motion))的演讲.
> - FLIP 您的动画
>
>   有关这些技术的原始博客文章,
> - “拯救网络,16毫秒一次”
>
>   几年前我讲过动画表演 它应该帮助你理解运动为什么使用变形而不是像宽度/高度这样的更敏感属性.
>
> 说清楚,你不需要理解这些东西 才能有效地使用运动! 这些资源是作为可选的深度潜水提供, 对那些好奇这些东西是如何工作的。

> 查看过渡 API 吗 ?
>
> 最近,谷歌的一队优秀人 一直在研究一个叫做 *View Transition API*.
>
> 这个API使我们能够在路线之间以及州与州之间实施本土式的过渡. 在理论上,它可以做许多和"运动"一样的事情!
>
> 这非常令人兴奋的API, 查看过渡不支持中断; 如果布局随着元素的过渡而改变, 它会立刻传送到最后的位置和动画中, 也就是超音速。 动议更能处理同样的情况
>
> 也值得考虑浏览器支持。 当我在2025年中写这个的时候, 视图过渡正坐在 [87% support](https://caniuse.com/?search=View%20Transition%20API)他们最近降落在萨法里,
>
> 而非替代工具!
