# 生态系统世界旅游

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/16-ecosystem-world-tour

就像我们一样 [Module 3](https://courses.joshwcomeau.com/css-for-js/03-components/02-ecosystem-world-tour),这一课以现代景观为题材,这次以动画为题材. 我们看看不同的图书馆和API, 目的是帮助你了解你的选择是什么, 以及如何从它们开始。

不幸的是,这个名单有点 React-很重,原因很简单 这是我最了解的 我不太熟悉其他UI框架,可悲的是,许多动画包常常是针对框架的.

和以前一样 **this is based on my personal experience and opinions**有很多聪明人可能在某些方面不同意我 这并不意味着客观或确定。 我希望这能把你们指向正确的方向,你们可以自己进行研究和实验.

还有:这个教训就在本单元的结尾,有其原因:必须适应基本知识。 CSS 先动画!

## 网络动画 API

Web动画API是浏览器内置的低级动画API. 我们可以建立动画序列 从内部控制它们 JavaScript.

它的镜像 `@keyframes` API. 举个例子:

```js
const elem = document.querySelector('.box');

const frames = [
  { opacity: 0, transform: 'translateY(100%)' },
  { opacity: 1, transform: 'translateY(0%)' },
];

elem.animate(
  frames,
  {
    duration: 1000,
    iterations: Infinity,
  }
);
```

这相当于: CSS 动画 :

```css
@keyframes pop-in {
  from {
    opacity: 0;
    transform: translateY(100%);
  }

  to {
    opacity: 1;
    transform: translateY(0%);
  }
}

.box {
  animation: pop-in 1000ms infinite;
}
```

网络动画API大多可以被认为是".CSS 键框动画在 JavaScript",在引擎盖下,Web动画API甚至使用与键框动画相同的低级执行,因此其性能特征相同.

但在这里 *are* 有些东西是不一样的

最重要的是,海事组织的Web动画API将允许我们采用单一的计时功能。 *the whole* 动画. 每一步都得不到自己的放松, 默认。

```html
<div class="box js"></div>
<div class="box css"></div>

<script>
  const elem = document.querySelector('.box.js');

  const frames = [
    { transform: 'translate(-20px, -10px)' },
    { transform: 'translate(0px, 10px)' },
    { transform: 'translate(20px, -10px)' },
    { transform: 'translate(-20px, -10px)' },
  ]
  
  elem.animate(
    frames,
    {
      duration: 2000,
      iterations: Infinity,
      easing: 'ease',
    }
  )
</script>
```

左边的盒子使用网络动画 API,所以 *entire animation* 使用单一的宽松曲线。 右侧的盒子使用键框动画,因此序列中的每一步都得到了自己的轻松.

我们也可以对网络动画 API 中的每个步骤应用自定义的计时功能:

```html
<div class="box"></div>

<script>
  const elem = document.querySelector('.box');

  const frames = [
    {
      transform: 'translate(-20px, -10px)',
      // 👇 Easing on each step:
      easing: 'ease-out',
    },
    {
      transform: 'translate(0px, 10px)',
      easing: 'ease-in',
    },
    {
      transform: 'translate(20px, -10px)',
      easing: 'ease-out',
    },
    { transform: 'translate(-20px, -10px)' },
  ]
  
  elem.animate(
    frames,
    {
      duration: 2000,
      iterations: Infinity,
      easing: 'ease',
    }
  )
</script>
```

**Pros:**

- 它被安装在浏览器中,所以不需要在您的捆绑中包含厚重的包.
- 它有良好的表现, 也不会受到任何工作的影响 JS 主脉.
- 它已经
  
  固态浏览器支持
  
  .
- 相比于 CSS 键框动画。

**Cons:**

- 根本没区别 CSS 键框动画。 它真的不让你做任何"新"。
- 令人沮丧的是,键框动画和Web动画API之间有很多微妙的区别,可以让你被绊倒. 例如,默认的计时功能是"线性"而不是"ease". 为了改变计时功能,你设定
  
  放宽
  
  改为
  
  动画图案 函数
  
  .

**Resources:**

- 使用网络动画 API
  
  打开 MDN
- CSS 动画对网络动画 API
  
  打开 CSS 诡计

## 动议

运动(前称“Framer Motion”)是一种 **incredible** 技术

Motion是一个可制作的库,用于 React它可以做很多事情, 但最令人印象深刻和值得注意的事情是 它可以激活 CSS 通常无法被动画化的属性.

例如:在这一课程的早些时候,我们看到这些 Flexbox 可视化器 :

哈罗

改为:

联合国

世界

主轴

横轴

弹性方向:行

弹性方向:列

弹性方向:行

显示轴标签

参数内容: 弹性启动

参数内容: 弹性结束

参数内容: 中

参数内容: 间距

参数内容: 绕行

参数内容:空间均匀

参数内容: 弹性启动

对齐项目:长度

对齐项目:灵活启动

对齐项目:弹性终端

对齐项目: 中

对齐项目:基准

对齐项目:长度

在现实生活中 当我们改变 Flexbox 属性,转换不能是动画. `transition: justify-content 300ms` 没有效果。 但我在这里做了,使用运动。

运动通过计算在起始位置和末端位置之间插合所需的复杂的变换序列来工作. 这叫做 *the FLIP technique*作为一位以FLIP为基地的图书馆的创始人, 让我告诉你: 这东西太难了。

由于它使用变身,动画表现很出色. 即使我们 *could* 动画 Flexbox 它们不会这么光滑

不仅限于 Flexbox也没有。 动静可以动起来 *any* CSS 页:1 如果你的元素从小到大 Grid 要设置的容器 `position: absolute; top: 50px`,运动可以激活 过渡。

它甚至可以激活过渡 **between components**.

这里有一个例子来自他们的文档:

这就是疯狂的事情:我们实际上并没有"移动"较小的牌到屏幕的中心. 中卡是一个完全不同的构件 完全不同 HTML 元素。 *Motion is magic.*

**Pros:**

- 能够激活各种通常无法想象的东西,导致下一级用户体验. 我们可以建造一些无法想象的复杂的东西, 就在一两年前。
- 使用硬件加速变换实现性能过渡.
- 支持使用弹簧物理而不是贝塞尔曲线(下文讨论).
- 紧紧地绑在一起 React。可以添加精密的动画 在非常小的代码。

**Cons:**

- 所有的魔法都付出了代价:
  
  据Bundle Phobia称,
  
  ,包裹重~42kB gzip.
- 像所有一样 JS-基于动画库,如果主线程被占用,动画可能会运行的弯曲.
- 仅与 React.

**Resources:**

- 更多关于"宝藏之旅"中的动作
- 官方网站/文件
- Github

## React 春节

React 春天让我们能够基于春季物理,而不是贝塞尔曲线来模拟我们的动画.

春物理是运行动画的完全不同的模型. 当我们与春季物理学合作时,我们不为我们的动画选择一个持续时间;而是配置一个春季的特性.

我们为什么要这么做? 因为由此产生的动议是 *incredible.* 感觉既流畅又现实 春季物理学在自然界上建模,它用一种方式说服我们的大脑,贝塞尔曲线不能完全模仿.

React 春季是使用春季物理进行动画的最常见的方式 React他们做到了 *a ton* 做一个令人难以置信的强大, 高规格的图书馆。 你可以做很多野性的东西 React 春天,这已经是我的图书馆多年。

**Pros:**

- 与 CSS 过渡/键框动画.
- 性能高度优化.
- 相对小:19kb gzip,
  
  据Bundle Phobia称,
  
  .
- 一个丰富的API,有很多先进的选项,包括精彩的管弦乐工具.
- 和同一个人创造的生态系统相连 例如,我们可以用它
  
  反应-使用-地理
  
  要创建上面的抓牌动画, 或者这个:

- 其核心是, React 春天是一个数字生成器。 这意味着它可以用于各种动画,而不只是过渡 CSS 属性。 例如:

**Cons:**

- 它不能以Motion所能达到的方式进行"魔法"动画. 鉴于这个动议
  
  已经
  
  支持弹簧物理,这可能是你应用的更好选择。
- 学习曲线相当陡峭,既有一般的春季物理学,也有特别的这个图书馆.
- 像所有一样 JS-基于动画库,如果主线线被占用,动画可能很简陋.

**Resources:**

- 官方网站/文件
- Github
- 春物理友好介绍
  
  由我来!

## GreenSock GSAP

GSAP是国外最古老,最知名的动画图书馆之一.

我个人用得不多,但人们喜欢莎拉·德拉斯纳 [swear by it](https://css-tricks.com/how-to-animate-on-the-web-with-greensock/)它提供了基于贝塞尔的高级宽松措施(比 `cubic-bezier` CSS ,以及管理管弦(在特定时刻激活多个元素)的时间表。

就捆绑大小而言,它位于我们所看到的另外两个图书馆(27kb gzip, [according to BundlePhobia](https://bundlephobia.com/package/gsap@3.15.0)),虽然这个数字可能是人为的低:GSAP有一个丰富的插件生态系统,这些插件可能会充气你的捆绑.

**Pros:**

- 大型,活跃的社区.
- 可用于任何框架,而不仅仅是 React.
- 性能高度优化.
- 丰富的插件生态系统用于添加基于滚动的触发器等内容.
- 可能是很多别的东西! 我对它不熟悉 说。

**Cons:**

- 它不支持真正的春季物理.
- 因为它是框架不可知的, 它不会像框架特定的解决方案那样完美。
- 可能是很多别的东西! 我对它不熟悉 说。

**Resources:**

- 官方网站/文件
- 如何在网络上与格林索克动画
  
  萨拉·德拉斯纳

## 其他图书馆

有一个 *huge* 外面的生态系统, 我们只是刮地表。

尽管如此,做真正了不起的事情的工具相对较少。 我见过的图书馆大多都是关于 *ergonomics*它们提供了一种不同的方法来完成 你所能做的同样的事情 CSS 过渡或键框动画。

一旦你变得自在 CSS 过渡和键框动画, 这些类型的工具 似乎没有提供多少价值。 但他们有代价: 你需要花时间学习如何使用它们, 而且它们会增加你的体型 JS 捆绑!

我更愿意把重点放在那些让我们做本来不可能做的事情的工具上。 CSS 所以一个以春物理为基础的图书馆对我来说是值得的。

如果你不用的话 React我鼓励你们寻找具有类似改变游戏潜力的图书馆!

(斯维尔特带着一帮先进的动画作品内置. 如果你是Svelte dev, 你可能不需要图书馆!)

> 基础总是重要
>
> 有了莫蒂翁这样的惊人工具 React Spring和GSAP,你可能会想知道:使用基本动画工具是否有什么意义? CSS?
>
> **Yes it is!** 我还是依赖 CSS `transition` 财产和 CSS 键框动画一吨。
>
> CSS 动画从主线上脱落,这意味着它们比这些花样有内在的性能优势 JS 动画库. 对于小的,直截了当的动画,没有什么比 CSS 过渡和动画!
>
> 在两个案例中,我接触到现代工具:
>
> - 动画过于复杂或复杂,无法完成 CSS (例如“ 交叉” ) DOM 页:1
> - 动画非常突出,我想用春季物理来挤出一些额外的浓郁.
