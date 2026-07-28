# Flexbox 互动

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/11-flex-interactions

到目前为止,我们一直在讨论 Flexbox 独自一人。 让我们看看如何 Flexbox 与其他属性和布局模式交互。

## 定位弹性子女

如果一个灵活的孩子得到绝对定位或固定定位,你会怎么想?

```html
<style>
  .row {
    display: flex;
  }

  .help-btn {
    flex: 1;
    position: fixed;
    right: 0;
    bottom: 0;
  }
</style>

<section class="row">
  <main>
    <!-- Stuff here -->
  </main>
  <div class="help-btn"></div>
</section>
```

我们把 `.help-btn` 通过请它参与弹性布局(带有 `flex: 1`),但也给出了定位布局(与 `position: fixed`).

当布局模式发生冲突时, **positioned layout always wins.** 我们的帮助按钮将固定在景点右下角, `.row` Flex 容器会忽略它,并假装它只有一个孩子(`<main>`).

一般来说,元素不能同时参与多个布局模式. 要么是使用弹性箱,要么是使用定位布局. 这归根结底是件好事 因为 CSS 如果这不是真的,那会复杂得多!

自己看——尝试在其中添加各种弹性属性 `.row` (如: ) `justify-content`, `flex-direction`,并尝试删除 `<div class="help-btn">` 键。 它不应该影响任何事情:

```html
<style>
  .row {
    display: flex;
  }

  .help-btn {
    flex: 1;
    position: relative;
    right: 0;
    bottom: 0;
  }
</style>

<section class="row">
  <main>
    Hello World
  </main>
  <div class="help-btn">?</div>
</section>
```

> 相对定位呢?
>
> 这个规则的一个例外是相对定位,但它是一种特殊的情况.
>
> 当你给出某种相对位置时,你指示它根据其正常位置移动. 这个正常位置从它碰巧通过何种布局模式得到"继承".
>
> 如果给出一个弹性子相对定位,则该元素在技术上是用两种不同的布局模式渲染的,但它们是相容的;该元素首先布置在弹性容器内,然后用上/左/右/下方的布局进行移植.
>
> 同样,粘性定位也可以在弹性容器中工作,尽管那里有一点"gotcha". 下课再看!

## 边际崩溃

在单元1中,我们了解到 [margin collapse](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/11-margin-collapse-intro)当两个区块级元素相邻或筑巢时,它们的边距可以重叠,或者被吸收.

*Margin collapse is exclusive to Flow layout.* 当元素被布置在弹性框母体内时,就不会发生.

作为网络的"原始"布局模式,Flow是围绕文档构建的,边距崩溃在文档涉及时会有很多意义. 但是当我们构建动态网络应用的布局时,崩溃的边际并不那么合理.

这里有一个演示。 尝试改变 `.column`'Display' 属性到"块",看边缘会怎样!

```html
<style>
  .column {
    flex-direction: column
  }
  p {
    margin: 16px;
  }
</style>

<section class="column">
  <p>This is a paragraph.</p>
  <p>Because it's in a flex column, its margins won't collapse.</p>
  <p>This is a good thing, but it can be confusing.</p>
</section>
```

## Flexbox 和z指数

有个谜语要告诉你: `z-index` 似乎在这个例子中起作用?

```html
<style>
  .wrapper {
    display: flex;
  }

  .first {
    z-index: 2;
    width: 100px;
    height: 100px;
    background: slateblue;
  }
  .second {
    /*
      Change z-index to 3, and watch
      the order flip! This happens
      even though these elements are
      not using Positioned layout.
    */
    z-index: 3;
    width: 100px;
    height: 100px;
    background: deeppink;
    margin-left: -25px;
    margin-top: 25px;
  }
</style>

<section class="wrapper">
  <div class="first"></div>
  <div class="second"></div>
</section>
```

这是好奇,对不对? 两者 `.first` 和 `.second` 静态定位。 粉色盒子应该坐到蓝色的上面 然而,因为 `.first` 已经 `z-index: 2`它飘在上面!

之前,我们得知 `z-index` 属性被定位布局算法使用。 这在流程布局上没有任何影响 所以我们需要添加 `position: relative` 设置 `z-index`.

但事实证明, Flexbox 算法 *also supports z-index*如果我们的元素被设定为 Flexbox时,它使用 `z-index` 仿佛是按定位布局完成的。

同样的事情也是 CSS Grid; 儿童在 Grid 可使用布局 `z-index` 不设置 `position: relative`.

记住 CSS 由布局模式组成,每个布局模式决定每个属性应做什么。 已经定位, Flexbox,以及 Grid 全部执行 Z 索引支持 。 流量布局没有。

## 练习

### 组合布局模式

虽然 Flexbox 是超级强大的, 有某些事情 它不能自己做。

假设我们试图建立这种UI:

具体而言,它有这些制约因素:

- 两个等宽的列
- 容器应该是
  
  第一栏
  
  .
- 第二栏应垂直滚动,因为它将不适合较短的容器。

这是一个棘手的练习!

```html
<style>
  section {
    display: flex;
    gap: 32px;
    border: 3px solid hotpink;
    overflow: hidden;
  }
  
  .col {
    flex: 1;
    padding: 16px;
  }
</style>

<section>
  <div class="col">
    <h1>Growing Column</h1>
    <p>This column will grow very tall indeed, whilst the adjacent one will be clamped to whatever height this one rests at!</p>
    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
  </div>
  
  <div class="col">
    <p>Here is a list of all the letters in the English language:</p>
    <ol>
      <li>Item A</li>
      <li>Item B</li>
      <li>Item C</li>
      <li>Item D</li>
      <li>Item E</li>
      <li>Item F</li>
      <li>Item G</li>
      <li>Item H</li>
      <li>Item I</li>
      <li>Item J</li>
      <li>Item K</li>
      <li>Item L</li>
      <li>Item M</li>
      <li>Item N</li>
      <li>Item O</li>
      <li>Item P</li>
      <li>Item Q</li>
      <li>Item R</li>
      <li>Item S</li>
      <li>Item T</li>
      <li>Item U</li>
      <li>Item V</li>
      <li>Item W</li>
      <li>Item X</li>
      <li>Item Y</li>
      <li>Item Z</li>
    </ol>
  </div>
</section>
```

**Solution:**

> 视频跳过 。

一个常见的替代解决方案是使用绝对定位(检查 [an example from Poissoj](https://stackblitz.com/edit/js-fagkqf?file=index.html) 和 [another from Guglielmo](https://codepen.io/guglielmodanna/pen/bGqqPbG)).

这些解决方案非常有效,但有一个小的区别:光标必须放在列表上才能滚动工作。 在粘着的溶液中,滚动在粉色盒内任何地方都有效.
