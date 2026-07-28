# 授权样式

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/03.03-delegating-styles

视频摘要

假设我们在构建一个低级组件,比如按钮,DatePicker,或者滑板.

对于这样的低级组件,我们往往希望确保消费者能够应用自定义风格. 低级组件往往被大量使用, 在许多不同的情况下, 作为不同设计的一部分, 如此的概率,我们需要调整它们以适应。

在这个例子中,我们将建立一个 `VolumeSlider` 消耗低水平的组件 `Slider` 组件,我们希望更新它,以便提供滑动手柄的自定义样式。

有多种方法可以做到这一点。 让我们看看两个选择。

**Option 1: Granular props**

```jsx
function Slider({
  label,
  handleSize,
  handleColor,
  handleActiveColor,
  ...delegated
}) {
  const id = React.useId();

  return (
    <div className={styles.wrapper}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input
        {...delegated}
        type="range"
        id={id}
        className={styles.slider}
        style={{
          '--handle-size': handleSize,
          '--handle-color': handleColor,
          '--handle-active-color': handleActiveColor,
        }}
      />
    </div>
  );
}
```

在这个版本中,我们揭露了三个化妆品相关道具: `handleSize`, `handleColor`,以及 `handleActiveColor`消费者可以这样通过这些道具:

```jsx
<Slider
  handleSize={12}
  handleColor="green"
  handleActiveColor="lightgreen"
/>
```

这是一个完全有效的选择,但这不是唯一的选择。 让我们考虑一个选择:

**Option 2: supplying a custom className**

```jsx
function Slider({
  label,
  className = '',
  ...delegated
}) {
  const id = React.useId();

  const sliderClassName = `${styles.slider} ${className}`;

  return (
    <div className={styles.wrapper}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input
        {...delegated}
        type="range"
        id={id}
        className={sliderClassName}
      />
    </div>
  );
}
```

在这个选项中,我们创建一个合并 `sliderClassName` 将内置样式与任何用户提供的样式合并。

为了应用自定义样式,消费者可以这样做:

```jsx
<Slider className={styles.volumeSlider} />
```

> 视频跳过 。

**My question for you:** 你更喜欢哪种选择,为什么? 每一种办法的利弊如何?

这是录影带里的沙盒 要你用:

---

好吧,让我们谈谈权衡!

我首先要说的是 **there is no consensus in the React community.** 人们有 *strong opinions* 关于这个。

这些方法之间的巨大区别是: **how much power is granted to the consumer.** 使用类Name 选项, 开发者可以应用 *any* CSS 他们想要 `<input>` 标记。 比如说,有一点 CSS,我们可以强迫它是一个垂直滑动器:

```html
/*
  You can learn more about this technique on MDN:
  https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_writing_modes/Vertical_controls
*/
.verticalSlider {
  width: 1rem;
  writing-mode: vertical-lr;
}
```

通过揭露 `className` 但这是好事还是坏事?

老实说,无论怎样,我都能提出一个相当好的论点。 让我们看看双方,

## 具体道具的论据

在建造低层组件时,我们可能按照 *design system*.

就像我们 [learned earlier](https://courses.joshwcomeau.com/joy-of-react/04-component-design/02-component-libraries#design-systems),一个设计系统是一个文件,为每个组件的使用提供指导方针和规则。 它规定了允许哪些修改,哪些修改是 *not* 允许。 我们执行的组件只应允许设计系统中指定的定制。

也就是说, **we want to make sure that developers “color within the lines”.** 通过揭露 `className` prop,一个无赖的开发者可以从根本上改变这个组件的样式,将其弯曲成他们喜欢的形状,违反了设计系统.

一个专业的外观应用是一个一致的,其中每个滑动实例都是视觉集的一部分. 带着 `className` prop,该应用最终会失去这种一致性.

组件是用来封装标记,逻辑, *and styles*。如果开发者可以应用他们想要的任何样式,那么我们就不会真正有封装。 如果开发者可以任意使用美学,那么拥有设计系统有什么意义?

设计系统是活的,呼吸的文件,我们随时可以随着要求的变化更新. 但允许开发者应用任何 CSS 他们喜欢这些组件。

## “类名”道具的论据

在现实世界中,"特定的道具"方法往往变得完全不灵敏.

我们在上面的例子中增加了3个道具,但这仅仅是冰山的一角. 例如,如果我们想让消费者指明 *hover* 颜色? 或者,如果我们想要定制 手柄大小,*but only for a specific *媒体查询?***

CSS 是一个巨大的,无序的语言。 我们可以用50+道具结束, 这将是一个噩梦维护, 完全没有乐趣消耗。 每块新道具是另一块加在塔顶的JengaTM砖.

另外,设计师还有创造例外和一次性的诀窍. 在他们想出一个合法使用的案子之前 很快就能解决我们的具体道具 然后怎样?

以下是经常发生的情况:开发者会“深入到周围” React 全部,并应用任何 CSS 他们需要:

```css
/* HACK: Apply rotation to Slider component */
.some-wrapper form input[type="range"] {
  margin: 50px !important;
  transform: rotate(90deg) !important;
}
```

记住,我们不能阻止开发者应用 CSS 给特定元素! 无论我们是否有 `className` prop,一个坚定的开发者仍然可以应用他们想要的任何风格.

或者,也许更糟的是,他们会决定创造 *their own* 构成部分, `SliderAlt`,这95%是相同的, 但与此不同。 一些代码库有多种近似组件,因为道具接口对于它们来说不够灵活.

提出几个与风格相关的道具,对于每一个可能的使用案例都有效,这实在是不现实的. 现实世界太乱了

## 我的货

好吧,我尽力总结了两组争论! 但我觉得呢?

曾为试图限制应用定制风格能力的团队工作过,但只是没有效果. 现实世界真的太乱了,而且 CSS 实在是太大了,又无序。 **So I like to add a `className` prop.**

一个无赖的开发者可以应用任何东西 CSS 他们想要把组件弯曲成无法辨认的形状... *but why would they do that?*

根据我的经验 *designers* 他们有时想要弯曲系统的规则,以便创造尽可能最好的用户体验. 通常,它是一个小的t, 一些仍然适合在 *spirit* 设计系统。

**What about consistency?** 就个人而言,我认为抛光和UX比一致性更重要. 我不想让用户体验更糟 因为我们被设计系统包围了! 显然,我们不希望它 *so* 但我相信我们的设计朋友不会把事情推得太远。

很多事情都值得信赖 不管我们尝试和设置什么限制,一个坚定的开发者将能够围绕它们工作. 但我们应该相信我们的队友!

但没错,那只是我的观点 就像我说的,在这个话题上没有共识! 我鼓励你用不同的模式来试验 看看什么最有效
