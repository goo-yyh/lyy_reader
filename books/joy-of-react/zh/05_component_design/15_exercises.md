# 练习

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/07.01-slots-exercises

## 图标按钮

我们来建一个 `IconButton` 组件 !

我们用 `react-feather` 用于提供图标的软件包。 作为一个快速的复习, 我们是如何使一个图标从 `react-feather`:

```jsx
import { Award } from 'react-feather';

<Award size={32} />
```

**Acceptance Criteria:**

- 我们应该能够通过任何 我们想要的图标,作为一个 React 元素,到按钮。 我们可以使用从
  
  反应- feather
  
  软件包
- 那个
  
  图标按钮
  
  组件应使图标处于适当的位置

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> ```jsx
> // App.js
> import React from 'react';
> import {
>   Award,
>   Camera,
>   Frown,
>   Slash,
>   XCircle,
> } from 'react-feather';
>
> import IconButton from './IconButton';
>
> function App() {
>   return (
>     <IconButton icon={<Frown />}>
>       Rate Our Product
>     </IconButton>
>   );
> }
>
> export default App;
> ```
>
> ```jsx
> // IconButton.js
> import React from 'react';
>
> import styles from './IconButton.module.css';
>
> function IconButton({ icon, children }) {
>   return (
>     <button className={styles.wrapper}>
>       <span className={styles.iconWrapper}>
>         {icon}
>       </span>
>       <span className={styles.childrenWrapper}>
>         {children}
>       </span>
>     </button>
>   );
> }
>
> export default IconButton;
> ```

> 图标在 React
>
> 我最喜欢的图标集是 [Feather Icons](https://feathericons.com/)设计精美,使用设计精良的SVG制造,并随官来 React 约束 [react-feather NPM package](https://www.npmjs.com/package/react-feather) 我们一直在使用。
>
> 唯一的缺点是它是一个相对温和的收藏. 只有287个图标.
>
> 我最近发现 [Lucide](https://lucide.dev/),一个叉形的 Feather 图标,它增加了近1000个新的图标,以相同的风格! 还有 [official React bindings](https://lucide.dev/guide/packages/lucide-react) 临Τ
>
> 最近我还知道 [Phosphor Icons](https://phosphoricons.com/) 一套类似友好风格的9000多个图标。 包括中风的图标 *and* 填充样式,有 [official React bindings](https://github.com/phosphor-icons/react) 临Τ

### 扩展目标:限制控制

因此,正如我们在解析视频的结尾所看到的,它不是 *ideal* 消费者对图标有太多控制力

例如,没有任何东西阻止他们这样做:

```jsx
<IconButton
  icon={
    <Frown size={128} />
  }
>
  Rate Our Product
</IconButton>
```

![Our IconButton but with a huge icon](../../images/05_component_design_15_01_our_iconbutton_but_with_a_huge_icon.png)

或者,如果我们想在提供的元素上"硬码"某些道具呢?

例如,我个人觉得当图标画得略微细一些时,

```jsx
<IconButton
  icon={
    <Frown strokeWidth={1.5} />
  }
>
  Rate Our Product
</IconButton>
```

在此之前:

![Icon button with thick icon lines](../../images/05_component_design_15_02_icon_button_with_thick_icon_lines.png)

之后:

![Icon button with normal icon lines](../../images/05_component_design_15_03_icon_button_with_normal_icon_lines.png)

问题是我们需要消费者 *always remember* 以应用此道具。 我不认为那会给他们带来合理的负担. 那个 `IconButton` 应指定图标的大小 !

因此,在这个伸展目标中,你的任务是想出一个满足这些条件的方法:

**Acceptance Criteria:**

- 那个
  
  图标按钮
  
  仍然应该有一个图标道具,它赋予它一个可以渲染的图标。
  
  图标按钮
  
  不应该从“ react-feather” 导入图标。
- 图标按钮
  
  对图标所应用的道具应当有100%的控制。

*I don't expect you to be able to solve this.* 这是一个挑战性的练习, 我没有给你看 *how* 解决它。 但我认为,如果你花 几分钟的实验, 并看你可以想出什么。

**Solution:**

> 视频跳过 。

> 解决方案代码
>

>
> 我们在录像中探讨了两个解决方案。
>
> **Solution 1: Cloning the element**
>
> ```jsx
> // IconButton.js
> import React from 'react';
>
> import styles from './IconButton.module.css';
>
> function IconButton({ icon, children }) {
>   const clonedIcon = React.cloneElement(icon, {
>     size: 20,
>     strokeWidth: 1.5,
>   });
>
>   return (
>     <button className={styles.wrapper}>
>       <span className={styles.iconWrapper}>
>         {clonedIcon}
>       </span>
>       <span className={styles.childrenWrapper}>
>         {children}
>       </span>
>     </button>
>   );
> }
>
> export default IconButton;
> ```
>
> **Solution 2: Passing the component through props**
>
> 对于这个方法,我们通过 *component* 通过 `icon` 道具,而不是一个 *element*时 `App.js`:
>
> ```jsx
> // App.js
> import React from 'react';
> import {
>   Award,
>   Camera,
>   Frown,
>   Slash,
>   XCircle,
> } from 'react-feather';
>
> import IconButton from './IconButton';
>
> function App() {
>   return (
>     <>
>       <IconButton icon={Award}>
>         Collect Award
>       </IconButton>
>       <IconButton icon={Frown}>
>         Rate Our Product
>       </IconButton>
>       <IconButton icon={XCircle}>
>         Dismiss
>       </IconButton>
>     </>
>   );
> }
>
> export default App;
> ```
>
> 然后,我们把组件在里面 `IconButton`:
>
> ```jsx
> // IconButton.js
> import React from 'react';
>
> import styles from './IconButton.module.css';
>
> function IconButton({ icon: Icon, children }) {
>   return (
>     <button className={styles.wrapper}>
>       <span className={styles.iconWrapper}>
>         <Icon size={20} strokeWidth={1.5} />
>       </span>
>       <span className={styles.childrenWrapper}>
>         {children}
>       </span>
>     </button>
>   );
> }
>
> export default IconButton;
> ```

> 遗产 APIs
>
> 有几个学生指出 `cloneElement` 这是 [considered a legacy API](https://react.dev/reference/react/cloneElement)还没完呢 *deprecated*但看起来 React 团队试图阻止我们使用它。
>
> 说实话,这不是我多年来实际使用的东西。 我宁愿用我们探索的第二方法来解决这种问题。

在这部影片中,我们重新命名 `icon` 向 `Icon` 使用分解结构。 如果这个语法让你措手不及 那就检查一下 [“Object Destructuring” lesson 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/05-object-destructuring) 输入 JavaScript 初标.

> 为什么不让IconButton拥有图标呢?
>
> 而不是将元素/组件传递给 `IconButton`如果我们让 `IconButton` “拥有”图标? 这样消费者可以选择他们想要的图标,比如从菜单中选择一个菜肴:
>
> ```jsx
> <IconButton icon="award">
>   Collect Reward
> </IconButton>
> ```
>
> 我们可以这样执行它:
>
> ```jsx
> // IconButton.js
> import React from 'react';
> import {
>   Award,
>   Camera,
>   Frown,
> } from 'react-feather';
>
> // Create a big object that maps a bunch of strings
> // onto their respective icons
> const ICON_MAP = {
>   'award': Award,
>   'camera': Camera,
>   'frown': Frown,
> };
>
> function IconButton({ icon, children }) {
>   // `icon` is a string, like "award".
>   // We get the real component by looking it up:
>   const IconComponent = ICON_MAP[icon];
>
>   return (
>     <button className={styles.wrapper}>
>       <span className={styles.iconWrapper}>
>         {/* Then, we render that component: */}
>         <IconComponent />
>       </span>
>       <span className={styles.childrenWrapper}>
>         {children}
>       </span>
>     </button>
>   );
> }
> ```
>
> 这种办法似乎比较简单。 那为什么我们不这样解决呢?
>

>
> 什么都没有 *wrong* 与这个方法, 但有一个有点 规模问题。
>
> 在大型的应用程序中,我们可能有100+不同的图标,来自几个不同的包. 这些图标的文件大小可以加起来.
>
> 若为 `IconButton` 是进口这些部件的,这意味着我们需要加载 *all* 图标 `IconButton` 键。 这可以给我们的代码增加很多 JavaScript 捆绑,导致性能问题.
>
> 然而,根据上文我们的做法,我们只需要用户下载正在积极使用的图标。 如果页面上只有3个图标,我们的捆绑只包括这3个图标.
>
> 也就是说,在一个数量较少的图标的小型应用程序中,可以使用任何你喜欢的方法!
