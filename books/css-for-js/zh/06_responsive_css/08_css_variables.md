# CSS 变量

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/08-css-variables

CSS 变量是最令人兴奋的发展 CSS 永远的 他们是 **incredibly powerful**他们解开了许多非常有效的工作流程。

我们已经短暂地看到它们了, 但是在这个课中,我们将更深入地理解它们是什么,它们是如何工作的,为什么它们如此伟大.

## 自定义属性

首先要明白的是,我们... CSS 变量是,它们的作用完全像 *properties* (喜欢 `display`, `color`页:1 我们没有设定变量,我们创造了全新的财产:

```css
strong {
  display: block;
  color: red;
  --favorite-food: tomato;
  --temperature: 18deg;
}
```

自定义属性总是从两个破折线开始(`--`,以区别于内置属性.

自定义属性也可以继承,就像 `color` 或 `font-size`。检查你的支架上的锚标签,看看我的意思:

主播继承了字体大小 *and* 我们的习惯 `--favorite-food` 属性 :

![A screenshot showing the two properties inherited from main on the anchor tag](../../images/06_responsive_css_08_01_a_screenshot_showing_the_two_properties_inherited_from_main_on_the_anchor_tag.png)

当然 `--favorite-food` 本身没有任何影响; CSS 渲染引擎不会利用那个属性。 但是,我们可以利用 `var` 函数 :

```html
<style>
  main {
    font-size: 2rem;
    --favorite-food: tomato;
  }

  a {
    padding: 32px;
    background-color: var(--favorite-food);
  }
</style>

<main>
  <section>
    <a>Hello World</a>
  </section>
</main>
```

(我在这里有点害羞; `tomato` 这是其中之一 [140 named HTML colors](https://htmlcolorcodes.com/color-names/). 多数食物实际上不作为颜色使用. )

## 非全球

一个常见的误解是: CSS 变量是“全球”。 当我们附上一个 CSS 变量到一个元素, 它只提供给该元素及其子孙:

```html
<style>
  a {
    --color: red;
  }

  main {
    color: var(--color);
  }
</style>

<main>
  <section>
    <a>Hello World</a>
  </section>
</main>
```

变量 `--color` 仅供 `a` 及其子孙。 何时 `main` 试图使用它,它没有效果,因为财产被定义在树下。

和瞄准镜类似 JavaScript:

```js
function main() {
  console.log(color); // Not defined

  function section() {
    function a() {
      let color = 'red';
    }
  }
}
```

我认为这种误解的原因是 CSS 变量经常被挂起 `:root`:

```css
:root {
  --color-primary: red;
  --color-secondary: green;
  --color-tertiary: blue;
}
```

`:root` 属于 `html` 标记,“根” HTML 文档。 通过附加我们 CSS 对顶层元素的变量,它们通过整个 DOM 树。

但我们可以附加 CSS 变量为 *any* 选手! 没有 *have* 成为根 `html` 标记。 我经常用 CSS 在树上降低变量。 不久见其例.

> 丧失继承权
>
> 默认,全部 CSS 变量可以继承。 这就是为什么 CSS 挂起变量 `:root` 可在全球范围查阅。
>
> 但是,如果我们 *only* 想要我们的 CSS 变量的价值只提供给有关要素,而不是其任何子女?
>

>
> 一个激动人心的新API使得这成为可能. 是这样的:
>
> `@property` 允许我们配置一个特定的变量。 在这种情况下,我们规定 `--text-color` 拥有一个默认为黑色的颜色值,并且它不会继承.
>
> 如果你在支持的浏览器中查看这个,你会注意到第一行是粉红色的,但第二行是黑色的:
>
> ![the two text lines from the above snippet. The first line is pink, the second is black.](../../images/06_responsive_css_08_02_the_two_text_lines_from_the_above_snippet_the_first_line_is_pink_the_second_is_black.png)
>
> 这个功能在Chrome,Safari,和Edge都有,它很快会来到Firefox! 您可以看到最新的支持信息 [on caniuse](https://caniuse.com/mdn-css_at-rules_property).

## 默认值

我们 `var` 函数需要两个参数。 第二个参数是一个默认值:

```css
.btn {
  padding: var(--inner-spacing, 16px);
}
```

如果我们 `.btn` 元素或它的祖先之一给 `--inner-spacing` 属性,将使用该值。 否则将使用16px的倒置.

## 反应属性

如果你用过 CSS 预处理器类似 Sass 或 Less你可能会在想 *“So what? We've had variables in preprocessors for years!"*.

最大的区别是 CSS 预处理器只能用于生成 *initial* 数值。 A级 `.scss` 文件将编译为 `.css` 文件,变量在此过程中解决,在代码在浏览器中运行之前。

**With CSS variables, however, the variable exists in the browser.** 也就是说我们可以用 JavaScript.

看看这个:

```html
<style>
  button {
    font-size: var(--inflated-size);
  }
</style>

<button>Click me</button>

<script language="javascript">
  let fontSize = 1;
  const button = document.querySelector('button');
  
  button.addEventListener('click', () => {
    fontSize += 0.25;
    button.style.setProperty(
      '--inflated-size',
      fontSize + 'rem'
    );
  });
</script>
```

CSS 变量为 *reactive*——当其值变化时,任何引用该值的属性也会发生变化. 在这种情况下,点击按钮将使我们更新值。 `--inflated-size`,自动更新按钮 `font-size` 属性。

能够从内部突变变量 JS 打开许多令人兴奋的门。

## 与 JS 框架

CSS 变量与 JS 框架。

举个例子 React 和 styled-components:

```html
import styled from 'styled-components';

function ConfirmationMessage({ status, children }) {
  return (
    <Wrapper
      style={{
        '--main-color': status === 'success'
          ? 'green'
          : 'red'
      }}
    >
      {children}
    </Wrapper>
  );
}

const Wrapper = styled.p`
  font-weight: 500;
  background: white;
  padding: 32px;
  border-radius: 2px;
  color: var(--main-color);

  @media (min-width: 500px) {
    border-left: 2px solid var(--main-color);
  }
`;

const App = () => (
  <ConfirmationMessage status="error">
    Something has exploded
  </ConfirmationMessage>
);

export default App;
```

在这个例子中,我们指派一个新的 CSS 名为自定义属性 `--main-color` 以 `status` 螺旋桨。 像其他的一样 CSS 声明,可以设置为内置样式。

内部 `Wrapper` 样式定义,我们访问该值并分配给 `color` 属性。

正如我们所知 [earlier in the course](https://courses.joshwcomeau.com/css-for-js/03-components/08-dynamic-styles), styled-components 有自己的内置解决方案 动态样式, 但我更喜欢尽可能使用平台特性。 我学习的技能 CSS 变量将与 *any* 工具或框架。

(上面说, styled-components'内插语法更强大,可以做一些不可能的事 CSS 变量。 例如,我们可以插到一整块 CSS 基于条件,或动态创建媒体查询. 因此,这是值得知道 两种策略,如果你合作 styled-components!)

## 响应值

我们可以利用这个事实 CSS 变量对我们在反应性设计方面的优势是被动的。

例如,让我们看看交互式移动UI元素如按钮或输入.

正如我们早些时候所看到的那样,在敲打事物时,我们的手指并不是特别精确的乐器(这是一种 *coarse* 指针,以官方说法). 我们都经历了挫折感 尝试开发一个超级微小的复选框, 并且无法击中它。

内 [Apple's Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/ios/visual-design/adaptivity-and-layout/)他们建议水龙头最小尺寸为44×44px。

我们 CSS 按钮可能看起来是这样的:

```jsx
const FancyButton = styled.button`
  /* Other styles omitted for brevity */

  @media (pointer: coarse) {
    min-height: 44px;
  }
`;
```

这工作做得足够好,但实际上,我们还有许多其他需要执行的组件! 也许一个 `TextInput` 组件,默认为毫秒:

```jsx
const TextInput = styled.input`
  /* Other styles omitted for brevity */
  min-height: 32px;

  @media (pointer: coarse) {
    min-height: 44px;
  }
`;
```

我们可以用 CSS 这里的变量可以让我们的生活变得更容易一些。

首先,让我们定义一个新的全球 CSS 变量, `--min-tap-height`:

```jsx
const GlobalStyles = createGlobalStyle`
  @media (pointer: coarse) {
    html {
      --min-tap-height: 44px;
    }
  }
`;
```

*We only define this variable for folks with a coarse pointer.* 我们会让变数 不确定给其他人。

然后,我们就可以利用我们内部的房产 styled-components:

```jsx
const FancyButton = styled.button`
  min-height: var(--min-tap-height);
`;

const TextInput = styled.input`
  min-height: var(--min-tap-height, 32px);
`;
```

如果用户使用鼠标或其他“罚款”指针, `--min-tap-height` 永远不会被设定。 `FancyButton` 不会有一个 `min-height`,以及 `TextInput` 将返回到32px的默认值。

但如果用户使用手指或类似的“粗”指针, `--min-tap-height` 将设定为 `44px`,而该值将被用于两个组件。

这是一个非常巧妙的伎俩,因为它意味着我们没有用任何媒体查询/响应逻辑来跨越单个组件. 同时,单个组件仍然能够设置默认 `min-height` 使用后退语法的值。

> 踢踏目标诡计
>
> 在某些情况下,我们也许想用我们的水龙头目标尺寸来略微一些。 在9号单元,我们会学习 [an alternative way](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/06-mobile-ux#increasing-target-sizes) 在不影响设计的情况下增加水龙头目标大小。

## 锻炼

### 堆叠的牌

此 UI 具有堆叠的卡片功能 。 根据视图大小,我们要应用不同的样式:

目前,我们正在解决这个问题,为 `padding`, `gap`,以及 `border-radius` 媒体内部查询。 比如说,我们变了 `padding` 打开 `main`:

```css
main {
  padding: 8px;
}

@media (min-width: 350px) {
  main {
    padding: 16px;
  }
}

@media (min-width: 500px) {
  main {
    padding: 32px;
  }
}
```

你的任务就是看能不能简化 CSS 一点点通过使用 CSS 变量。

**Acceptance Criteria:**

- 页:1 CSS 变量应保持间隔值,以便
  
  粘贴
  
  /
  
  差额
  
  /
  
  边框线
  
  可以通过编辑单个值来更改.
- 媒体查询不应直接改变
  
  粘贴
  
  /
  
  差额
  
  /
  
  边框线
  
  .

```html
<style>
  main {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 8px;
  }
  article {
    border-radius: 8px;
    padding: 8px;
  }

  @media (min-width: 350px) {
    main {
      gap: 16px;
      padding: 16px;
    }
    article {
      border-radius: 16px;
      padding: 16px;
    }
  }

  @media (min-width: 500px) {
    main {
      gap: 32px;
      padding: 32px;
    }
    article {
      border-radius: 32px;
      padding: 32px;
    }
  }
</style>

<main>
  <article>Card 1</article>
  <article>Card 2</article>
  <article>Card 3</article>
</main>
```

**Solution:**

> 视频跳过 。
