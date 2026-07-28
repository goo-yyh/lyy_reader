# Portals

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/10-portals

## （可选课程）

> 视频已跳过。

视频中提到了 portals，这是 React 的一个高级特性。大多数组件驱动框架里也存在替代方案：

- React Portals
- Angular Portals
- Vue Teleport
  
  （同一个想法，只是名字不同）
- Svelte Portal
  
  （第三方）

另外，**你很可能不需要直接折腾 portals。** Portals 是一个低层工具，主要面向库作者。

它们通常用于一些棘手的 UI 元素，比如 modals、tooltips 和 dropdowns。这些元素出了名地难以正确构建，尤其是在考虑触摸设备和可访问性时！

因此，我建议使用像 [Radix Primitives](https://www.radix-ui.com/docs/primitives) 这样样式无关、可访问性优先的组件库。

Radix Primitives 可以被看作“Web 缺失的标准库”。它包含 modals/dialogs、comboboxes 等组件。关键是，**它对样式没有主观设定。** 你几乎可以把它们想成类似 `<input>` 或 `<button>` 的 primitives。和这些元素一样，你需要自己带上样式。

我在 Treasure Trove 中分享了自己最喜欢的组件库：

- Recommended Component Libraries

最后，你可以[玩一玩这个视频里的代码](https://codesandbox.io/s/stacking-contexts-global-contexts-zcjbt?file=/src/Header.js)，感受它如何工作！关键文件是 `CustomLoginModal` 和 `ReachLoginModal`，你可以在 `Header.js` 中切换它们。

> `<dialog>` 元素？
>
> 有几位学生问过：原生 `<dialog>` 元素怎么样？能不能用在这种场景中，在不需要 portals 或任何 JS 库的情况下解决问题？
>
> `<dialog>` 元素已经存在几年了，但最近才真正流行起来。它们已经解决了一批可访问性问题，我相信它通常被视为创建 modals 和 dialogs 的可靠方式。所以，是的！它可以提供一种更直接的方式来解决这个问题。
>
> 尽管如此，我仍然认为值得至少从高层次了解 portals，因为对于 popovers 这类其他形式的全局 UI，我们仍然需要依赖库。
>
> 而且我自己折腾 `<dialog>` 时，记得在让它和 React 好好配合方面遇到过一些问题。遗憾的是，我已经不记得大多数问题了；唯一记得的是，如果我的 `<dialog>` 里包含一个 tooltip，这个 tooltip 最后会卡在 `<dialog>` 后面。
>
> 不过，你确实应该自己试试 `<dialog>`！可以在 [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog) 上了解更多。

