# 无障碍动效

动效可以帮助理解，但大幅移动、缩放、旋转、视差和重复动画也可能引起不适，或增加集中注意力的难度。无障碍要求提供一种保留任务和信息的替代体验。

## 减弱动态效果偏好

`prefers-reduced-motion` 媒体特性包含两个值：

- `reduce` 表示用户已经表达希望减少非必要运动。
- `no-preference` 表示当前没有得知这种偏好。

它不会诊断任何状况，也不表示“删除全部视觉反馈”。应把它视为减少运动量和运动强度的请求。

## 动效安全的默认状态

一种稳健模式是让基础体验保持静止，只在没有减弱动态效果偏好时加入位移：

```css
@keyframes message-enter {
  from {
    opacity: 0;
    transform: translateY(0.5rem);
  }
}

.message {
  opacity: 1;
}

@media (prefers-reduced-motion: no-preference) {
  .message {
    animation: message-enter 220ms ease-out;
  }
}
```

当服务端渲染标记在首次绘制时无法知道客户端偏好，这种方式尤其有用。

另一种有效方式是默认定义完整效果，再在 `reduce` 查询中覆盖。无论选择哪个方向，规则都应限定范围。用全局规则把每段时长强制压缩到极小值，可能破坏动画驱动逻辑、产生极高迭代次数，也会删除有用的焦点或状态反馈。

## 应当减弱什么

优先进行以下调整：

- 用立即状态变化或小幅淡入淡出替换大幅位移和缩放；
- 删除视差和滚动关联位移；
- 停止反复脉冲、旋转、抖动和自动播放的装饰序列；
- 避免全屏空间移动；
- 保留焦点指示器、进度文字、验证和其他必要反馈。

对于不确定进度加载器，静止图标加 `role="status"` 文字可以在没有持续旋转的情况下表达等待。不能因为跳过动画而让用户等待更久。

## 在 JavaScript 中读取偏好

使用 `matchMedia`。如果体验需要响应页面打开期间发生的偏好变化，还要订阅变化：

```js
const motionQuery = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

function applyMotionPreference(event) {
  document.documentElement.dataset.reduceMotion =
    String(event.matches);
}

applyMotionPreference(motionQuery);
motionQuery.addEventListener('change', applyMotionPreference);

function cleanup() {
  motionQuery.removeEventListener('change', applyMotionPreference);
}
```

组件生命周期中必须清理监听器。

## 服务端安全的 React Hook

服务端渲染无法读取操作系统媒体查询。把服务端快照默认设为减弱动态效果，可以避免在 hydration 前引入位移：

```jsx
import { useSyncExternalStore } from 'react';

const query = '(prefers-reduced-motion: reduce)';

function getMediaQuery() {
  return typeof window === 'undefined'
    ? null
    : window.matchMedia(query);
}

function subscribe(callback) {
  const media = getMediaQuery();

  if (!media) {
    return () => {};
  }

  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
}

function getSnapshot() {
  return getMediaQuery()?.matches ?? true;
}

function getServerSnapshot() {
  return true;
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
}
```

Hydration 后的首个客户端快照可能和服务端快照不同。静态状态必须保证这次修正不会隐藏内容，也不会重播具有干扰性的进入动画。

## 产品设置与控制

应用可以提供包含 `system`、`reduce` 和 `full` 三种选择的动效设置。系统偏好应作为默认值，本地覆盖必须明确而且容易撤销。

独立持续移动、闪烁或自动更新的非必要内容，应提供暂停或停止方式。暂停必须停止真实效果，而不只是隐藏一个控件。

## 练习

一个轮播组件每次选择时都会横向移动整个视口宽度。请设计它的减弱动态效果行为，同时保留选择反馈和焦点。

## 解答

```css
.carousel__panel {
  opacity: 0;
  visibility: hidden;
}

.carousel__panel[aria-hidden='false'] {
  opacity: 1;
  visibility: visible;
}

@media (prefers-reduced-motion: no-preference) {
  .carousel__panel {
    transform: translateX(1rem);
    transition:
      opacity 180ms linear,
      transform 240ms ease-out;
  }

  .carousel__panel[aria-hidden='false'] {
    transform: translateX(0);
  }
}
```

选择状态和焦点管理仍然由应用逻辑负责。基础 CSS 不发生位移，只改变可见性和透明度；只有 no-preference 分支增加小幅方向提示。
