# 无样式组件库

对话框、组合框、菜单和日期选择器等复杂控件，所需的远不只是视觉样式。它们还需要键盘交互、焦点管理、无障碍名称、状态属性、指针行为、国际化，以及大量针对不同浏览器的细节处理。

**无样式（unstyled）**或**无头（headless）**组件库会提供这些交互机制，但不会强加一套产品设计系统。应用可以自行决定布局、颜色、排版、间距和动画。

当原生 HTML 已经能够提供所需行为时，应从原生元素开始。对于更复杂的模式，使用仍在维护的基础组件，通常比从头重建完整交互契约更安全、成本也更低。

## 当前仍在维护的选择

### Radix Primitives

[Radix Primitives](https://www.radix-ui.com/primitives) 提供可组合的无样式 React 基础组件，覆盖对话框、手风琴、菜单、弹出框、选择器、工具提示等许多模式。它的组件遵循 WAI-ARIA 模式，并通过 props 和 `data-*` 属性暴露状态，便于应用编写样式。

如果设计系统需要明确的复合组件 API，并希望精细控制标记与行为，Radix 是一个合适的选择。

### Headless UI

[Headless UI](https://headlessui.com/) 由 Tailwind Labs 维护，支持 React 和 Vue。它提供 Dialog、Menu、Listbox、Combobox、Popover、Tabs 和表单控件等无障碍、无样式组件。

它并不依赖 Tailwind 才能工作，不过文档示例通常会使用 Tailwind 类名。当前 React 代码应该遵循 v2 API；使用 `Dialog.Panel` 和 `Dialog.Title` 的旧示例针对的是 Headless UI v1。

### Ariakit

[Ariakit](https://ariakit.com/) 为对话框、组合框、菜单、工具栏、复合控件等模式提供无障碍组件和更底层的 store。它遵循 WAI-ARIA 交互模型，同时允许开发者细致控制状态和组合方式。

### Base UI

[Base UI](https://base-ui.com/react/overview/quick-start) 是一个仍在积极维护的无样式 React 组件库，贡献者在 Radix、Floating UI 和 Material UI 等项目上具有丰富经验。当前包名是 `@base-ui/react`；旧的 `@mui/base` 包和 `mui.com/base-ui` 文档已经过时。

Base UI 提供对话框、抽屉、菜单、字段、弹出框、选择器和工具提示等基础组件。它的弹出类组件使用 Portal，文档也说明了组件库对层叠上下文的设置要求。

### React Aria

Adobe 维护的 [React Aria](https://react-spectrum.adobe.com/react-aria/getting-started.html) 现在同时提供：

- `react-aria-components`：内置无障碍、交互和国际化行为的无样式组件层；
- 更底层的 `react-aria` Hooks：适合需要更精确控制 DOM 结构的团队。

该项目建议先从组件开始，只有确实需要额外灵活性时，再下沉到 Hooks。

## 如何选择组件库

应该根据产品实际需要的控件和运行环境评估组件库：

- 它是否仍在积极维护，并与你使用的 React 版本兼容？
- 它是否实现了相关 WAI-ARIA 模式，并清楚记录键盘行为？
- 在需要时，它能否正确处理 Portal、焦点恢复、滚动锁定、从右到左布局、触摸操作和移动端视口？
- 能否通过它的 API 提供无障碍标签和可见的焦点样式？
- 它的组合模型是否适合你的样式系统和服务端渲染方案？
- 你能否在支持的浏览器和辅助技术中测试它？

任何组件库都无法让应用自动获得无障碍能力。基础组件可以提供角色和行为，但应用仍然需要负责名称、描述、内容顺序、对比度、点击目标、错误消息，以及针对产品本身的测试。

## 混合使用组件库

同时使用多个组件库的基础组件并非不可，尤其是在渐进迁移期间。支持 tree-shaking 的包通常只会包含实际导入的组件，但混用依然有成本：

- 底层运行时代码可能无法共享；
- 焦点、层级、动画和样式约定可能不同；
- 多个 Portal 根节点或 `z-index` 系统可能相互影响；
- 团队需要理解多套 API 和升级路径。

当一套主要组件系统能够满足产品需求时，优先保持统一。但不要仅仅为了统一，就把能力不足的组件强行用于生产环境。把第三方基础组件包装在应用自己的组件之后，这样公开 API、样式和迁移边界仍然掌握在自己手中。
