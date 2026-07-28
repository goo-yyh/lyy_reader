# 媒体查询练习

## 练习一：可消失的侧边栏

从一个包含导航和主内容的两栏页面开始。当宽度小于 `43.75em` 时移除侧边栏，让文章占满可用空间；达到该宽度后恢复侧边栏，并调整外围间距。

如果侧边栏是页面唯一的主导航，就不能让这些目的地在窄屏上彻底消失。请为窄屏布局提供功能等效的菜单按钮。

### 解法

```css
.wrapper {
  padding: 2rem;
}

.sidebar {
  display: none;
}

main {
  min-width: 0;
  border-radius: 1rem;
}

@media (width >= 43.75em) {
  .wrapper {
    display: grid;
    grid-template-columns: 14rem minmax(0, 1fr);
    padding-inline-end: 0;
  }

  .sidebar {
    display: block;
  }

  main {
    border-radius: 1rem 0 0 1rem;
  }
}
```

基础布局在查询尚未匹配时已经可用。`minmax(0, 1fr)` 与 `min-width: 0` 允许长内容收缩，而不是把整个页面撑出横向滚动条。

## 练习二：响应式模态框

构建一个模态框：宽屏上居中且有最大尺寸，低于 `40em` 时变成全屏面板。

![占满移动设备可用屏幕的模态框](../../images/06_responsive_css_05_01_a_well_designed_mobile_modal.png)

应优先使用原生 `<dialog>` 或维护良好的对话框组件，而不是用普通 `<div>` 从头模拟。模态框不仅需要固定定位，还必须具备可访问名称、键盘焦点管理、Escape 关闭、焦点归还，以及让背景不可交互的能力。

### 解法

```html
<button id="open-settings">Open settings</button>

<dialog class="settings-dialog" aria-labelledby="settings-title">
  <form method="dialog" class="settings-dialog__panel">
    <header>
      <h2 id="settings-title">Settings</h2>
      <button value="cancel" aria-label="Close settings">×</button>
    </header>

    <label>
      Display name
      <input name="display-name" autocomplete="name">
    </label>

    <footer>
      <button value="cancel">Cancel</button>
      <button value="save">Save</button>
    </footer>
  </form>
</dialog>

<script>
  const dialog = document.querySelector('.settings-dialog');
  const openButton = document.querySelector('#open-settings');

  openButton.addEventListener('click', () => dialog.showModal());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close('cancel');
  });
</script>
```

```css
.settings-dialog {
  width: min(32rem, calc(100% - 2rem));
  max-height: min(42rem, calc(100% - 2rem));
  padding: 0;
  border: 0;
  border-radius: 1rem;
  overflow: auto;
}

.settings-dialog::backdrop {
  background: rgb(0 0 0 / 0.55);
}

.settings-dialog__panel {
  display: grid;
  gap: 1.5rem;
  padding: 1.5rem;
}

.settings-dialog header,
.settings-dialog footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

@media (width < 40em) {
  .settings-dialog {
    width: 100%;
    max-width: none;
    height: 100%;
    max-height: none;
    margin: 0;
    border-radius: 0;
  }

  .settings-dialog__panel {
    min-height: 100%;
    grid-template-rows: auto 1fr auto;
  }
}
```

测试时应覆盖打开、关闭、重复打开、Escape、Tab 与 Shift+Tab、屏幕阅读器命名、文字缩放和屏幕键盘。维护良好的组件库可以补充策略与动画，但仍不能替代对最终组合结果的测试。
