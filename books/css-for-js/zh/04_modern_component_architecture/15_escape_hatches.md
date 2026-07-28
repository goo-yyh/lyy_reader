# 逃脱帽子

Source: https://courses.joshwcomeau.com/css-for-js/03-components/14-escape-hatches

目前为止,我们一直假定 我们的部件 百分之百适合每一个需要它们的情况。 不幸的是 事情通常不太整洁

无论我们做了多少准备,一旦我们开始使用应用程序中的组件,我们都会发现更多的需求。 有时,这是更新标准的问题,以包含一个额外的可调整参数. 另一些时候,特殊的情况需要特殊的一次性处理。

在这个课中,我们将研究几个常见的情景,看看哪种方法最有意义. 我们还会学习如何把逃生舱 装进我们的部件里, 允许专门的缝隙。

## 新变体

让我们想象一下,我们正在研究一个全新的功能:用户可以从我们的应用程序中删除他们的账户.

我们加了一个确认提示, 并意识到我们的按钮 缺少一些东西:

![A prompt using our button component, except it's red!](../../images/04_modern_component_architecture_15_01_a_prompt_using_our_button_component_except_it_s_red.png)

我们真的希望这个按钮是红色的, 以强调这个动作的重力... 但我们的组件只以一种标准的蓝色颜色出现.

![The figma specification for our Button component](../../images/04_modern_component_architecture_15_02_the_figma_specification_for_our_button_component.png)

我们有许多方法可以应付这种情况,为了确定哪条道路最有道理,我想问一个问题:这是否是我们需要再做一些事情?

我们不能预测未来,但我们可以作出有教养的猜测. 在这种情况下,我想我们也许想在我们的申请中增加额外的破坏性行动!

事实上,组件库中包含不同状态的颜色变体是很常见的:

- “信息”通常是平静的蓝色
- “成功”通常为绿色
- “警报”通常为橙色或黄色
- “危险”通常为红色

此时加上4个都太过分了 但我会更新我们的部分 `mood` 道具 :

```jsx
<Button
  mood="danger" // 'default' or 'danger'
/>
```

我们编纂了这个行为,以便下次我们需要的时候它就在那里. 重要的是我们总是在完善我们的组件,以确保它们符合我们团队的需要!

这么说 **each added prop carries a significant and exponential cost in terms of complexity**我们不想在需要新的定制时添加新的道具! 让我们看看其他的选择。

> 颜色盲
>
> 全世界约有5-10%的人 无法看到全色谱。
>
> 通常,人们无法区分红绿*.
>
> 每当我们用颜色工作时都要记住这一点. 我们永远不应该完全依靠颜色来传播一个想法,它应该总是用来强调.
>
> 在这个例子中,我们没事,因为主要信号是“DELETE”的文字,红色用于强调。
>
> 这事我们再多说 [Module 9](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/04.01-color-accessibility#color-blindness).

## 组成

让我们设想另一种情景:营销团队正在为万圣节打造一个"Spooky"的登陆页面,他们希望能够创建一个不同字体的橙色按钮:

![A “Spooky” button with orange and black colors and a wet dripping font](../../images/04_modern_component_architecture_15_03_a_spooky_button_with_orange_and_black_colors_and_a_wet_dripping_font.png)

你怎么可以允许这种新造型?

一种办法可以是增加一个新的 `mood`, `spooky`我不喜欢这个想法,不过,出于几个原因:

1. 这使我们的代码更加复杂:这种新的情绪会调整背景颜色、文字颜色和字体家族。
2. 这个万圣节登陆页面听起来像是一次性的, 而不是我们需要反复使用的东西。
3. 它没有真正的规模。 当营销团队决定要一种“圣诞”情绪, 我们的按钮会越来越超载

相反,我更喜欢使用组成。 这就是我会怎么做:

```jsx
/* components/SpookyButton.js */
import Button from './Button';

const SpookyButton = styled(Button)`
  font-family: 'Spooky Halloween Font';
  background-color: orange;
  color: black;
`;

export default SpookyButton
```

我们构建一个一次性的组成部分 *composes* 我们的基地按钮组件。

但坚持住... `Button` 我们输入的组件不是典型的组件,而是我们自己创造的定制组件! 我们可以作曲吗? *custom components too*?

我们可以,尽管它确实需要改变:

```jsx
const Button = ({ variant, size, children, className }) => {
  const styles = SIZES[size];

  let Component;
  if (variant === "fill") {
    Component = FillButton;
  } else if (variant === "outline") {
    Component = OutlineButton;
  } else if (variant === "ghost") {
    Component = GhostButton;
  } else {
    throw new Error(`Unrecognized Button variant: ${variant}`);
  }

  return (
    <Component style={styles} className={className}>
      {children}
    </Component>
  );
};
```

区别:我们增加了 `className` 交给我们的部位, 并把它传递给提供 `<Component>`.

为了理解为什么这样有效 让我们考虑当我们试图 *use* 我们的新 `SpookyButton` 组件 :

```jsx
function HalloweenPage() {
  return (
    <SpookyButton variant="fill">
      Sign up… if you dare!
    </SpookyButton>
  );
}
```

`SpookyButton` 是一个有风格的组件,所以它会将声明提取到一个类中,将该类附加到 `<head>`,以及 *apply that class to the element*.

`<Button>` 将被赋予类名 styled-components 生成,并将添加到所生成的 `<Component>`我们最后的标记会是这样的:

```html
<button class="base-abc123 fill-def456 spooky-ghi789">
  Sign up… if you dare!
</button>
```

styled-components 将按先后顺序应用这些类,以便“繁忙”样式 *overwrite* “填充”按钮样式,然后覆盖“基准”样式。

这是一个非常强大的想法, 但和一切一样,有权衡。 缺点是 *does* 我们的风格有点分散

好消息是没有秘密 当我们看着 `SpookyButton`定义,我们看到它建立在 `Button` 样式,所以我们有一个线索 面包屑,我们可以跟踪看 所有的样式。 但它是额外的摩擦。

也就是说,这比这个案子的替代方案要好得多: 我们可以把他们都留在一个地方, 但那个地方会是 *really cluttered*. 一个典型的大型应用程序将会有太多的一次性按钮样式,可以舒适地放入1个位置;最好稍微分散一点,这样一次性按钮就可以被孤立地看(而一个试图理解普通案例的开发者并没有承担所有例外的负担!)

## 逃逸舱门

基本上,我们所做的,通过转发 `className`我们给了自己一个逃生舱门

逃生舱是让我们摆脱通常对我们有利的限制的工具。 举例来说, React 将自动消毒所有的孩子,但如果你想直接应用 HTML,你可以做到这一点 与这个逃生舱:

```jsx
<div
  dangerouslySetInnerHTML={{
    __html: 'First &middot; Second'
  }}
/>;
```

你可能看到那并说"嗯, 这似乎不必要的复杂。"

用低调的缩写API也可以取得同样的结果:

```jsx
<div rawHtml="First &middot; Second" />
```

那个 React 团队 *intentionally adds friction* 因为他们想清楚,这是一个逃生舱 用于特殊的情况, 而不是你每天应该达到的。

在建造可重复使用的组件方面,我愿意遵循类似的格言: **it should be easy to follow the convention, and hard (but possible!) to break free of it**.

之前,我们加了一个 `mood` prop,我们决定它应该是API的一部分, 我们做了它 *very easy* 更改背景颜色 :

```jsx
<Button mood="danger">Confirm</Button>
```

但对于一次性组件,开发者需要经过一个更高的冷冻过程:

```jsx
import Button from './Button';

const SpookyButton = styled(Button)`
  font-family: 'Spooky Halloween Font';
  background-color: orange;
  color: black;
`;

export default SpookyButton
```

这将鼓励我们在可能时使用常规,但它给了我们一个可以用来制造特殊变体的逃生舱. 我认为,这是完美的灵活性水平.

一些人不同意这一点。 他们说,一个组件库的要点是执行一个一致的风格,通过输入一个逃生舱门,就有可能改变 *any* CSS. . . . . .

我的反驳是,世界是混乱的,我们有时需要打破会议。 设计需要例外。 如果组件不能灵活,我们需要从零开始建造一个新的组件. 而最终结果将是一个不均匀的用户界面.

这个框架——容易遵循公约,有可能脱离公约——多年来对我非常有益。
