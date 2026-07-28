# 内置声明与继承

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/01-built-ins-and-inheritance

![Rendering Logic I cover](../../images/02_rendering_logic_i_01_cover.png)

从根本上说，CSS 的目标是让你控制应用内容的外观和布局。

你并不是从一张完全空白的画布开始的；HTML 标签本身就带有一些最小化的样式。例如，下面是 Chrome 86 中 `<a>` 标签的内置样式：

```css
a {
  color: -webkit-link;
  cursor: pointer;
  text-decoration: underline;
}
```

这些样式属于 *user-agent stylesheet*。每个浏览器都会带着自己的一套样式表，里面包含这类基础样式。HTML 规范里有一些硬性规则，但大多数情况下，各浏览器会自行决定默认样式。这也是为什么不同浏览器里的焦点环看起来差异很大！

过去，我们经常会使用 CSS reset? 来清除很多默认的 user-agent 样式。到了今天，浏览器渲染元素的方式已经更一致了一些，同时大家也越来越意识到：我们不应该期待网站或应用在所有浏览器和设备上都 *完全相同*。

> 我的个人 Global Styles 模板
>
> 每当我开始一个新项目时，都会依赖一组基础的功能性 CSS 规则。我在博客上分享过这些全局样式：
>
> - A Modern CSS Reset

> Chrome 的源代码
>
> 如果你想进一步了解 user-agent stylesheet，可以直接从 Chrome 的源代码里查看 [Chrome 浏览器的完整样式表](https://source.chromium.org/chromium/chromium/src/+/master:third_party/blink/renderer/core/html/resources/html.css)。
>
> 这份样式表里包含很多冷门 CSS。从学术角度看很有意思，但花时间研究它并没有太多实际收益。

## 继承

假设我们有一个粉色段落，其中包含一小段强调文本：

```html
<style>
  p {
    color: deeppink;
  }
</style>

<p>
  I know <em>you</em> are, but what am I?
</p>
```

注意，单词 `you` 外面包了一层 `<em>` 标签。

为什么 `you` 这个词也是粉色的？仔细想想，我们并没有给 `em` 元素加任何样式，只给段落加了样式。

答案是：*某些* CSS 属性会 *继承*。当我给一个元素应用 `color` 时，这个值会向下传递给它的所有子元素和后代元素。

不过，并不是所有 CSS 属性都会继承。来看另一个例子：

```html
<style>
  p {
    border: 1px solid hotpink;
  }
</style>

<p>
  I know <em>you</em> are, but what am I?
</p>
```

情况很类似，只不过这一次我们不是设置粉色文本，而是设置粉色边框。

注意，`border` 值 *不会* 传递给 `em`。页面上仍然只有一个边框，而且它包住的是整个段落。

如果我们显式地把相同的 `border` 值同时加到段落和强调标签上，就会在段落内部看到第二个边框：

```html
<style>
  p, em {
    border: 1px solid hotpink;
  }
</style>

<p>
  I know <em>you</em> are, but what am I?
</p>
```

如果你写过一段时间 CSS，这个行为大概不会让你惊讶，但认真想一下，它其实有点奇怪！

CSS 规范的制定者选择让某些属性可继承，是为了开发体验上的便利。这是个 DX? 问题。如果我们必须不断给容器里的每个子元素和后代元素重新应用相同的文字颜色，会非常烦人。

大多数会继承的属性都和排版相关，比如 `color`、`font-size`、`text-shadow` 等等。你可以在 SitePoint 上找到一份大致完整的 [可继承属性列表](https://www.sitepoint.com/css-inheritance-introduction/#list-css-properties-inherit)。

### 它是原型式的！

> Video skipped.

如果你想自己试一试，下面是上面视频中的代码片段：

```js
class Main {
  color = 'black'
}

class Paragraph extends Main {
  backgroundColor = 'red'
}

class Span extends Paragraph {
}

const s = new Span();

console.log(s.color);
```

```html
<main style="color: black;">
  <p style="color: red;">
    Hello <span>World</span>
  </p>
</main>
```

### 强制继承

有时候，你可能希望某个属性继承，即使它通常不会这么做。

链接颜色就是一个很好的例子。默认情况下，锚点标签有内置样式，会让未访问、未激活的链接呈现蓝色：

```html
<p>
  This paragraph contains <a href="#">a hyperlink</a>!
</p>
```

前面我们已经看过，`<a>` 标签的“内置”样式是这样的：

```css
a {
  color: -webkit-link;
  cursor: pointer;
  text-decoration: underline;
}
```

问题在于，即使 `color` 是一个可继承属性，**它也会被默认样式覆盖**，也就是 `color: -webkit-link`?。

我们可以显式告诉锚点标签继承其所在文本的颜色，从而解决这个问题：

```html
<style>
  a {
    color: inherit;
  }
</style>

<p>
  This paragraph contains <a href="#">a hyperlink</a>!
</p>
<p style="color: red;">
  This is a red paragraph with <a href="#">another link</a>.
</p>
```
