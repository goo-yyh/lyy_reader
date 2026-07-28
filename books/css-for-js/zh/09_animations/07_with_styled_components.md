# 在 styled-components 中制作动画

CSS-in-JS 不会改变动画语义。浏览器最终接收的仍然是关键帧、声明和媒体查询。库负责生成名称，并把样式连接到组件状态。

## 只定义一次关键帧

应在渲染函数之外创建关键帧，让它们的身份保持稳定：

```jsx
import { useState } from 'react';
import styled, { css, keyframes } from 'styled-components';

const enter = keyframes`
  from {
    opacity: 0;
    transform: translateY(0.5rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const Notice = styled.div`
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  background: #e8f2ff;
  opacity: 1;
  transform: translateY(0);

  ${({ $entering }) =>
    $entering &&
    css`
      animation: ${enter} 220ms ease-out;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export function NoticeDemo() {
  const [visible, setVisible] = useState(false);

  return (
    <section>
      <button type="button" onClick={() => setVisible(true)}>
        Show notice
      </button>
      {visible && (
        <Notice $entering role="status">
          Settings saved
        </Notice>
      )}
    </section>
  );
}
```

`$entering` 临时 prop 用来控制样式，不会作为未知属性转发给 DOM。基础声明定义最终可见状态，因此禁用动画不会隐藏消息。

## 安全地传入运行时值

经常变化的数字值通常更适合使用自定义属性，而不是不断生成新的样式规则：

```jsx
<Notice
  style={{
    '--enter-distance': `${distance}px`,
    '--enter-duration': `${duration}ms`,
  }}
/>
```

```css
.notice {
  transform: translateY(var(--enter-distance, 0.5rem));
  animation-duration: var(--enter-duration, 220ms);
}
```

构造这些字符串前，应验证并限制 `distance` 与 `duration`。不要把任意用户文本放进带标签的 CSS 模板。

## 组件边界与组合

如果两个组件状态都写入 `transform`，后面的规则会覆盖前面的规则。当多个效果需要组合时，应使用嵌套元素或独立 transform 属性。例如，让布局包装层负责位移，让图标子元素负责旋转。

库生成的动画名称属于实现细节。应通过 prop、data 属性或共享状态协调行为，而不是选择生成后的类名。

服务端渲染还需要采用库文档规定的样式收集配置。如果首屏缺少服务端样式，页面可能先以无样式状态绘制，然后在 hydration 时突然播放进入动效。

## 练习

创建一个 styled 按钮：当 `$confirmed` 为 true 时播放一次简短的确认脉冲。关闭动效时，它的基础状态仍必须正确。

## 解答

```jsx
import styled, { css, keyframes } from 'styled-components';

const confirmPulse = keyframes`
  0%,
  100% {
    transform: scale(1);
  }
  45% {
    transform: scale(1.06);
  }
`;

const ConfirmButton = styled.button`
  padding: 0.65rem 1rem;
  border: 0;
  border-radius: 0.5rem;
  color: white;
  background: ${({ $confirmed }) =>
    $confirmed ? '#16734b' : '#2867a3'};
  transform: scale(1);

  ${({ $confirmed }) =>
    $confirmed &&
    css`
      animation: ${confirmPulse} 260ms ease-out;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export function SaveButton({ confirmed, onSave }) {
  return (
    <ConfirmButton
      type="button"
      $confirmed={confirmed}
      onClick={onSave}
    >
      {confirmed ? 'Saved' : 'Save'}
    </ConfirmButton>
  );
}
```

颜色和文字可以在没有动效时表达确认状态。只有在用户偏好允许时，脉冲才作为额外强化。
