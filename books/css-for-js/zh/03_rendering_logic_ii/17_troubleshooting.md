# 故障排查

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/17-troubleshooting

不幸的是，把 `position: sticky` 应用到元素上却什么都没发生，是非常常见的；元素就是不会粘住！

我们来看一些常见原因。

## 父元素正在隐藏/管理 overflow

在大型真实应用中，这可能是最常见的原因。

当我们把 `overflow` 设置为 `hidden`/`scroll`/`auto` 时，会创建 scroll container。而对于 sticky positioning 来说，元素会粘到*最近的 scroll container*。

下面是这个问题的具体例子：

```html
<style>
  main {
    /*
      Comment out this line to enable
      sticky positioning!
    */
  }
  header {
    position: sticky;
    top: 0;
  }
</style>

<main>
  <header>
    Sticky Header
  </header>
</main>
```

因为 `<main>` 设置了 `overflow: auto`，它会创建 scroll container。header 只会在*这个 scroll container 内部滚动*时粘住。

如果我们降低高度并添加一堆内容，scroll container 里就有足够内容需要滚动条。试着在黑色盒子内滚动：

```html
<style>
  main {
    overflow: auto;
    max-height: 200px;
  }
  
  header {
    position: sticky;
    top: 0;
  }
</style>

<main>
  <header>
    Sticky Header
  </header>
  <p>
    Because the main tag has a max-height, the content inside that element won't fit. The 'overflow: auto' means that this container will have its own scrollbar, and the header will stick *within this context*.
  </p>
  <p>
    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
  </p>
  <p>
    It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
  </p>
</main>
```

可以这样理解：`position: sticky` 只能在一个“context”中粘住。如果它位于 scroll container 内，它就只能在那个容器内粘住。

更让人沮丧的是，它甚至不必是直接父级——可能是某个很高层的祖先设置了 `overflow: hidden`，也许只是为了移除一个不想要的水平滚动条！

**我们如何弄清楚哪个元素是罪魁祸首？** 下面是一段可以在浏览器 devtools 中运行的代码片段，用来查找它：

```js
// Replace “.the-sticky-child” for a CSS selector
// that matches the sticky-position element:
const selector = '.the-sticky-child';

function findCulprits(elem) {
  if (!elem) {
    throw new Error(
      'Could not find element with that selector'
    );
  }

  let parent = elem.parentElement;

  while (parent) {
    const { overflow } = getComputedStyle(parent);

    if (['auto', 'scroll', 'hidden'].includes(overflow)) {
      console.log(overflow, parent);
    }

    parent = parent.parentElement;
  }
}

findCulprits(document.querySelector(selector));
```

你可以把这个片段复制/粘贴到浏览器控制台中，把 `selector` 替换成匹配 sticky 元素的 CSS 选择器。它会沿 DOM 树向上爬，寻找 `overflow` 被设置为 `auto`、`scroll` 或 `hidden` 的祖先。

**找到罪魁祸首之后，要如何修复？**

- 如果罪魁祸首使用
  
  overflow: hidden
  
  ，我们可以切换到
  
  overflow: clip
  
  。因为
  
  overflow: clip
  
  不会创建 scroll container，所以它没有这个问题！
- 如果罪魁祸首使用
  
  auto
  
  或
  
  scroll
  
  ，你
  
  可能
  
  可以移除这个属性，或者把它推到 DOM 更低的位置。这是一个棘手问题，通常没有快速解法。我们在
  
  上一个练习的解决方案
  
  中看过这类重构示例。

后面在第 5 模块中，我们会讨论一些[移除水平滚动条](https://courses.joshwcomeau.com/css-for-js/05-responsive-css/13-scrollburglars)的策略。现在只需要知道，如果 sticky positioning 不生效，很有可能是某个祖先正在管理 overflow。

## 容器不够大

我们在[上一课的练习 2](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/16-sticky-exercises)中见过这个例子。Sticky 元素只有在仍然位于父容器内部时，才会跟随视口。

确保你的 sticky 元素在父容器内有移动空间。

## Sticky 元素被拉伸

使用 Flexbox 或 Grid 时，sticky 元素可能沿交叉轴被拉伸。实际上，这会导致元素在父容器中没有可移动空间。

我们还没有讲 Flexbox，但如果你已经熟悉它，可以在[第 4 模块的这节课，“Sticky Sidebar”下方](https://courses.joshwcomeau.com/css-for-js/04-flexbox/12-recipes)看到问题和解决方案。

## 我的 sticky header 上方有一条细缝！

如果你希望某个元素紧贴视口边缘，可能会在 Chrome 中发现元素和边缘之间有一条细细的 1px 缝隙。

这是小数像素导致的舍入问题。我通过把 sticky 元素向内偏移 1 个像素解决了这个问题：

```css
header {
  position: sticky;
  top: -1px; /* -1px instead of 0px */
}
```

