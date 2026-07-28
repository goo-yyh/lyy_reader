# ProgressBar 进度条

进度指示器用于说明一项耗时任务已经完成多少。它的外观很小，但组件需要同时正确处理数值、裁切、动画和无障碍信息。

![一条带圆角的进度条](../../images/04_modern_component_architecture_18_01_screenshot_of_a_progress_bar.png)

## 优先使用原生语义

HTML 提供了 [`<progress>` 元素](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/progress)。如果它的样式能力足以实现目标设计，应优先使用它：

```jsx
<>
  <label htmlFor="upload-progress">Uploading files</label>
  <progress id="upload-progress" value={42} max={100}>
    42%
  </progress>
</>
```

原生元素自带进度语义，也会把当前值暴露给辅助技术。自定义设计可以使用 `role="progressbar"`，但组件必须自行补齐无障碍名称和值相关属性。

## 完整的自定义组件

下面的版本支持数值确定的进度。它先把值限制在声明的范围内，再换算成比例，并通过 CSS 自定义属性把比例交给样式层：

```jsx
import styled from 'styled-components';

function ProgressBar({
  value,
  min = 0,
  max = 100,
  label,
  style,
  ...delegated
}) {
  if (max <= min) {
    throw new RangeError('ProgressBar requires max to be greater than min.');
  }

  const safeValue = Math.min(Math.max(value, min), max);
  const ratio = (safeValue - min) / (max - min);

  return (
    <Track
      {...delegated}
      role="progressbar"
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={safeValue}
      style={{
        ...style,
        '--progress-ratio': ratio,
      }}
    >
      <Trimmer>
        <Bar />
      </Trimmer>
    </Track>
  );
}

const Track = styled.div`
  box-sizing: border-box;
  padding: 0.125rem;
  border: 1px solid hsl(220deg 15% 65%);
  border-radius: calc(0.5rem + 0.125rem);
  background: hsl(220deg 20% 94%);
`;

const Trimmer = styled.div`
  height: 0.75rem;
  overflow: hidden;
  border-radius: 0.5rem;
`;

const Bar = styled.div`
  width: 100%;
  height: 100%;
  border-radius: inherit;
  background: hsl(245deg 75% 55%);
  transform: scaleX(var(--progress-ratio));
  transform-origin: left;
  transition: transform 200ms ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;
```

即使标签不显示在界面上，也必须提供。如果页面中已有可见文字作为标签，可以让组件接收该文字的 ID，并改用 `aria-labelledby`。按照 [`progressbar` 角色的要求](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/progressbar_role)，不确定进度不应设置 `aria-valuenow`；支持这种状态的组件应明确建模，而不是虚构一个数值。

## 裁切圆角

`Trimmer` 负责内层圆角，并用 `overflow: hidden` 裁切 `Bar`。进度达到 100% 时，填充条会抵达边缘，却不会伸出圆角轨道。这比根据每个填充宽度计算不同圆角更可靠。

外层圆角等于内层圆角加周围的内边距：

```css
border-radius: calc(0.5rem + 0.125rem);
```

这个关系会形成同心圆角。如果内外两层使用相同半径，角落附近的间距看起来会更窄。

## 为什么用 transform 制作变化

`Bar` 始终占据轨道的完整宽度，`scaleX()` 只改变它的视觉缩放比例。这样，进度值只需保存在一个 CSS 自定义属性中，也无须为每次更新重新计算宽度声明。`transform-origin: left` 让填充从左侧开始增长；在从右向左书写的界面中，应把原点改到右侧，使视觉方向与文档一致。

减少动态效果的媒体查询会为选择减少动画的用户取消过渡。数值仍会立即更新，因此任何信息都不依赖动画才能传达。

## 练习

分别用最小值、中间值和最大值渲染组件，然后完成以下检查：

1. 传入越界值，确认视觉结果与 `aria-valuenow` 都已被限制在合法范围。
2. 检查无障碍树，确认进度条具有名称、最小值、最大值和当前值。
3. 开启“减少动态效果”，确认数值更新不再播放过渡动画。
4. 增加明确的不确定进度模式：省略 `aria-valuenow`，并使用不依赖具体数值的视觉效果。
