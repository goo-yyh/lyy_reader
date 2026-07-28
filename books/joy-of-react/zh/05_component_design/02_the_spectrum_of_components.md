# 组件的抽象光谱

组件分布在“通用基础组件—业务专用视图”这条连续光谱上：

![展示组件抽象光谱的水平渐变](../../images/05_component_design_02_01_horizontal_gradient_showinga_spectrum_of_components_described_below.svg)

低层一端是 `Button`、`Banner` 和 `Modal` 等可复用构件。它们理解视觉变体、交互行为与无障碍要求，却不应知道应用的用户模型或销售规则。

高层一端是 `LoginForm`、`AccountPage` 和 `CheckoutSummary` 等组件。它们理解产品数据和工作流，并通过组合低层组件完成界面。

中间层组件负责把通用构件适配到某个功能或业务领域。每个组件都应当能在这条光谱上找到相对清晰的位置。

## 横跨多个抽象层的组件

下面的组件把通用横幅实现与账户规则混在一起：

```jsx
function VerifiedUserBanner({ user, tone, children }) {
  if (
    !user ||
    user.registrationStatus !== 'verified'
  ) {
    return null;
  }

  const backgroundColor =
    tone === 'success'
      ? 'var(--color-success)'
      : 'var(--color-error)';

  return (
    <div
      className={styles.banner}
      style={{ backgroundColor }}
    >
      {children}
    </div>
  );
}
```

它的样式可以用于任何场景，可见性却依赖应用专有的 `registrationStatus` 字段。于是，一个组件同时跨越了两个抽象层：

![Banner 的职责从基础组件一端延伸到业务逻辑](../../images/05_component_design_02_02_same_image_showing_the_banner_component_stretching_from_the_left_edge_of_the_spe.svg)

这不一定立刻造成错误。真正的问题是，后续每条业务条件都容易继续塞进同一个低层组件：通用 API 不断膨胀，无关规则互相影响，修改视觉基础组件也变得危险。

## 拆分职责，再进行组合

把视觉基础组件与账户规则分开：

```jsx
function Banner({ tone = 'info', children }) {
  const backgroundColor =
    tone === 'success'
      ? 'var(--color-success)'
      : tone === 'error'
        ? 'var(--color-error)'
        : 'var(--color-info)';

  return (
    <div
      className={styles.banner}
      style={{ backgroundColor }}
    >
      {children}
    </div>
  );
}

export function VerifiedUserBanner({
  user,
  tone,
  children,
}) {
  if (
    !user ||
    user.registrationStatus !== 'verified'
  ) {
    return null;
  }

  return (
    <Banner tone={tone}>
      {children}
    </Banner>
  );
}

export default Banner;
```

`Banner` 只负责呈现，`VerifiedUserBanner` 负责产品规则并组合 `Banner`：

![处于光谱不同位置的 Banner 基础组件与 VerifiedUserBanner 功能组件](../../images/05_component_design_02_03_same_image_showing_a_banner_component_on_the_left_and_a_loggedinbanner_component.svg)

这样拆分有几项直接收益：

- **复用：**`Banner` 可以显示与账户完全无关的消息。
- **局部推理：**每个组件只掌握一个抽象层的知识。
- **安全修改：**视觉更新会自然流向所有组合变体，业务规则变更则保持局部。
- **聚焦测试：**基础组件测试渲染与语义，适配组件测试可见性规则。

## 为业务需求创建适配组件

出现新的产品需求时，通常应创建新的组合，而不是继续向基础组件增加开关：

```jsx
function SaleBanner({ isActive }) {
  if (!isActive) {
    return null;
  }

  return (
    <Banner tone="success">
      Selected products are 50% off today.
    </Banner>
  );
}
```

上层所有者决定 `isActive` 来自服务器数据、定时器还是功能配置。`SaleBanner` 只负责把这个业务决定翻译成一个视觉基础组件。

不要仅仅为了缩短函数而拆组件。真正适合拆分的信号是：职责跨越了抽象层、某个概念值得拥有清晰名称，或独立复用与测试开始产生价值。
