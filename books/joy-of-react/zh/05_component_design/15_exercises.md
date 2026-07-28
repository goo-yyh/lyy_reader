# 练习

## 图标按钮

使用仍在维护的 [`lucide-react`](https://lucide.dev/guide/react) 包构建一个 `IconButton` 组件。

Lucide 图标就是普通的 React 组件：

```jsx
import { Award } from 'lucide-react';

<Award size={32} />
```

### 验收标准

- 调用方可以把任意图标作为 React 元素传入。
- `IconButton` 在图标插槽中渲染该元素，并把 `children` 渲染为可见标签。
- 可见文字已经说明了按钮用途，因此图标属于装饰内容，应对辅助技术隐藏。
- 按钮使用 `type="button"`，避免意外提交外层表单。

### 解答

```jsx
// App.js
import React from 'react';
import { Frown } from 'lucide-react';

import IconButton from './IconButton';

function App() {
  return (
    <IconButton
      icon={<Frown aria-hidden="true" focusable="false" />}
    >
      Rate Our Product
    </IconButton>
  );
}

export default App;
```

```jsx
// IconButton.js
import React from 'react';

import styles from './IconButton.module.css';

function IconButton({ icon, children }) {
  return (
    <button type="button" className={styles.wrapper}>
      <span className={styles.iconWrapper}>
        {icon}
      </span>
      <span className={styles.childrenWrapper}>
        {children}
      </span>
    </button>
  );
}

export default IconButton;
```

Lucide 延续了 Feather 的视觉风格，仍在积极维护，并把每个图标导出为可 tree-shaking 的组件。[Phosphor Icons](https://phosphoricons.com/) 是另一个仍在维护的选择，提供多种线条粗细和填充样式。无论使用哪个库，都要判断图标是装饰内容还是有实际含义：

- 可见文字已经表达按钮用途时，用 `aria-hidden` 隐藏图标。
- 只有图标、没有可见文字时，**按钮本身**仍要有无障碍名称，例如 `aria-label="Close"`。

## 扩展目标：让 `IconButton` 控制图标

传入已经创建好的元素，会把全部控制权交给调用方：

```jsx
<IconButton
  icon={
    <Frown size={128} />
  }
>
  Rate Our Product
</IconButton>
```

![图标尺寸过大的 IconButton](../../images/05_component_design_15_01_our_iconbutton_but_with_a_huge_icon.png)

这种灵活性可能与设计系统冲突。假设所有图标按钮都应使用 20 像素图标，并把 `strokeWidth` 设为 `1.5`：

```jsx
<IconButton
  icon={
    <Frown strokeWidth={1.5} />
  }
>
  Rate Our Product
</IconButton>
```

调整前：

![图标线条较粗的按钮](../../images/05_component_design_15_02_icon_button_with_thick_icon_lines.png)

调整后：

![图标线条较细的按钮](../../images/05_component_design_15_03_icon_button_with_normal_icon_lines.png)

要求每个调用方都记住这些 prop 非常脆弱。

### 验收标准

- `IconButton` 仍从调用方接收图标，不应自行导入所有可能使用的图标。
- `IconButton` 负责决定应用到图标上的 prop。
- 按钮已经有可见标签，因此图标继续作为装饰内容隐藏。

### 推荐解答：传入组件类型

传入图标**组件**，而不是已经创建好的元素：

```jsx
// App.js
import React from 'react';
import {
  Award,
  Frown,
  CircleX,
} from 'lucide-react';

import IconButton from './IconButton';

function App() {
  return (
    <>
      <IconButton icon={Award}>
        Collect Award
      </IconButton>
      <IconButton icon={Frown}>
        Rate Our Product
      </IconButton>
      <IconButton icon={CircleX}>
        Dismiss
      </IconButton>
    </>
  );
}

export default App;
```

解构时把 `icon` prop 重命名为 `Icon`，再像普通组件一样渲染：

```jsx
// IconButton.js
import React from 'react';

import styles from './IconButton.module.css';

function IconButton({ icon: Icon, children }) {
  return (
    <button type="button" className={styles.wrapper}>
      <span className={styles.iconWrapper}>
        <Icon
          aria-hidden="true"
          focusable="false"
          size={20}
          strokeWidth={1.5}
        />
      </span>
      <span className={styles.childrenWrapper}>
        {children}
      </span>
    </button>
  );
}

export default IconButton;
```

这样既把图标选择权留在调用处，又能集中管理图标的视觉和无障碍 prop。

### 为什么不克隆元素？

`React.cloneElement` 可以覆盖传入元素的 prop：

```jsx
const clonedIcon = React.cloneElement(icon, {
  'aria-hidden': true,
  focusable: false,
  size: 20,
  strokeWidth: 1.5,
});
```

这个 API 仍然可用，但 React 文档指出，`cloneElement` 并不常用，而且容易让 prop 来源变得模糊，进而产生脆弱代码。在这个场景中，直接传组件类型更明确。详见官方 [`cloneElement` 指南](https://react.dev/reference/react/cloneElement)。

## 为什么不通过字符串选择图标？

另一种 API 设计是：

```jsx
<IconButton icon="award">
  Collect Reward
</IconButton>
```

可以通过映射表实现：

```jsx
import {
  Award,
  Camera,
  Frown,
} from 'lucide-react';

const ICON_MAP = {
  award: Award,
  camera: Camera,
  frown: Frown,
};

function IconButton({ icon, children }) {
  const Icon = ICON_MAP[icon];

  return (
    <button type="button">
      <Icon aria-hidden="true" size={20} />
      <span>{children}</span>
    </button>
  );
}
```

如果图标集合有意保持小而固定，这种方式完全合理。但规模增大后，中央映射会让按钮与所有图标耦合，也更难理解所有权、类型安全和打包结果。传入静态导入的组件，可以让每个调用点的依赖保持显式，并让普通 tree shaking 只包含真正导入的图标。
