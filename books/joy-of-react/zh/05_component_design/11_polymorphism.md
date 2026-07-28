# 多态性

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/05-polymorphism

为了构建可用,可访问的界面,我们必须理解不同的语义. HTML 标记。

例如:如果可以单击某个元素在 JS, **it should be a button!** 除非该动作改变 URL,在这种情况下,它应该是一个锚(`<a>`).

(如果你想多了解一点) *why* 添加点击手到一个 `<div>` 这主意太糟了,我建议退房 React 34号播客 [“Just Use A Button”](https://www.devshows.dev/podcasts/react-podcast/34-just-use-a-button-with-jen-luker)与超级巨星开发商Jen Luker. 整个剧集值得收听,但按键特定部分是26:30左右. )

选择时 HTML 标签,**it's much more important to focus on the *语义* than the *美学*.** You should use a `<button>` even if you don't want it to *看起来像一个按钮。 与 CSS我们可以剥去所有那些内置按钮样式。 拆掉几块容易多了 CSS 规则,而不是它 重现所有可用性的好处 已经包含在 `<button>` 标记。

考虑到这一切,让我们假设我们的设计师希望我们建造以下UI:

![Mockup of a dashboard showing a list of transactions, with some actions in the top right](../../images/05_component_design_11_01_mockup_of_a_dashboard_showing_a_list_of_transactions_with_some_actions_in_the_to.png)

在右上方,有用户可以采取的一些动作:

![Zoom-in of the previous image, showing 3 actions: “Add Transaction”, “View Report”, and “Export All Data”](../../images/05_component_design_11_02_zoom_in_of_the_previous_image_showing_3_actions_add_transaction_view_report_and.png)

这些 *look* 像链接,但他们是? 这取决于点击它们是否改变 URL 。 *“Export All Data”* 听起来不像一个链接;我想象它生成一个.csv,并发电子邮件给用户。

**So, here's what we're going to do.** 我们要建立一个 `LinkButton` 组件。 它总是会看起来像一个链接,但它会灵活地实施:它要么可以使一个 `<a>` 标签,或 `<button>` 标签,取决于是否 `href` 提供。

花几分钟时间做工 然后看下面的视频 看看我如何解决这个问题

**Acceptance Criteria:**

- 那个
  
  链接按钮
  
  组件有一个可选道具,
  
  资源
  
  .
- 如果出现
  
  资源
  
  提供,
  
  链接按钮
  
  应使
  
  <a>
  
  标记。 否则,它应当使
  
  <button>
  
  标记。

让我们探索:

视频摘要

所以我们有几种方法可以解决这个问题。

我们可以根据 `href`:

```jsx
function LinkButton({
  href,
  children,
}) {
  // Branch 1: anchor
  if (href) {
    return (
      <a
        href={href}
        className={styles.button}
      >
        {children}
      </a>
    );
  }

  // Branch 2: button
  return (
    <button className={styles.button}>
      {children}
    </button>
  );
}
```

这行得通,但有点无聊 每次我改变这个部分,我都要记得编辑 *both* 树枝。 例如,增加一个 `...delegated` 对象 :

```jsx
function LinkButton({
  href,
  children,
  ...delegated
}) {
  // Branch 1: anchor
  if (href) {
    return (
      <a
        href={href}
        className={styles.button}
        {...delegated}
      >
        {children}
      </a>
    );
  }

  // Branch 2: button
  return (
    <button
      className={styles.button}
      {...delegated}
    >
      {children}
    </button>
  );
}
```

相反,我更喜欢用一种被称为 *polymorphism*.

你第一次看到这个方法,看起来有点怪怪的,但不要害怕! 我会解释一切的

首先,它看起来是这样的:

```jsx
function LinkButton({
  href,
  children,
  ...delegated
}) {
  const Tag = typeof href === 'string'
    ? 'a'
    : 'button';

  return (
    <Tag
      href={href}
      className={styles.button}
      {...delegated}
    >
      {children}
    </Tag>
  );
}
```

为了了解这里的情况,看看平原是有用的 JS 一个,没有 JSX 更难理解:

```jsx
// This code:
React.createElement(
  Tag,
  {
    href,
    className: styles.button,
    ...delegated
  },
  children
);

// Is the same as this code:
<Tag
  href={href}
  className={styles.button}
  {...delegated}
>
  {children}
</Tag>
```

那个 `Tag` 变量将解析到字符串 `"a"` 或 `"button"`。该类型是动态的,但无论哪种方式,它是一个字符串。

我们一般都保留大写变量名 *components* 喜欢 `App` 或 `Slider`因此,奇怪的是,一个大写变量 正在渲染一个"本体" DOM 节点。

为什么 `Tag` 必须是大写? 做我们的变数不是更自然吗? `"tag"` 还是?

好吧,如果我们尝试, 我们会使 *literal* `<tag>` HTML 要素。

```html
<tag href="/add-transaction" class="button">
  Add Transaction
</tag>
```

正如我们所学到的 [Module 1](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/03.02-basic-syntax#the-big-component-rule)小写 JSX 标签被处理 *verbatim*资本化 JSX 标签被处理 *dynamically*:

```jsx
<Button/> // React.createElement(Button)
<button/> // React.createElement('button')
```

我们需要使用大写字母,以便 JSX 编译器使用 `Tag` 变量,而不是 `"tag"` 字符串 。

我知道这个模式你第一次看到它时有点像头巾,但我认为这是一个相当优雅的解决难题的办法.

> 视频跳过 。

这是录像的最后密码:

> 解决方案代码
>

>
> ```jsx
> import React from 'react';
>
> import styles from './LinkButton.module.css';
>
> function LinkButton({
>   href,
>   children,
>   ...delegated
> }) {
>   const Tag = typeof href === 'string'
>     ? 'a'
>     : 'button';
>
>   return (
>     <Tag
>       href={href}
>       className={styles.button}
>       {...delegated}
>     >
>       {children}
>     </Tag>
>   );
> }
>
> export default LinkButton;
> ```

> 检查类型有必要吗?
>
> 在上述代码中,我进行以下检查:
>
> ```js
> const Tag = typeof href === 'string'
>   ? 'a'
>   : 'button';
> ```
>
> 一名学生问道:“是...... `typeof` 检查是否真的有必要?”” 他们想知道他们是否可以这样做:
>
> ```js
> const Tag = href ? 'a' : 'button';
> ```
>
> 这种方法的微妙缺陷是,这是可能的 `href` 作为空字符串。 `<a href="">` 将创建当前页面的链接,主要作为刷新按钮。 这是罕见但有效的使用案例。 因为 [empty strings are falsy 👀](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/09-truthy-falsy)然而,这一替代办法将产生一种 *button*不是锚
>
> **Now, I'll be honest:** 我写这课时没有考虑这个
>
> 当我们选择“广泛”检查时, `href`我们需要仔细考虑所有不同的边缘情况。 如果他们通过一个病态的弦? 或者一个真实的价值 *isn't* 绳子?
>
> 我懒惰,我不想考虑所有这些可能性. 因此,多年来,我学会了默认使用“精确”检查。 **It's a bit more typing, but a heck of a lot less thinking.**
>
> (尽管如此,在这个课程中,我很可能有相当多的地方使用“广”检查。) 更复杂的事实是,我的直觉表明,根据情况,有不同的做法。 一般来说,我宁愿使用精确的检查,除非我立即明白,广义的检查是好的。
