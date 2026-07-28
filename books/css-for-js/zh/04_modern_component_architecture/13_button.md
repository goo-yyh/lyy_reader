# 按钮

Source: https://courses.joshwcomeau.com/css-for-js/03-components/12-button

我们的面包屑组件有一些棘手的元素, 但最终它不是一个非常动态的组件。 让我们来看看一些更互动的东西: *button component*.

![The figma specification for our Button component](../../images/04_modern_component_architecture_13_01_the_figma_specification_for_our_button_component.png)

## 组成

在我们开始研究之前 `Button` 组件,我们该再谈一个技巧 styled-components 文件夹 : **composition**.

如果我们需要一个元件的多个变体,我们可以选择一个元件作为另一个元件的基础. 例如:

如果你检查这个元素 在devtools,你会注意到它应用 *both* 样式 :

```html
<button class="iaGSPX coOzpk">Button</button>

<style>
  /* Base */
  .iaGSPX {
    font-size: 1.5rem;
  }

  /* PrimaryButton: */
  .coOzpk {
    background: #00f;
    color: #fff;
  }
</style>
```

(在devtools中,你还应看到一些额外的课程,从 `sc-`- 我们可以忽略那些。 它们是作为标签添加的, 设计由 [babel plugin](https://courses.joshwcomeau.com/css-for-js/03-components/04-setup) 用于改进调试。 )

此类构成常见于 CSS 这个世界,但是 styled-components 为我们处理许多更混乱的细节,比如命令我们的班级名称,以便正确解决冲突。

## 特派团简介

> 视频跳过 。

## 锻炼

这是你需要的资源 锻炼:

- 启动文件在 CodeSandbox
- Figma 上的设计文件
- 我给菲格玛的奖金课

此组件使用“ Roboto” 字体 。 此字体已经包含( 您可以找到 Google 字体片段) [in public/index.html](https://codesandbox.io/s/jwc-button-exercise-eqm7e?file=/public/index.html:276-339)),这样你就可以像这样使用:

```css
font-family: 'Roboto', sans-serif;
```

> 关于纲要和Firefox的说明
>
> Figma设计包括自定义的“焦点”样式,包括色彩匹配的大纲。 不幸的是,Firefox不支持调整焦点轮廓的颜色.
>
> 我认为,习惯焦点式是一种“好到有的”风格,因此,如果不为每个人提供,就没什么大不了的。 Firefox默认焦点样式的倒置体验已经完全足够.
>
> (如果你想问) *why* 这不行,因为... `outline-color` 属性是 [supported in Firefox](https://caniuse.com/mdn-css_properties_outline-color),这是因为像按钮这样的交互式元素有特殊的非默认大纲;我们将在 [Module 9](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/11.03-focus-outlines).)

## 解决方案

> 视频跳过 。

你可以访问我的最终密码 [CodeSandbox](https://codesandbox.io/s/jwc-button-exercise-solution-4dbpw?file=/src/Button.js).

**Correction:** 我在这段影片中犯了一些小错误, 纵向编织不正确, 我已经更新了我的解决方案,以包括这些修正。
