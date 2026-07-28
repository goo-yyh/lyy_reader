# 开始实践

克隆或下载 [project-toast 仓库](https://github.com/joy-of-react/project-toast)，然后阅读其中当前的 `README.md`。仓库是可执行项目；本章提供推理过程、提示和解答。

## 运行项目

使用仍受支持、且满足仓库 `package.json` 中 engine 要求的 Node.js LTS 版本。在项目目录运行：

```bash
npm install
npm run dev
```

打开开发服务器输出的本地地址。初始页面应与下面的布局一致：

![Screenshot of a web page with the title “Toast Playground”, showing a couple of form controls](../../images/06_project_toast_02_01_screenshot_of_a_web_page_with_the_title_toast_playground_showing_a_couple_of_for.png)

仓库还提供组件生成脚本：

```bash
npm run new-component ToastProvider
```

这个命令不是必需的；手动创建文件也会得到相同结果。

## 修改代码之前

1. 先运行起始项目，确认页面能够加载。
2. 每次只阅读一项练习及其验收标准。
3. 保持浏览器控制台和 ESLint 诊断可见。
4. 每完成一项练习，都测试鼠标、键盘以及连续添加和删除行为。

如果 Parcel 缓存出现不一致，先停止开发服务器，只删除当前项目的 `.parcel-cache` 目录，再重新启动。如果 Context 消费者报告值为 undefined，首先确认对应 Provider 包住了整个消费者子树。
