# 抓到他们了

Source: https://courses.joshwcomeau.com/css-for-js/08-animations/15-gotchas

在使用3D变速器时,有许多速度突起需要注意. 这个教训将深入挖掘我遇到的一些问题. 我们还会更多地了解3D渲染背景是如何工作的!

## 将视角应用于后代

在“胶片”演示中,你可能注意到我们可以触发 [“doom flicker”](https://courses.joshwcomeau.com/css-for-js/08-animations/02-transitions#doom-flicker) 取决于我们在哪里徘徊:

**Why does this happen?** 当我们在卡片上徘徊时 我们让它旋转 如果我们的光标靠近卡片底部,这意味着它会旋转 *away from the cursor*这意味着它不会再徘徊。 因此元素在悬浮状态和非悬浮状态之间不断闪烁。

这和我们谈论末日闪烁时看到的一样 [with 2D transitions](https://courses.joshwcomeau.com/css-for-js/08-animations/02-transitions#doom-flicker). 我们可以用同样的策略来解决: `transform` 改为: *child*,使该元素能够监听 `:hover` 不动。

无论出于什么原因,这种效应在Firefox中更为严重,导致悬浮事件以零星和不一致的方式引发.

因此,我们基本上需要:

1. 设定的共享父
  
  视角
2. 每张收听盘/焦点的卡片上都有一个包装
3. 当包装器被徘徊/聚焦时应用过渡的儿童

这是第一个机会 设置这个:

有了这些变化,你应该看到这样的东西:

好消息是没有末日闪烁了 坏消息是我们似乎打破了视角投影 它似乎不再在3D中旋转.

**Here's the problem:** 联合国 `transform-style` 属性是 *not inheritable*。它创建了三维渲染上下文,但仅 *direct children* 默认情况下可以参与此上下文。

在之前的演示中,这不是一个问题,因为存在亲子直接的关系:

```html
<div class="wrapper"> <!-- Creates a 3D rendering context -->
  <a class="card-link"></a> <!-- Applies a 3D transform -->
</div>
```

*Now,* 不过,转变的元素是 *grand*子女 `.wrapper` 创建 3D 渲染上下文:

```html
<div class="wrapper"> <!-- Creates a 3D rendering context -->
  <a class="card-link"> <!-- Listens for hover/focus -->
    <article class="card"></article> <!-- Applies a 3D transform -->
  </a>
</div>
```

真正令人沮丧的是, *it recently changed.* 直到2021年,除Firefox外,这个演示本会在所有的浏览器中都效果很好. 结果发现Firefox是唯一一个 真正遵循这个规格的, 但是,所以尽管它是 *way* 不太方便,这其实是正确的行为。

**So how do we fix it?** 我们需要申请 `transform-style: preserve-3d` 至中层, `.card-link`:

```html
<style>
  .wrapper {
    perspective: 500px;
    transform-style: preserve-3d;
  }
  .card-link {
    display: block;
    /* 👇 This is the key change: */
    transform-style: preserve-3d;
  }
</style>

<div class="wrapper">
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/chrome.svg"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/firefox.svg"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/safari.png"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/edge.svg"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/opera.svg"
      />
    </article>
  </a>
</div>
```

**This was bewildering to me at first, but I've figured out what's going on here.** 我们把它拆了

默认 `transform-style: preserve-3d` 创建全新的3D渲染上下文. 就是这样 `.wrapper`.

**But!** 如果一个直接的孩子 *also* 套装 `transform-style: preserve-3d`它不会产生一个 *new* 上下文,内容 *forwards the context downwards,* 扩展 3D 渲染上下文,使孙子能够参与 。

也就是说, `transform-style: preserve-3d` 充当某种桥梁,允许后代参与祖先的3D渲染上下文. 只要每层每层 `transform-style: preserve-3d`,3D渲染语境将沿着链条排列。

*What about `perspective`?* 这个财产也不是可以继承的,但幸运的是,我们不必担心. 视角直接适用于3D渲染上下文. 只要我们的后代能够访问3D渲染上下文,视角就会自动应用.

如果你发现自己跑进这个虫子, 你不确定如何修复它, **I have a quick set of steps you can follow:**

1. 定位创建 3D 渲染上下文的祖先( 这将是设置
  
  视角
  
  ).
2. 定位应用3D变换的后代(例如:
  
  变换: 旋转X( )
  
  ).
3. 应用以下 CSS 宣布两者之间的每个要素:
  
  变换型:保存-3d;
  
  ,这将确保3D渲染上下文通过所有层层,并且可以被变形的后代使用.

> “继承”关键词
>
> 而不是设置 `transform-style: preserve-3d` 在孩子身上,我们也可以使用特殊的 `inherit` 关键字 :
>
> ```css
> .wrapper {
>   perspective: 500px;
>   transform-style: preserve-3d;
> }
> .card-link {
>   transform-style: inherit;
> }
> ```
>
> 我们学到的 [way back in Module 1](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/01-built-ins-and-inheritance#forcing-inheritance), `inherit` 从父证书复制此属性的值。
>
> 我喜欢这个方法,因为它感觉好像它传达了我的意图, 孩子们没有创造全新的3D渲染环境,他们继承了父母/祖先创造的!
>
> 不过,要清楚的是,这两种办法都完全一样。 那个 `inherit` 关键字复制/粘贴 `preserve-3d` 数值。

## 滚动堡和断开渲染背景

好吧,让我们看看另一个问题 从我们的原始演示。

当我们在最后一张牌上滑动时,你可能注意到一个卷轴汉堡溜进来:

奇怪的是,这似乎只在Chrome上发生,而且只在我们最初的演示中发生(将变换到孙子看来可以修复它?). 我相信这可能是一个浏览器错误, 但不幸的是,这种错误并不那么罕见。 我想当3D变换溢出时 很难正确识别

假设我们想修好它 也许我们可以通过堵住溢出 `overflow: hidden`?

好吧,让我看看:

```html
<style>
  .wrapper {
    perspective: 500px;
    transform-style: preserve-3d;
    /* 👇 This is the new declaration */
    overflow: hidden;
  }
</style>

<div class="wrapper">
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/chrome.svg"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/firefox.svg"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/safari.png"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/edge.svg"
      />
    </article>
  </a>
  <a href="/" class="card-link">
    <article class="card">
      <img
        src="https://courses.joshwcomeau.com/images/logos/opera.svg"
      />
    </article>
  </a>
</div>
```

这个修补了卷轴堡 **but it breaks the 3D rendering context:**

结果是,创建3D渲染上下文的元素(`.wrapper`这么说来 有点脾气? 有个 *whole bunch* 页:1 CSS 属性,当应用到同一元素时,会禁用3D渲染上下文。

名单包括:

- 溢额
- 剪辑路径
- 透明度
- 过滤器
- 混合弹簧模式

**How do we fix it?** 我们需要把这些属性移到不同的元素.

比如说,为了修复我们的卷轴堡 也许我们可以添加 `overflow: hidden` 改为新的父元素:

```html
<style>
  /* 👇 Applied to a new selector */
  .outer-wrapper {
    overflow: hidden;
  }
  .wrapper {
    perspective: 500px;
    transform-style: preserve-3d;
  }
  .card-link {
    transform-style: inherit;
  }
</style>

<!-- 👇 Brand new “outer-wrapper” tag: -->
<div class="outer-wrapper">
  
  <!-- Unchanged “wrapper”: -->
  <div class="wrapper">
    <a href="/" class="card-link">
      <article class="card">
        <img
          src="https://courses.joshwcomeau.com/images/logos/chrome.svg"
        />
      </article>
    </a>
    <a href="/" class="card-link">
      <article class="card">
        <img
          src="https://courses.joshwcomeau.com/images/logos/firefox.svg"
        />
      </article>
    </a>
    <a href="/" class="card-link">
      <article class="card">
        <img
          src="https://courses.joshwcomeau.com/images/logos/safari.png"
        />
      </article>
    </a>
    <a href="/" class="card-link">
      <article class="card">
        <img
          src="https://courses.joshwcomeau.com/images/logos/edge.svg"
        />
      </article>
    </a>
    <a href="/" class="card-link">
      <article class="card">
        <img
          src="https://courses.joshwcomeau.com/images/logos/opera.svg"
        />
      </article>
    </a>
  </div>
</div>
```

Ana Tudor有一个令人难以置信的博客文章,

- 工作时要注意的事情 CSS 三维

归根结底,需要一点时间来适应一些有3D变换的局限性和边框。 CSS但一旦你得到它, 它解开了一吨不可思议的可能性。

例如,几年前我重制了Windows 98的"文件传输"动画:

绕地球旋转的"月亮" 顺着地球的后面滑动 因为它在使用 `transform-style: preserve-3d`. 无需为此对z指数进行比对.

这个演示的代码超出了课程范围,但你可以 [view its source on Github](https://github.com/joshwcomeau/guppy/blob/master/src/components/WhimsicalInstaller/WhimsicalInstaller.js).
