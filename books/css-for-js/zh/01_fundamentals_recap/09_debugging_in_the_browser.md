# 在浏览器中调试

浏览器开发者工具可以显示哪些规则成功匹配、哪些声明在层叠中落败，以及浏览器最终计算出了什么值。调试 CSS 时，它能最快地用证据替代猜测。

可以右键点击页面并选择 “Inspect element” 打开 DevTools，也可以使用键盘快捷键：

- 在 Mac 上，是 `Command` + `Option` + `I`
- 在 Windows/Linux 上，是 `Control` + `Shift` + `I`

> **未生效声明提示**
>
> 现代 Firefox 和 Chromium DevTools 都能标记在当前布局中不起作用的合法声明，例如非 Flex、非 Grid 容器上的 `align-items`。可以悬停信息图标查看缺少的条件，再到 Computed 面板确认最终值。
