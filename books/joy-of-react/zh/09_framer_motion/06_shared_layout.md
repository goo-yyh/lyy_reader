# 共享布局动画

共享布局动画会在代表同一个界面对象的两个不同 React 元素之间建立视觉连接。Motion 通过 `layoutId` 匹配它们。

导航高亮是常见示例。每个活动项都会渲染自己的背景元素，但所有背景都使用同一个身份。活动状态移动时，Motion 会在旧盒子与新盒子之间添加动画。

## 支持键盘的导航高亮

```jsx
import { useId, useState } from 'react';
import { LayoutGroup, motion } from 'motion/react';
import styles from './Navigation.module.css';

const LINKS = [
  { slug: 'home', label: 'Home', href: '/' },
  { slug: 'guides', label: 'Guides', href: '/guides' },
  { slug: 'reference', label: 'Reference', href: '/reference' },
];

const SPRING = {
  type: 'spring',
  stiffness: 420,
  damping: 34,
};

export default function Navigation() {
  const groupId = useId();
  const [hovered, setHovered] = useState(null);
  const [focused, setFocused] = useState(null);
  const active = hovered ?? focused;

  return (
    <LayoutGroup id={groupId}>
      <nav
        aria-label="Primary"
        onMouseLeave={() => setHovered(null)}
      >
        <ul className={styles.list}>
          {LINKS.map((link) => (
            <li key={link.slug} className={styles.item}>
              {active === link.slug && (
                <motion.span
                  aria-hidden="true"
                  className={styles.backdrop}
                  layoutId="navigation-backdrop"
                  initial={false}
                  transition={SPRING}
                  style={{ borderRadius: 999 }}
                />
              )}

              <a
                href={link.href}
                className={styles.link}
                onMouseEnter={() => setHovered(link.slug)}
                onFocus={() => setFocused(link.slug)}
                onBlur={() => setFocused(null)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </LayoutGroup>
  );
}
```

```css
.list {
  display: flex;
  gap: 0.25rem;
  padding: 0;
  list-style: none;
}

.item {
  position: relative;
}

.backdrop {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: hsl(220deg 15% 88%);
}

.link {
  position: relative;
  z-index: 1;
  display: block;
  padding: 0.5rem 0.8rem;
  color: inherit;
}
```

DOM 中并没有一块背景在到处移动。React 会从旧列表项移除背景，再在新列表项下创建另一个。匹配的 `layoutId` 告诉 Motion，把这些节点呈现为一个连续对象。

指针与键盘焦点都会激活效果。背景只是装饰，链接仍然是实际控件。

## 为共享 ID 创建命名空间

`layoutId` 参与一个共享身份空间。如果两个独立导航都复用 `"navigation-backdrop"` 这样的通用值，它们可能彼此影响。

`LayoutGroup id={groupId}` 会为后代布局 ID 创建命名空间。React 的 `useId` 为每个导航实例提供稳定分组 ID，因此多个实例可以安全复用局部的 `"navigation-backdrop"` 名称。

另一种有效方式是直接把 `useId()` 加入 `layoutId` 字符串。如果一个组件包含多个共享 ID，`LayoutGroup` 通常更清晰。

## 身份不是列表位置

`layoutId` 必须描述动画对象的逻辑身份，而不是当前数组索引。元素重排或在容器之间移动时，基于索引的 ID 会让 Motion 连接错误节点。

React `key` 与 Motion `layoutId` 解决相互关联但不同的问题：

- `key` 为 React 提供兄弟元素之间的身份。
- `layoutId` 为 Motion 提供跨布局的视觉身份。

二者经常来自同一个稳定数据 ID，但作用域不同。

## 形状校正

不同尺寸的共享元素会通过变换投影，因此圆角与阴影可能显得被拉伸。应把 `borderRadius` 或 `boxShadow` 放在 `style`、`initial` 或其他 Motion 可读取值中，以便缩放校正运行。

示例使用 `style={{ borderRadius: 999 }}`。CSS 继续提供背景与定位，Motion 则得到校正投影形状所需的数值半径。

## 层叠

共享元素可能暂时同时覆盖来源与目标。需要有意设计层叠：

- 为列表项建立定位上下文。
- 把装饰背景放在交互内容下方。
- 给装饰设置 `pointer-events: none`。
- 记住变换会创建层叠上下文。

只依赖 DOM 顺序，往往会让移动中的高亮遮住相邻标签。

## 在退出期间保留来源

如果某个元素需要保留足够久，才能动画回到来源，应使用 `AnimatePresence` 包裹条件树。存在管理决定退出节点保持挂载多久，`layoutId` 则管理共享几何形状。二者是互补工具。

当前行为与高级选项见 [布局动画](https://motion.dev/docs/react-layout-animations) 与 [`LayoutGroup`](https://motion.dev/docs/react-layout-group)。
