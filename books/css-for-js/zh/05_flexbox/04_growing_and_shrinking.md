# 成长和摇摆

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/04-grow-shrink-basis

> 视频跳过 。

这是录像上的演示单元:

哈罗,世界!

每个项目

现在包含

几个字

主轴

横轴

弹性方向:行

弹性方向:列

弹性方向:行

显示轴标签

参数内容: 弹性启动

参数内容: 弹性结束

参数内容: 中

参数内容: 间距

参数内容: 绕行

参数内容:空间均匀

参数内容: 弹性启动

对齐项目:长度

对齐项目:灵活启动

对齐项目:弹性终端

对齐项目: 中

对齐项目:基准

对齐项目:长度

为了直截了当,这些演示单元对Flex的每个可能属性都没有控制,但是你可以在视频中效仿我的例子,并使用浏览器devtools来调整额外的属性!

## 外卖

- 处理时有两个重要尺寸 Flexbox编号:
  
  最小内容大小
  
  ,则
  
  假设大小
  
  .
- 最小内容大小是项目在内容不溢出的情况下可以得到的最小内容.
- 设置
  
  宽度
  
  在弹性行(或
  
  高度
  
  设置
  
  假设
  
  大小。 这不是一个保证,这是一个建议。
- 弹性基数
  
  具有与
  
  宽度
  
  在弹性行中(
  
  高度
  
  (一栏) 你可以互换使用,但是
  
  弹性基数
  
  如果有冲突会赢的
- 弹性成形
  
  允许儿童在容器中消耗任何多余的空间。 如果没有多余的空间,它就没有效果.
- 弹性收缩
  
  如果容器太小,则将选择要占用空间的项目。 没有效果,如果有
  
  这是
  
  任何多余的空间。
- 弹性收缩
  
  无法将项目缩小到最小内容大小以下。

这是 *a lot* 外卖,所以不要难过 如果很难记住他们全部! 随你怎么说吧,

**Correction:** 还有一个区别 `width` 和 `flex-basis`: `flex-basis` 元素的大小不能低于最小内容大小,但 `width` 能够。 举个例子:

```html
<style>
  .row {
    display: flex;
  }
  p {
    /* Try changing this to 'width': */
    width: 20px;
    border:2px solid hotpink;
  }
</style>

<div class="row">
  <p>The word “enormousness” is itself an enormous word.</p>
</div>
```

两者 `width` 和 `flex-basis` 将更改 *hypothetical* 元素的大小,但是 `width` 可将该值设置在最小内容大小以下。 `flex-basis` 没办法

## 比率

当我们使用 `flex-grow` 和 `flex-shrink`,我们使用无单位值,如 `1` 或 `10`这些数字意味着什么?

他们代表 *a ratio of the available space*.

假设我们有以下标记:

```html
<style>
  .row {
    display: flex;
  }

  nav, aside {
    flex-grow: 1;
  }

  main {
    flex-grow: 3;
  }
</style>

<div class="row">
  <nav></nav>
  <main></main>
  <aside></aside>
</div>
```

我们要 `main` 要消耗的元素 *3 times* 空间和 `nav` 或 `aside`它得到3个"单位"的空间,而 `nav` 和 `aside` 只得到一个单位。

为了了解实际百分比,将所有数字加在一起。 例如,共有5个单位(1+3+1)。 这意味着 `nav` 和 `aside` 占总空间的20%(1/5),而 `main` 获得60%(3/5)。

同样, `flex-shrink` 还基于各项要素之间的比率。 一个元素 `flex-shrink: 3` 将比元素快速缩小 3x `flex-shrink: 1` (虽然 `flex-shrink` 还考虑到元素的大小)。

## 练习

### 边栏

构建共同的网络布局:带有导航侧边栏的主要内容区.

我们想 *prioritize the main content area* 尽可能的保持大,一旦风景缩小。

```html
<style>
  section {
    display: flex;
  }
  
  nav {
    width: 220px;
  }

  nav, main {
    padding: 16px;
    border: 2px solid;
  }

  main {
    flex-grow: 1;
  }
</style>

<section>
  <nav>
    <h2>Navigation</h2>
    <ul>
      <li>Home</li>
      <li>Shop</li>
      <li>Contact</li>
    </ul>
  </nav>
  <main>
    <h1>Welcome to ThingStore</h1>
    <p>
      Please enjoy your time shopping!
    </p>
  </main>
</section>
```

**Solution:**

> 视频跳过 。

### 警报

假设我们在建造一个 `Alert` 我们构成部分库的组件:

![](../../images/05_flexbox_04_01_flex_grow_shrink_ex2_wide.png)

当元素拥有一些呼吸空间时,一切看起来都很好, 但是当没有足够空间的航向时,一切都会转弯:

![](../../images/05_flexbox_04_02_flex_grow_shrink_ex2_before.png)

具体而言,有两个问题需要解决:

1. 圣像被压碎,变成椭圆形
2. 图标是中向的,而不是靠近顶部。

更新代码, 使其在较小的尺寸上显示 :

![](../../images/05_flexbox_04_03_flex_grow_shrink_ex2_narrow.png)

```html
import styled from 'styled-components';
import { Check } from 'react-feather';

function Alert({ children }) {
  return (
    <Wrapper>
      <IconWrapper>
        <Check />
      </IconWrapper>
      <Heading>{children}</Heading>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  box-shadow: 0px 2px 20px hsl(0deg 0% 0% / 0.35);
  border-radius: 4px;
  padding: 8px;
`;

const IconWrapper = styled.div`
  width: 40px;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: forestgreen;
  color: white;
  border-radius: 50%;
  margin-right: 8px;
  flex-shrink: 0;
  align-self: flex-start;
`;

const Heading = styled.div`
  flex-grow: 1;
`;

const App = () => (
  <Alert>
    Thanks for participating in our survey!
  </Alert>
);

export default App;
```

**Solution:**

> 视频跳过 。

> 另一种解决办法
>
> 而不是设置 `flex-shrink: 0`,我们也可以解决这个问题 通过改变 `width` 改为: `min-width`:
>
> ```js
> const IconWrapper = styled.div`
>   min-width: 40px;
>   height: 40px;
>   display: flex;
>   justify-content: center;
>   align-items: center;
>   background: forestgreen;
>   color: white;
>   border-radius: 50%;
>   margin-right: 8px;
> `;
> ```
>
> 这解决了问题,对许多开发者来说,它感觉更直观/简单,但我其实会说.*it's a *减* direct way of solving the problem.**
>
> 我们的偶像被压扁了 多亏了 Flexbox 收缩算法,我们要防止这种行为。 设置 `flex-shrink: 0` 基本上说,"嘿,我不想这家伙收缩!"
>
> **I think there's a risk here of confusing “simple” for “familiar”.** 当我第一次认识 `flex-shrink`我已经有 *years* 经验 `min-width`所以在我看来 `flex-shrink: 0` 是个过度设计的解决办法 但随着我对 Flexbox 算法,其实感觉 *more* 我直截了当地说,在这种情况下可以使用弹性收缩。
>
> 我会说,一旦你到达 两个方法都感觉直觉的地步, 你应该用你喜欢的。 毕竟他们都工作! 不过 *if* 联合国 `flex-shrink` 我鼓励你继续练习 锻炼肌肉!
