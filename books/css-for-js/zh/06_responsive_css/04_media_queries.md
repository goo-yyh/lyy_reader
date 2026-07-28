# 媒体查询

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/04-media-queries

在建立反应性接口方面, *media query* 是我们工具箱中的主要工具。

作为复习,语法是这样的:

那个 `@media` 关键词被称为"规则". 规则是一种特殊的 CSS 语句改变行为。 少数规则都做不同的事情;另一个例子是 `@keyframes`,可以定义动画序列。

媒体查询有选择地适用基于一个或多个条件的规则. 在这种情况下,我们说的是, `.signup-button` 选择器应当在视图宽度或小于400px时通过附加声明。

**Notice that the button always has pink text**。媒体查询允许我们 *merge* 规则在一起。 我们不挑"一个或另一个"——当景点为400px或较小时,将适用两种规则的声明:

```
color: deeppink;
font-size: 2rem;
```

媒体的询问真像 *if* 语句在 JavaScript我们可以这样想:

```js
let signupButtonStyles = {
  color: 'deeppink',
  fontSize: '1rem'
}

if (windowWidth <= 400) {
  signupButtonStyles.fontSize = '2rem';
}
```

同样重要的是要指出 **media queries don't affect specificity**。唯一的原因是, `font-size: 2rem` 节拍 `font-size: 1rem` 是因为它来得较晚。 注意翻转顺序时会发生什么 :

```html
<style>
  @media (max-width: 400px) {
    .signup-button {
      font-size: 2rem;
    }
  }
  
  .signup-button {
    color: deeppink;
    font-size: 1rem;
  }
</style>

<button class="signup-button">
  Sign Up
</button>
```

按钮永远不会改变大小,因为 `font-size: 2rem` 声明是 *always* 被覆盖 `font-size: 1rem` 声明。

内 JS 条件,这就像我们这样做:

```js
let signupButtonStyles = {}

if (windowWidth <= 400) {
  signupButtonStyles.fontSize = '2rem';
}

signupButtonStyles.color = 'deeppink';
signupButtonStyles.fontSize = '1rem';
```

## 与 styled-components

这就是我们如何使用媒体查询 styled-components:

```jsx
const SignupButton = styled.button`
  color: deeppink;
  font-size: 1rem;

  @media (max-width: 400px) {
    font-size: 2rem;
  }
`;
```

styled-components 允许我们在组件定义中嵌入媒体查询。

这也许只是件小事 但是... **totally changes our mental model** 当为造型. 在定期的媒体查询中,声明按视图大小分类:

```css
/* All mobile styles */
.wrapper {
  padding: 8px;
  border: 2px solid;
}
.button {
  font-size: 1rem;
}
h2.title {
  font-size: 2rem;
}

/* All tablet styles */
@media (min-width: 550px) {
  .wrapper {
    padding: 16px;
    border: 3px solid;
  }
  h2.title {
    font-size: 2.5rem;
  }
}

/* All desktop styles */
@media (min-width: 1100px) {
  .button {
    font-size: 1.5rem;
  }

  h2.title {
    font-size: 3em;
  }
}
```

与 styled-components,一个要素的所有声明都在同一地点:

```jsx
// All Wrapper styles
const Wrapper = styled.div`
  padding: 8px;
  border: 2px solid;

  @media (min-width: 550px) {
    padding: 16px;
    border: 3px solid;
  }
`;

// All Button styles
const Button = styled.button`
  font-size: 1rem;

  @media (min-width: 1100px) {
    font-size: 1.5rem;
  }
`;

// All Title styles
const Title = styled.h2`
  font-size: 2rem;

  @media (min-width: 550px) {
    font-size: 2.5rem;
  }

  @media (min-width: 1100px) {
    font-size: 3rem;
  }
`;
```

这种图案使得可以更容易地解释哪些风格适用于哪些元素. 所有你需要知道的,在一个地方。

幸运的是, **this "nested media queries" thing is not unique to styled-components.** CSS 预处理器喜欢 Sass 还支持嵌入媒体查询. 我建议用这个模式 如果你的工具允许的话

## 移动第一对桌面第一

我们可以用两种不同的方式来撰写上面提到的媒体查询:

```css
.signup-button {
  color: deeppink;
  font-size: 1rem;
}

@media (max-width: 400px) {
  .signup-button {
    font-size: 2rem;
  }
}
```

```css
.signup-button {
  color: deeppink;
  font-size: 2rem;
}

@media (min-width: 401px) {
  .signup-button {
    font-size: 1rem;
  }
}
```

第一个片段被称为 **desktop-first**,因为我们的默认样式(不在里面的样式) `@media`目标桌面设备,然后我们指定移动设备的覆盖。 相比之下,第二个片段是 **mobile-first**,因为主要样式是用于移动设备(400px或更小).

说清楚 *the end result is the same*这些是通往同一地方的两条不同的道路。 但精神模式不同.

> 我该用哪一种?
>
> 启动新项目时,需要选择是采用桌面第一还是移动第一的方法.
>
> 老实说,我认为这个问题没有一个"正确"的答案. 这是那些不满意的"取决于"的情况之一.
>
> 我是这样想的:
>

>
> 如果这个项目将主要由移动设备上的人来观看,那么就应该先移动。 这越来越常见,因为移动使用会吞噬桌面使用量,但这取决于网站. 当我在汗学院工作时,我们几乎没有移动交通,因为它在学校计算机实验室和学校分配的Chromebook上大量使用,并且因为我们有一个移动用户的移动应用程序.
>
> 另一个需要考虑的因素:你是否 *designing* 除了执行项目之外? 如果是的话,从移动第一角度思考会有所帮助,因为 **it's easier to add than to take away**。如果你从桌面角度出发,你需要找到一种缩小所有移动功能的方法,这非常棘手。 最好从移动开始, 并工作你的方式上升。
>
> 但归根结底,最重要的是 **be consistent with the approach.** 如果你决定先建手机, 你几乎应该总是使用 `min-width` 媒体查询。 混在一起会很混乱的 `min-width` 和 `max-width` 媒体查询。

### 混合图案

这里有一个图案I *try* 避免:

```html
<style>
  @media (max-width: 600px) {
    .desktop-button {
      display: none;
    }
  }

  @media (min-width: 601px) {
    .mobile-button {
      display: none;
    }
  }
</style>

<button class="desktop-button">
  Click me
</button>
<button class="mobile-button">
  Tap me
</button>
```

此代码旨在“ 切换” 两个按钮: 在移动中, `.mobile-button` 显示。 在桌面上 `.mobile-button` 隐藏和 `.desktop-button` 改为显示。

一个小问题是分数视门宽度(如600.5px) *are* 可能,根据规格。 页面嵌入iframe时,我亲眼看到过这个,但可能还有其他导致非整形视图宽度的情况.

但我试图不这样做的真正原因是: 它使心理模型变得复杂。

我认为我们的应用程序应该是移动式或桌面式的。 如果我们一直使用 一套媒体查询, 它会帮助我们快速扫描块 CSS 要了解结构。

我们如何在不混合询问的情况下解决这个问题? 我是这样安排的:

```css
.desktop-button {
  display: none;
}

@media (min-width: 601px) {
  .desktop-button {
    display: revert;
  }

  .mobile-button {
    display: none;
  }
}
```

`revert` 是将属性恢复到默认值的特殊关键字。 这是解除 `display: none` 设置在媒体查询之外。

或者,如果应用程序是桌面优先的,它看起来是这样的:

```css
.mobile-button {
  display: none;
}

@media (max-width: 600px) {
  .mobile-button {
    display: revert;
  }

  .desktop-button {
    display: none;
  }
}
```

像这样安排事情 更动词, 但我认为这是值得的。

尽管如此,还是有例外的。 有时候,只是太麻烦了 结构的东西这样。

例如,如果我们的布局完全不同,只存在于平板电脑上,那么用一个"只有平板电脑"的媒体查询来包裹它会很好:

```css
@media (min-width: 500px) and (max-width: 1023px) {
  .wrapper {
    display: flex;
    flex-direction: row;
    gap: 32px;
    align-items: flex-start;
    justify-content: center;
  }

  .wrapper:first-child {
    width: 200px;
    min-height: 200px;
  }
}
```

这个 *is* 可能将其重写为仅使用 `min-width`但它最终会使 CSS 更难理解。

归根结底,这是判断和直觉, 建立这种直觉的唯一途径就是实验。 尝试两种方法,看看什么对你最有效 在你的应用!

## 媒体查询和单位

创建时 `min-width` / `max-width` 媒体询问, 我们是否应该使用像素 ? 或者另一个单位,像rem斯?

```css
/* Should we do this: */
@media (min-width: 800px) {
  }

/* …Or this: */
@media (min-width: 50rem) {
}
```

**What's the difference?** 正如我们所学到的 [Module 1](https://courses.joshwcomeau.com/css-for-js/00-recap/06-units),则 `rem` 单位默认为 16px, 但可由开发者重新定义 *or by the end user.*

假如用户视力不佳,他们想提升文本的大小. 他们进入他们的浏览器设置,然后把基线字体大小提升到32px. 现在,每个 `rem` 单位等于32px而不是16px。

所以,现在的问题是: **Should our media queries be affected by the user's chosen baseline font size?**

长久以来,我一直认为答案是“不”,我对所有媒体查询都使用了像素。 但在过去几个月里 我重新考虑了这一立场

为了帮助我解释原因,让我们以这个课程平台为例. 在这个例子中,他们把基线字体大小调整为32px:

### 像素媒体查询

![The desktop layout is used, with HUGE text, and not much space for it](../../images/06_responsive_css_04_01_the_desktop_layout_is_used_with_huge_text_and_not_much_space_for_it.png)

### Rem 媒体查询

![The mobile layout is used, with HUGE text, and plenty of space for it](../../images/06_responsive_css_04_02_the_mobile_layout_is_used_with_huge_text_and_plenty_of_space_for_it.png)

切换

扩展

通过基于像素的媒体查询,无论用户默认字体大小如何,我们都坚持桌面布局. 当曲折到32px时,这意味着我们最终会有一个非常拥挤的布局:侧边栏会扩展并填满屏幕的一半(因为它使用基于rem的宽度).

当我们使用基于rem的媒体查询,我们翻到 *mobile* 视图(尽管他们正在使用桌面大小的窗口). 大文本有更多的呼吸空间,一般只是更好的体验.

为此, **I recommend using `rem` media queries in most situations.**

您还可以使用 `em` 改为 `rem`;当涉及媒体查询时,两个单元的功能完全相同.

欲了解更多信息,请查看我的博客文章, [“The Surprising Truth about Pixels and Accessibility”](https://www.joshwcomeau.com/css/surprising-truth-about-pixels-and-accessibility/#media-queries).

> 照我说的做,不要照我说的做
>
> 我在2022年中开始在自己的作品中使用基于rem的媒体查询. 不幸的是,这门课是创办的 *before* 这一点。 因此,本课程的一些课程仍将使用基于像素的媒体查询. 抱歉弄错了!
