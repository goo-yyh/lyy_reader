# 练习

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/05-exercises

## 丢弃侧边栏

下方可找到两栏布局:一个带有导航链接的侧边栏,以及一个主要内容区.

更新代码,使导航柱消失在宽小于700px的窗口上:

使用移动第一或桌面第一方法解决这个问题。

**Solution:**

> 视频跳过 。

解决方案的代码 :

```css
.wrapper {
  padding: 32px;
}

.sidebar {
  display: none;
}

main {
  border-radius: 16px;
}

@media (min-width: 700px) {
  .wrapper {
    padding: 32px 0;
  }

  .sidebar {
    display: revert;
  }

  main {
    border-radius: 16px 0 0 16px;
  }
}
```

## 移动模式

在这个练习中,我们得到了一个预建模式的应用程序,并被要求使其具有移动响应性.

以下是目前缩水时的样子:

您的任务就是添加移动样式, 这样模式可以占据全屏幕, 像这样:

![A well-designed mobile modal](../../images/06_responsive_css_05_01_a_well_designed_mobile_modal.png)

这项工作将在 CodeSandbox:

- 访问启动码

**Solution:**

> 视频跳过 。

- 查看最终解决方案代码

## 奖励:建造无障碍模式

> 视频跳过 。

**Note:** 在这个视频中,我使用Reach UI,但是这个库已经不再被积极维护. 相反,我建议使用 `<Dialog>` 来自 [Radix Primitives](https://www.radix-ui.com/docs/primitives/components/alert-dialog).

还有,如果你不使用 React,还可以使用其他工具来构建无障碍模式:

- a11y-对话框
  
  一个香草 JS 解决方案
- vue-accessibility-模式
  
  (我没有亲自使用过这个,但我戳了一下演示,看起来很扎实)
