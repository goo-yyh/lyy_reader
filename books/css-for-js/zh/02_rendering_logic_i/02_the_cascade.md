# 层叠

一个元素可以同时匹配很多条 CSS 规则：

```html
<style>
  p {
    color: hsl(0deg 0% 10%);
    font-weight: 700;
  }

  .introduction {
    color: violet;
  }
</style>

<p class="introduction">
  Hello world
</p>
```

这个段落会呈现为紫色粗体。`font-weight` 没有冲突，因此采用 `p` 规则中的声明；两条规则都声明了 `color`，层叠算法会为这个属性选出一个值。

层叠是**逐个属性**进行的。它不会选中整条规则、再把另一条规则整体丢弃。

## 决策顺序

选择器优先级只是整个算法中的一个阶段。对作者样式而言，可以使用下面这套实用模型：

1. **相关性：**保留选择器匹配，并且媒体查询等条件为真的声明。
2. **来源与重要性：**比较用户代理、用户和作者来源，以及声明是否带有 `!important`。
3. **层叠层：**比较声明所在 `@layer` 的优先顺序。
4. **选择器优先级：**比较仍未分出胜负的选择器。
5. **作用域接近度：**对于 `@scope` 内优先级相同的规则，作用域根离目标更近的规则胜出。
6. **出现顺序：**前面条件全部相同时，后出现的声明胜出。

只有在某一步仍然平手的声明，才会进入下一步比较。一个选择器即使拥有极高优先级，也无法挽救已经输给更高来源或更高层叠层的声明。

动画和过渡在这个顺序里占有特殊位置。过渡正在生成属性值时，该值甚至高于重要声明；动画值高于普通声明，但低于重要声明。

### 来源与 `!important`

对于普通声明，作者样式高于用户样式，用户样式又高于用户代理默认值。重要声明会反转相关的来源顺序：重要的用户偏好高于重要的作者样式，重要的用户代理规则还可能高于二者。

这种反转是刻意设计的。用户可能需要借助个人样式表改善可读性或无障碍体验。不要只为了赢下一场局部选择器竞争就使用 `!important`；它会把声明移入另一个优先组，让后续覆盖更加困难。

## 选择器优先级

在来源、重要性和层叠层都相同的情况下，选择器按三列权重比较：

1. ID 选择器
2. 类选择器、属性选择器和伪类
3. 类型选择器和伪元素

从左到右逐列比较：

```css
/* 0-0-1 */
button {
  color: navy;
}

/* 0-1-0 */
.action {
  color: seagreen;
}

/* 1-0-0 */
#save {
  color: rebeccapurple;
}
```

如果三个选择器都匹配同一个按钮，`#save` 胜出。若优先级相同，则由源码顺序决定：

```css
.action {
  color: seagreen;
}

.action {
  color: darkorange;
}
```

按钮会变成深橙色，因为第二条声明出现得更晚。

元素的内联 `style` 属性高于同一总体来源中的普通作者规则。`!important` 不是额外增加的一点选择器优先级；重要性在比较选择器之前就已经决定。

当我们需要精确匹配、却不想增加优先级时，`:where()` 伪类很有用：

```css
/* The whole selector has specificity 0-0-1. */
:where(.dialog, .popover) button {
  font: inherit;
}
```

`:where()` 参数对优先级的贡献恒为零。相比之下，`:is()`、`:not()` 和 `:has()` 会采用其参数列表中最高的选择器优先级。

## 层叠层

层叠层允许项目显式安排优先顺序，不必不断提高选择器权重：

```css
@layer reset, base, components, utilities;

@layer base {
  #save {
    color: navy;
  }
}

@layer components {
  .button {
    color: seagreen;
  }
}

@layer utilities {
  :where(.danger) {
    color: crimson;
  }
}
```

对于**普通**声明，后面的层高于前面的层。因此，低优先级的工具类规则仍然会击败 `base` 层中的 ID 规则。未放入任何层的普通样式，又高于所有分层的普通样式。

重要声明会反转层的顺序。在带 `!important` 的分层声明之间，较早的层胜出；未分层的重要声明则低于分层的重要声明。利用这种反转，可以把少数不可突破的约束放进靠前的保护层，而不必提高选择器权重。

最好在入口附近集中声明一次顺序：

```css
@layer guardrails, reset, base, components, utilities;
```

以后继续向这些命名层添加规则，不会改变已经确定的层顺序。

## 一个有边界的 JavaScript 类比

最终结果看起来有点像对象合并：

```js
const appliedStyles = {
  ...lowerPriorityDeclarations,
  ...higherPriorityDeclarations,
};
```

这个类比可以解释为什么没有冲突的属性会被保留，而冲突属性会被替换；但它**不能**模拟 CSS 如何决定优先顺序。在浏览器得到最终声明集合之前，来源、重要性、层、选择器、作用域、继承和源码顺序都会参与计算。

组件作用域样式可以减少意外冲突，却不会关闭层叠。全局规则、第三方 CSS、状态选择器、内联样式和层仍然可能彼此影响。制定一套简单、可预测的优先级策略，比假设框架会让优先级失效更可靠。

完整的优先顺序表可以参考 [MDN 的层叠介绍](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Introduction)。

## 练习

使用前面的分层 CSS，判断这个按钮的颜色：

```html
<button id="save" class="button danger">
  Delete draft
</button>
```

然后在样式表末尾加入一条未分层规则：

```css
.button {
  color: black;
}
```

### 解答

加入未分层规则之前，按钮是深红色。`utilities` 是三条匹配普通规则中位置最靠后的层，因此在比较选择器优先级之前，它的声明就已经胜出。

加入未分层规则之后，按钮变成黑色。未分层的普通作者样式高于命名层中的普通样式，即使 `.button` 的选择器优先级低于 `#save`。
