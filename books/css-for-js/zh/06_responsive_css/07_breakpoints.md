# 断点

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/07-breakpoints

为了帮助在混乱的世界中添加结构,它帮助选择了一系列断点.

一个断点是一个特定的视图宽度,让我们将所有设备分成一小组可能的经验. 例如,我们可能在500px设置一个断点. 任何500px以下的设备都会被放入同一个桶中,并且可以单独样式. 这保证了连贯的经验;一个375px宽的电话上的人会和一个414px宽的电话上的人分享同样的布局.

## 选择断点值

没有一套通用的"完美"断点:它取决于你的设计和你瞄准的设备. 但我确实有一些想法 如何选择一套坚实的价值观。

开发者通常根据通用设备分辨率选择断点. iPhone 12的屏幕宽度为375px,所以也许这将成为我们的"手机"断点.

**I don't think that this is the right approach.** 我认为,最常见的装置决议应该 *sit in the middle of each grouping*一台375px iPhone可能和一台320px iPhone SE和一台412px Android手机放在同一个桶里.

换句话说,我们应该把断点放进去 *dead zones*,尽可能远离“现实世界”决议。 它们应位于“无缝土地”。 这样,所有类似的设备都会共享相同的布局.

此数据可视化显示最受欢迎的屏幕分辨率按平台, [according to StatCounter](https://gs.statcounter.com/screen-resolution-stats)。聚焦或徘徊在点上,以查看它们所代表的设备:

500

1000

1500

2000

(编辑到 [David Gilbertson](https://www.freecodecamp.org/news/the-100-correct-way-to-do-css-breakpoints-88d6a5ba1862/) 为了这个可视化的想法. )

这些决议分为几组。 如果我们绕着他们绕圈子,我们会知道把断点放在哪里:

![The data visualization from above, but with handdrawn circles that group the points](../../images/06_responsive_css_07_01_the_data_visualization_from_above_but_with_handdrawn_circles_that_group_the_points.png)

以下是我确定的小组:

- 0-550px — 移动
- 550-1100px - 平板电脑
- 1100-1500px — 笔记本电脑
- 1500+px — 桌面

"小"移动设备(如iPhone SE,320px宽)和"大"移动设备(如iPhone X Max,414px宽)之间,我并不费心分化,因为我一般不为不同大小的手机创建不同的布局. 你的情况可能有所不同 在选择断点值时记住你的设计.

## 执行断点

我们的具体执行将取决于我们是移动先还是桌面先。

我们走的话会这样 *desktop-first*:

```css
/* Default: Desktop monitors, 1501px and up */

@media (max-width: 1500px) {
  /* Laptop */
}

@media (max-width: 1100px) {
  /* Tablets */
}

@media (max-width: 550px) {
  /* Phones */
}
```

相反,如果我们去 *mobile-first*看起来像这样

```css
/* Default: Phones from 0px to 549px */

@media (min-width: 550px) {
  /* Tablets */
}

@media (min-width: 1100px) {
  /* Laptop */
}

@media (min-width: 1500px) {
  /* Desktop */
}
```

一些开发者喜欢为"专属"范围创建查询. 例如,如果我们想要瞄准 *only* 平板尺寸,没有小,没有大, 我们可以做到这一点,用 `and` 关键字 :

```css
@media (min-width: 550px) and (max-width: 1099.99px) {
  /* Tablet-only styles */
}
```

在大多数情况下,我不喜欢这种方式,因为它迫使我的精神模型复杂化. 但我必须承认,有时这种模式是有用的。

## 管理断点

很遗憾 CSS 没有任何内在的方法来管理断点。 CSS 有媒体查询,媒体查询总是采用"raw"值(如550px),而不是断点.

那个 *good* 消息是,几乎每个 CSS 预处理器和框架有解决这个问题的办法。

我是这样解决的 styled-components首先,我创造了一些变量 JS:

```jsx
// constants.js

// For this example, I'm going mobile-first.
const BREAKPOINTS = {
  tabletMin: 550,
  laptopMin: 1100,
  desktopMin: 1500,
}

const QUERIES = {
  'tabletAndUp': `(min-width: ${BREAKPOINTS.tabletMin}px)`,
  'laptopAndUp': `(min-width: ${BREAKPOINTS.laptopMin}px)`,
  'desktopAndUp': `(min-width: ${BREAKPOINTS.desktopMin}px)`,
}
```

因为我们的断点在无缝地, 它使得它更容易 命名事物。 `550px` 是一个平板块最小的大小, 所以我们可以命名断点 `tabletMin`。媒体查询可以命名 `tabletAndUp`,因为它包括所有平板电脑、笔记本电脑和桌面。

当我想使用媒体查询时,我可以插入这些值:

```jsx
import { QUERIES } from '../../constants';

const Wrapper = styled.div`
  padding: 16px;

  @media ${QUERIES.tabletAndUp} {
    padding: 32px;
  }
`;
```

如果你不习惯, 这可能感觉像完全无政府状态。 它看起来不都是有效的 CSS!

要记住的是 styled-components 将处理此字符串 *before* 浏览器试图解析它。 浏览器收到时 CSS,这是一个100%的正常媒体查询,像这样:

```css
.wrapper-abc123 {
  padding: 16px;
}

@media (min-width: 550px) {
  .wrapper-abc123 {
    padding: 32px;
  }
}
```

> 这些名字是假的
>
> 为了方便,我们决定根据设备类别来命名我们的媒体查询. 必须承认他们不会 *actually* 这些设备的地图为1:1。
>
> 当我们谈论"流行屏幕分辨率"时,就像上面的数据可视化一样,我们谈论的是显示器的最大分辨率. 一个流行的桌面屏幕分辨率是1920x1080,但用户可能正在以500x600大小的小窗口观看我们的应用. 他们会掉进我们的"手机"桶里 尽管是在台式电脑上
>
> 同样,平板电脑也常用于"景观模式",这往往会将其分辨率推向笔记本电脑桶. 但是,在景观模式中的平板可以现在"多任务",这可能会把每个半个推进"手机"桶里!
>
> 关键是,我们实际上不知道用户使用的设备类型. 我们的断点是 *assumptions*这些假设并不总是正确的。
>
> 如果我们打算使用宽度媒体查询,这不应该引起任何问题. 但是,我们确实需要小心不要"过度进入",并且根据窗口宽度来调整不该被调整的东西.
>

>
> 举个例子 CSS 这是 **not** 使用 min-width 媒体查询 :
>
> ```css
> @media (min-width: 1100px) {
>   button:hover {
>     text-decoration: underline;
>   }
> }
> ```
>
> 这个代码的最大问题就是我们剥夺了一些用户的悬浮状态. 如果桌面键盘和mouse用户正在运行一个1000px宽窗口,他们可能不会意识到这个按钮是交互式的(取决于其他样式/反馈).
>
> 这也暗示了我们精神模型的一个缺陷:不是每个使用桌面计算机的人都会使用鼠标/履带板.
>
> 正如我们在最后一课中看到的, `hover` 和 `pointer` 询问更适合这类情况。

> 样式组件主题
>
> styled-components 拥有“他们制度”。 这使得我们可以访问诸如颜色和断点等主题变量,而不需要导入我们的常量.
>
> 我们没有专注于它的内置主题系统 有几个原因:
>
> - 这太具体了 styled-components.
> - 要了解它是如何运作的 你需要熟悉 React 上下文,高级 API。
> - 好处相对不大。
>
> 如果你是一个 React 开发者和计划 styled-components这件事会给你带来更多的信息 否则,我建议跳过这一节,并插上上述查询。
>

>
> 要使用主题 styled-components首先我们需要通过 `ThemeProvider`:
>
> ```jsx
> // App.jsx
> import { ThemeProvider } from 'styled-components';
>
> import { QUERIES } from '../../constants';
>
> function App() {
>   return (
>     <ThemeProvider theme={{ queries: QUERIES }}>
>       {/* Your entire app here! */}
>     </ThemeProvider>
>   )
> }
> ```
>
> 这样就能 `QUERIES` 用于我们应用程序中定义的样式组件。 我们可以通过内插和获取这些价值 `props.theme`:
>
> ```jsx
> const Wrapper = styled.div`
>   padding: 16px;
>
>   @media ${props => props.theme.queries.tabletAndUp} {
>     padding: 32px;
>   }
> `;
> ```
>
> 这种方法的好处是,你不再需要 `import` 联合国 `QUERIES` 每个文件中使用媒体查询的对象。 正如我所说,这是比较小的好处,所以请不要觉得像你 *have* 如果你对这个方法不满意的话,就加入这个方法.
>
> 详情请查看 [official documentation on theming](https://styled-components.com/docs/advanced#theming).

## 回弹断点

就像我说的 [a couple lessons ago](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/04-media-queries#media-queries-and-units)我在自己的作品中开始使用基于rem的媒体查询.

如果你用类似的东西 styled-components中,您可以使用像素值创建基于rem的断点:

```jsx
// constants.js

// Values in pixels:
const BREAKPOINTS = {
  tabletMin: 550,
  laptopMin: 1100,
  desktopMin: 1500,
}

// Converted to rems:
const QUERIES = {
  'tabletAndUp': `(min-width: ${BREAKPOINTS.tabletMin / 16}rem)`,
  'laptopAndUp': `(min-width: ${BREAKPOINTS.laptopMin / 16}rem)`,
  'desktopAndUp': `(min-width: ${BREAKPOINTS.desktopMin / 16}rem)`,
}
```

以前,我们 `tabletAndUp` 查询等于 `min-width: 550px`现在,它等于 `min-width: 34.375rem`.

## 偏离我们的断点

你可能会想知道:选择“一次性”的值来回答媒体的询问是不是不好? 如果我们有一个UI需要改变 CSS 在不同的视野宽度?

不管我们的断点有多完美,它们永远不适合100%的病例. **I think it's totally fine to use the occasional custom value**.

重要的是不要太沉迷于“最佳做法”。 有时候,你需要做一些风俗,以便达到最好的UX,这应该鼓励!

也就是说:如果你发现你需要经常使用自定义值,那很可能是一个信号,表明你的断点位于错误的点. 我想说,应该使用80-90年的 一套匹配的断点值。
