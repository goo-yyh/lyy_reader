# 流线网格

Source: https://courses.joshwcomeau.com/css-for-js/07-css-grid/09-fluid-grids

也许最有名的 CSS Grid 片段是这样的:

尝试在全屏模式下重新调整“ result” 面板的大小, 以查看它是如何工作的 。

从根本上说,这个手巧的“世界名人”网格片段建立了一个有动态列数的网格。 每列的宽度会相同,它会尽量多地打包,同时保持在规定的最小值以上(在此情况下为150px).

当我们有一份我们想要制作的物品清单,像一组牌一样,这是有用的. 我们希望它们能统一, 并且无论屏幕大小, 或我们有多少物品, 都要妥善地铺平。

它也是一个非常复杂的片段,它利用了许多先进的方面 Grid 排版模式。 在此课中,我们要拆开它,学习每一块如何工作. 这是 *really* 有用,因为它给我们 一整套工具 我们可以在其它情况下使用!

## 使用 minmax 粘贴

早些时候,我们看到 [the “min”, “max”, and “clamp” functions](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/12-clamping-values) 可用于限制下限和/或上限之间的特定值。

CSS Grid 具有类似的功能: `minmax`.

以下是一个例子:

```html
<style>
  .grid {
    display: grid;
    gap: 16px;
    grid-template-columns:
      minmax(50px, 1fr)
      minmax(250px, 1fr);
  }
</style>

<main class="grid">
  <div class="card"></div>
  <div class="card"></div>
</main>
```

这里是我的心理模型 对于这里发生的事情: 我们想要有两个等宽的柱子(两个都) `1fr`)),但我们的第一列不应该缩小到50px以下,而第二列不应该缩小到250px以下.

这基本上是一种设置 `min-width` 在我们的网格栏。

同样, `minmax` 允许我们设置 `min-height` 当使用时 `grid-template-rows`.

一个快速得到的卡:灵活单位必须到达最后。 `minmax(1fr, 250px)` 无效, 因为 `1fr` 不是一个有效的“ 最小” 值。

## 以自动填充生成列

早些时候,我们看到如何 `repeat` 函数可以保存我们打字的一点:

```css
.grid {
  grid-template-columns: repeat(7, 1fr);
  /*
    ...is equivalent to:
    grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
  */
}
```

`repeat` 不过还有另一个把戏,它接受 *special keywords* 除了直立的数字。

假设我们有一些牌 正好是150px宽。 我们要用尽可能多的150px宽的柱子填充电网.

我们可以用它 `auto-fill`:

```html
<style>
  .grid {
    display: grid;
    gap: 16px;
    grid-template-columns:
      repeat(auto-fill, 150px);
  }
</style>

<main class="grid">
  <div class="card"></div>
  <div class="card"></div>
  <div class="card"></div>
  <div class="card"></div>
  <div class="card"></div>
  <div class="card"></div>
</main>
```

检查浏览器的网格, 并调整“ Result” 面板的大小 。 注意,随着可用空间的增加,列的数量也会增加。

当可用的空间不是150px的完美倍数时,我们有一些剩余空间. 我们能控制列是如何与 `justify-content`:

```html
<style>
  .grid {
    display: grid;
    justify-content: space-evenly;
    gap: 16px;
    /*
      Try changing “auto-fill” to
      ”auto-fit”, when fullscreened:
    */
    grid-template-columns:
      repeat(auto-fit, 150px);
  }
</style>

<main class="grid">
  <div class="card"></div>
  <div class="card"></div>
</main>
```

`auto-fill` 允许我们执行 *fluid principles* 输入 CSS Grid如我们所见 [a previous module](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/17-fluid-design),流体设计使用根据容器大小自动转移的制约,而不是在特定的视点大小上指定明确的行为.

## 把它们放在一起

好吧,所以我们知道 `minmax` 让我们锁定一个特定范围的值 我们知道 `repeat` 具有特殊价值 `auto-fill`,生成动态列数。

当我们把它们组合在一起,我们再创造世界名人 Grid 片断 :

```html
<style>
  .grid {
    display: grid;
    gap: 16px;
    grid-template-columns:
      repeat(auto-fill, minmax(150px, 1fr));
  }
</style>

<main class="grid">
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
</main>
```

这个算法是这样运作的:

1. 找出有多少列可以装在最小可接受尺寸,150px.
2. 缩放每个列以填充整个水平空间

如果容器是450px宽的,那么我们可以在150px完全装上3根柱子,没有剩余空间.

如果容器是480px宽的,我们仍然只能装3列,但还有30px的剩余空间. 每个柱子得到10px宽, 所以我们有3个柱子 160px宽, 完美地填充480px宽容器。

**Note:** 这有点太简单了。 真实算法会从计算中减去空隙或粘贴等额外空间,支持有不同比例的列. 但这是基本想法!

### 自动填充对自动装配

除此以外, `auto-fill` 关键词,还有一个 `auto-fit` 关键词

大多数时候,这两个属性的运作方式完全相同,可以互换使用. 但有一个显著的区别。

假设我们在制作数据动态列表 我们可能有20件 或40件 或2件

当我们有多余的空间时怎么办? 假设我们有6项的空间,但我们只有2项. 我们应该多创建4个空栏,还是把两列拉长到超宽,填满可用的空间?

这是根本的区别 `auto-fill` (许多空栏)和 `auto-fit` (伸展的超宽柱子).

在片段里你自己试试:

```html
<style>
  .grid {
    display: grid;
    justify-content: space-evenly;
    gap: 16px;
    /*
      Try changing “auto-fill” to
      ”auto-fit”, when fullscreened:
    */
    grid-template-columns:
      repeat(auto-fit, 150px);
  }
</style>

<main class="grid">
  <div class="card"></div>
  <div class="card"></div>
</main>
```

就我个人而言,我几乎总是用 `auto-fill`因为它能确保我的网格的一致性 不管我有多少项。 但是,如果你想确保 元素跨越100%的可用空间, `auto-fit` 已经覆盖。

关于此区分的更多信息,请查看 [this fantastic article](https://css-tricks.com/auto-sizing-columns-css-grid-auto-fill-vs-auto-fit/) 由萨拉·苏伊丹主演

## 响应的微调

目前,我们一直使用最小宽度非常小,150px的卡片.

注意如果我们选择更大的最小宽度时会发生什么 :

```html
<style>
  .grid {
    display: grid;
    gap: 16px;
    grid-template-columns:
      repeat(auto-fill, minmax(400px, 1fr));
  }
</style>

<main class="grid">
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
</main>
```

我们已经宣布我们的柱子永远不要缩小到400px宽以下,这导致在较小的屏幕上横向溢出!

我们怎样才能解决这个问题? 有两个选择

### 应对办法

我们总是可以使用一个媒体查询,当网格结构低于最低阈值时改变:

```html
<style>
  .grid {
    display: grid;
    padding: 16px;
    gap: 16px;
    grid-template-columns: 1fr;
  }

  @media (min-width: 450px) {
    .grid {
      grid-template-columns:
        repeat(
          auto-fill,
          minmax(400px, 1fr)
        );
    }
  }
</style>

<main class="grid">
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
</main>
```

当我们的景点较小时,我们将坚持一个更简单的网格布局:一个单列. 我们只能用我们的世界名人 Grid 片段在更大的屏幕上, 当我们有足够的空间它。

**Note that the media query has a 50px buffer.** 我以450px翻开开开关 尽管我们最小的卡宽是400px 这增加了足够的铺垫空间(共32px,每边16px),以及一个滚动条(10-15px,取决于操作系统).

### 流体方法

或者,我们可以对我们的片段增加另一个限制:

```html
<style>
  .grid {
    display: grid;
    padding: 16px;
    gap: 16px;
    grid-template-columns:
      repeat(
        auto-fill,
        minmax(min(400px, 100%), 1fr)
      );
  }
</style>

<main class="grid">
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
  <div class="item"></div>
</main>
```

唉哟,真是片段啊 让我们谈谈这里发生的事

评估的第一部分是:

- 分钟( 400px, 100%)

`100%` 提及 `.grid` 元素宽度 。 如果我们在大监视器上看到这个 `.grid` 也许800px宽,所以 `100%` 决定 `800px`.

`min()` 选择两个值中较小的, 所以在一个大的显示器上, `400px` 从此表达式返回。

然而,在一个较小的屏幕上, `100%` 也许只有250px。 在这种情况下, `100%` 因为它比其他的要小 `400px` 选项。

一旦我们知道哪个值较小,产生的值就会插入“世界名人”片段:

```css
/* On large screens: */
.grid {
  grid-template-columns: repeat(
    auto-fill,
    minmax(400px, 1fr)
  );
}

/* On small screens: */
.grid {
  grid-template-columns: repeat(
    auto-fill,
    minmax(100%, 1fr)
  );
}
```

那么这两种方法中哪一种更好?

不受欢迎但真实的答案是它取决于!

当我在独奏项目上工作时, 我倾向于采用流体方法, 因为我已经使用这些技术一段时间了, 我对它们很满意。

但是,当与一群其他的虔诚人士合作时,我可能会采取反应灵敏的办法。 多数 JS 德夫们对这些先进的东西不太满意 CSS 技术(这也是我建造这门课程的部分原因!),我不想写出对同事不可理解的代码。

和高级差不多 JS 技术,比如复发。 复古是一种强大的工具,但在某些情况下,使用更直接的迭代方法可能更明智,这样低级的队友就可以理解和贡献代码.
