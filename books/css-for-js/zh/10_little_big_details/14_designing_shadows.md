# 设计阴影系统

阴影最有价值的作用是解释界面关系：它可以分隔重叠表面、暗示层级，或把注意力引向临时浮层。一套连贯的系统应当复用少量阴影，而不是为每个组件临时发明一种效果。

## 先确定层级

在选择模糊半径和透明度之前，先判断哪些表面需要显得高于其他表面。静置在页面上的卡片只需要轻微分隔；菜单需要更明确；模态对话框通常需要最强的层级感。

![比较低层级与高层级阴影的界面示意图](../../images/10_little_big_details_14_01_fake_logo.svg)

如果间距、边框或背景色变化已经能表达关系，就不必再加阴影。阴影越多并不等于层级越清楚，反而常常会增加视觉噪声。

## 统一光照方向

所有阴影朝向一致时，界面会更连贯。常见约定是假想光源位于页面上方，因此阴影具有正的纵向偏移，而横向偏移要小得多：

![光源位于多个表面左上方的示意图](../../images/10_little_big_details_14_02_illustration_showing_the_light_source_above_and_to_the_left.svg)

这是一种设计约定，而不是物理模拟。先在各层级中保持方向一致，再凭视觉调整具体数值。表示直接发光的组件，例如亮起的按钮，可以有意采用不同处理。

## 定义层级令牌

把少量经过确认的阴影保存在自定义属性中。层级越高，通常会使用越大的偏移与模糊半径；透明度则要单独调整，避免形成一圈沉重的黑色光晕。

```css
:root {
  --shadow-color: 220deg 25% 12%;

  --shadow-1:
    0 1px 2px hsl(var(--shadow-color) / 0.18),
    0 2px 4px hsl(var(--shadow-color) / 0.08);
  --shadow-2:
    0 3px 6px hsl(var(--shadow-color) / 0.14),
    0 8px 16px hsl(var(--shadow-color) / 0.12);
  --shadow-3:
    0 8px 16px hsl(var(--shadow-color) / 0.12),
    0 24px 48px hsl(var(--shadow-color) / 0.18);
}

.card {
  box-shadow: var(--shadow-1);
}

.menu {
  box-shadow: var(--shadow-2);
}

.dialog {
  box-shadow: var(--shadow-3);
}
```

令牌名称表达的是层级关系，而不是某个特定组件。因此，处于同一高度的菜单和弹出框可以共用一个令牌。

## 用多层阴影构造深度

真实阴影靠近物体的部分更锐利、更深，远离物体后则更柔和。多个逗号分隔的 `box-shadow` 图层，通常比单个超大模糊阴影更接近这种形态：

```css
.floating-panel {
  box-shadow:
    0 1px 2px hsl(220deg 25% 12% / 0.24),
    0 6px 12px hsl(220deg 25% 12% / 0.14),
    0 18px 36px hsl(220deg 25% 12% / 0.1);
}
```

每增加一层都会增加绘制成本。只保留足以表达层级的图层，并在有代表性的低性能设备上测试滚动和动画。应避免持续动画大面积模糊阴影；可行时，改为对预先准备的图层动画 `opacity` 或 `transform`。

## 让阴影适应周围色彩

纯黑阴影在彩色浅背景上往往过于生硬。使用周围色相的低明度、低饱和度版本，通常会融合得更自然。把色相与饱和度也纳入令牌，主题便能整体替换阴影系统。

在深色表面上，单靠阴影可能几乎不可见。可以把克制的阴影与细边框或内侧高光组合起来：

```css
[data-theme="dark"] {
  --shadow-color: 230deg 60% 2%;
  --surface-border: hsl(0deg 0% 100% / 0.12);
}

.surface {
  border: 1px solid var(--surface-border, transparent);
  box-shadow: var(--shadow-2);
}

@media (forced-colors: active) {
  .surface {
    border: 1px solid CanvasText;
    box-shadow: none;
  }
}
```

在自定义阴影颜色被忽略时，强制颜色规则仍能保留表面边界。

## 练习：创建三级阴影系统

分别为静置卡片、打开的菜单和模态对话框创建令牌。各层级使用同一光照方向，随层级提高增加分隔感，并确保在强制颜色模式下仍有可见边界。

### 解答

```html
<main class="demo">
  <article class="surface card">Resting card</article>
  <nav class="surface menu" aria-label="Account">Open menu</nav>
  <section class="surface dialog" role="dialog" aria-labelledby="dialog-title">
    <h2 id="dialog-title">Confirm changes</h2>
    <button type="button">Save</button>
  </section>
</main>

<style>
  :root {
    --shadow-color: 220deg 25% 12%;
    --shadow-card:
      0 1px 2px hsl(var(--shadow-color) / 0.16),
      0 2px 4px hsl(var(--shadow-color) / 0.08);
    --shadow-menu:
      0 3px 6px hsl(var(--shadow-color) / 0.14),
      0 10px 20px hsl(var(--shadow-color) / 0.12);
    --shadow-dialog:
      0 8px 16px hsl(var(--shadow-color) / 0.12),
      0 28px 56px hsl(var(--shadow-color) / 0.2);
  }

  .demo {
    display: grid;
    gap: 2rem;
    max-inline-size: 32rem;
    padding: 2rem;
    background: hsl(220deg 30% 96%);
  }

  .surface {
    padding: 1.25rem;
    border: 1px solid hsl(220deg 20% 30% / 0.12);
    border-radius: 0.75rem;
    background: white;
  }

  .card {
    box-shadow: var(--shadow-card);
  }

  .menu {
    box-shadow: var(--shadow-menu);
  }

  .dialog {
    box-shadow: var(--shadow-dialog);
  }

  @media (forced-colors: active) {
    .surface {
      border-color: CanvasText;
      box-shadow: none;
    }
  }
</style>
```

三个令牌都使用向下的阴影方向。层级升高时，模糊、偏移与分隔感依次增强；显式边框则保证阴影不可用时每个表面仍然清晰可辨。
