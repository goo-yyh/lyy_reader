# 与工作组合作

Source: https://courses.joshwcomeau.com/joy-of-react/07-framer-motion/04.01-layout-groups

视频摘要

> 别跳过这个!
>
> 老实说,这是另一个难以概括的视频,因为它涉及我们尝试很多东西,并努力寻求解决方案。 我知道我听起来像一个破纪录 在这一点上, 但这是那些视频之一 你将真的想看!

在此视频中,我们探索如何执行以下共享布局动画:

在下面,你会找到一个沙盒 包含一个完全执行但还没有激活的组件。 我鼓励你花点时间看看能不能弄明白!

我们首先尝试的是使用标准布局动画:

```jsx
<div className="inbox">
  {range(numOfUnprocessedWidgets).map(
    (itemNum) => {
      return (
        <motion.div
          layout={true}
          key={itemNum}
          className="widget"
        />
      );
    }
  )}
</div>

<div className="outbox">
  {range(numOfProcessedWidgets).map((itemNum) => {
    return (
      <motion.div
        layout={true}
        key={itemNum}
        className="widget"
      />
    );
  })}
</div>
```

这又加了 *some* 动作,但不是我们要找的那种:

问题在于我们需要告诉Motion,从顶盒中消失的元素与在底盒中出现的元素在本质上是相同的元素. 我们这样做与 `layoutId` 螺旋桨。

我们已经有一个独特的识别器 `itemNum`,我们用它来进行 `key`也许我们可以用它?

```jsx
<div className="inbox">
  {range(numOfUnprocessedWidgets).map(
    (itemNum) => {
      return (
        <motion.div
          layoutId={itemNum}
          key={itemNum}
          className="widget"
        />
      );
    }
  )}
</div>

<div className="outbox">
  {range(numOfProcessedWidgets).map((itemNum) => {
    return (
      <motion.div
        layoutId={itemNum}
        key={itemNum}
        className="widget"
      />
    );
  })}
</div>
```

不幸的是,这不太可行:

问题是,虽然 `key` 在两个阵列的上下文中都是独一无二的标识符,不是 *globally* 独一无二。 如果我们包括 `itemNum` 小时候,我们的动议:

![Widgets 0 through 7 in the first box, and 0 through 3 in the second](../../images/09_framer_motion_07_01_widgets_0_through_7_in_the_first_box_and_0_through_3_in_the_second.png)

相反,我们需要做的是给12箱中的每个箱一个一致的ID,像这样:

![Widgets 0 through 7 in the first box, and 8 through 11 in the second](../../images/09_framer_motion_07_02_widgets_0_through_7_in_the_first_box_and_8_through_11_in_the_second.png)

有几种方法可以做到这一点, 但我认为最干净的方法是利用我们 `range` 工具栏 :

```jsx
<div className="inbox">
  {range(numOfUnprocessedWidgets).map(
    (itemNum) => {
      return (
        <motion.div
          layoutId={itemNum}
          key={itemNum}
          className="widget"
        />
      );
    }
  )}
</div>

<div className="outbox">
  {range(numOfUnprocessedWidgets, total).map((itemNum) => {
    return (
      <motion.div
        layoutId={itemNum}
        key={itemNum}
        className="widget"
      />
    );
  })}
</div>
```

作为快速的提醒, `range` 工具生成一个在起始位置和结束位置之间的数组。 如果我们只包括一个数字,我们从0开始:

```jsx
range(5);     // [0, 1, 2, 3, 4]
range(5, 10); // [5, 6, 7, 8, 9]
```

详情请查看 [“Range Utility” lesson](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/08-range-util) 从早期的课程。

现在,这个执行 *mostly* 工作,但有一些怪异 需要知道/你可能会遇到。

首先,我们注意到,第一个项目不是动画:

这是因为 `layoutId` 因为第一个要素是 `0`。运动忽略了传递给 `layoutId`,以及 `0` 是病态的,所以它没有真正得到设置。

我们要我们的 `layoutId` 价值观是全球独一无二的。 他们从0到11都不应该那么简单! 如果我们有两个 `WidgetProcessor` 它们会互相干扰 这么普通的 `layoutId`我能想象到,我无法想象 *totally different* 以同样的价值结束组件,并产生一些严重乏味的结果。

相反,让我们使用 `useId` 勾结以得出一个独特的ID,并将其与单个元素数合并:

```jsx
const id = React.useId();

range(numOfUnprocessedWidgets).map(
  (itemNum) => {
    const layoutId = `${id}-${itemNum}`;

    return (
      <motion.div
        layoutId={layoutId}
        key={layoutId}
        className="widget"
      />
    );
  }
)
```

那个 `layoutId` 现在将成为一个价值,比如 `:r1:-0` 改为 `0`,它既是真理价值,也是由 React 成为独一无二的!

需要注意的另一个重要问题是:我们想使用 *same value* (单位:千美元) `layoutId` 和 `key`尽管 `key` 没必要 *globally* 独有的 奇怪的事情发生的时候 `key` 和 `layoutId` 不相对.

最后,如果我们想搬家 *multiple* 我们马上会发现一些奇怪的事情:

之所以发生这种情况,是因为4个被运输的物品之间有隐含的依赖关系. 我们需要动议来计算它们作为一个群体,而不是单独计算.

我们可以把一切都包在 `LayoutGroup` 元素 :

```jsx
import {
  LayoutGroup,
  motion,
} from 'motion/react';

function WidgetProcessor({ total }) {
  return (
    <LayoutGroup>
      {/* All the same stuff in here */}
    </LayoutGroup>
  );
}

export default WidgetProcessor;
```

我知道我花了很多时间 在过去的两堂课 谈论怪怪的, 和有优势的。 我希望我没有给你留下这样的印象,即运动是一场不断的斗争! 一旦你得到它, 它的乐趣使用。

归根结底,我们正在经历这些事情 *very quickly*因为我想给你们看看 我们可以做的很酷的事 但是这些东西是先进的, 需要一些时间来建立直觉。

因为这不是一个运动课程, 我更专注于激励你 / 让你感觉什么是可能的。 希望这能激励你继续自己学习!

> 视频跳过 。

在这段视频中,我们善于利用我们 `range` 函数。 作为提醒,你可以在 [“Range Utility” lesson](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/08-range-util) 从早期的课程。

这里的沙盒 持有初始的,未激活的版本:

这里有一个沙盒 带有最终的全激活版本:

```html
import React from 'react';
import { LayoutGroup, motion } from 'motion/react';
import { ChevronDown, ChevronUp } from 'react-feather';
import range from 'lodash.range';

import VisuallyHidden from './VisuallyHidden';

function WidgetProcessor({ total }) {
  const id = React.useId();

  const [
    numOfProcessedWidgets,
    setNumOfProcessedWidgets,
  ] = React.useState(0);

  const numOfUnprocessedWidgets =
    total - numOfProcessedWidgets;

  function handleProcessWidget() {
    if (numOfProcessedWidgets < total) {
      setNumOfProcessedWidgets(
        numOfProcessedWidgets + 4
      );
    }
  }

  function handleRevertWidget() {
    if (numOfProcessedWidgets > 0) {
      setNumOfProcessedWidgets(
        numOfProcessedWidgets - 4
      );
    }
  }

  return (
    <LayoutGroup>
      <div className="wrapper">
        <div className="inbox">
          {range(numOfUnprocessedWidgets).map(
            (itemNum) => {
              const layoutId = `${id}-${itemNum}`;
              return (
                <motion.div
                  layoutId={layoutId}
                  key={layoutId}
                  className="widget"
                />
              );
            }
          )}
        </div>

        <div className="actions">
          <button onClick={handleProcessWidget}>
            <VisuallyHidden>
              Process widget
            </VisuallyHidden>
            <ChevronDown />
          </button>
          <button onClick={handleRevertWidget}>
            <ChevronUp />
            <VisuallyHidden>
              Revert widget
            </VisuallyHidden>
          </button>
        </div>

        <div className="outbox">
          {range(numOfUnprocessedWidgets, total).map(
            (itemNum) => {
              const layoutId = `${id}-${itemNum}`;

              return (
                <motion.div
                  layoutId={layoutId}
                  key={layoutId}
                  className="widget"
                />
              );
            }
          )}
        </div>
      </div>
    </LayoutGroup>
  );
}

export default WidgetProcessor;
```

> 风趣打断
>
> 你可能注意到的一件事是,事情看起来有点奇怪,如果我们扔了按钮:
>
> 这是因为部件处于过渡中期时布局会发生变化。 我们在他们下面拉地毯!
>
> 不幸的是,我真的不知道 如何使动画平滑 在这样的情况。 我的建议是使用一个更快的弹簧转换,或者在每次点击后暂时禁用按钮一小段秒,以防止用户这么快点击.
