# 客户端对服务器渲染

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/01-server-vs-client-rendering

视频摘要

***Note:** 这是一个特别视觉的教训。 文本将难以概括。 如果你通常阅读摘要而不是观看视频,你不妨为这段作例外! *

在课程的早些时候,我们建立了一个 [Toast Playground](https://courses.joshwcomeau.com/joy-of-react/project-toast) 项目,使用Parcel.

让我们来研究一下当一个用户访问这个页面时会发生什么.

在“业绩”栏目中,我要将我的网络推向“快3G”,并描述页面负荷。 我得到以下结果:

![screenshot of the “Performance” tab, showing a recorded profile](../../images/08_full_stack_react_02_01_screenshot_of_the_performance_tab_showing_a_recorded_profile.png)

首先,我们要求 HTML 文档。 这需要698ms:

![close-up screenshot showing that the HTML file took 698 milliseconds to download](../../images/08_full_stack_react_02_02_close_up_screenshot_showing_that_the_html_file_took_698_milliseconds_to_download.png)

如果我们右键点击和“视频源”,我们可以看到初始 HTML 相当的斯巴达人:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <link rel="icon" href="/favicon.png?v=1" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1"
    />

    <title>Toast Playground</title>

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link
      rel="preconnect"
      href="https://fonts.gstatic.com"
      crossorigin
    />
    <link
      href="https://fonts.googleapis.com/css2?family=Lato:wght@400;700&display=swap"
      rel="stylesheet"
    />
  <script defer src="/static/js/bundle.js"></script></head>
  <body>
    <div id="root"></div>
  </body>
</html>
```

有一些元数据,还有一些资源(来自Google字体的样式表,a JS 捆绑),其他不多.

经过698ms, HTML 已下载,并立即开始下载必要的资源。 最大的一个,到目前为止,是 `bundle.js` 脚本 :

![close-up screenshot showing that the JS bundle took 2.68 seconds to download](../../images/08_full_stack_react_02_03_close_up_screenshot_showing_that_the_js_bundle_took_2_68_seconds_to_download.png)

这2.68秒,用户可以盯着空白的白屏. 我们无法向用户显示任何东西,直到 JS 捆绑已下载 。

那个 JS 捆绑需要一段时间才能下载,因为它包含了全部 JavaScript 我们需要,包括:

- 那个
  
  反应
  
  和
  
  反应大小
  
  库代码
- 任意 NPM 他们依赖的软件包
- 任何其他 NPM 我们安装的依赖性(例如:
  
  反应- feather
  
  )
- 所有人 React 我们创建的组件(例如:
  
  敬酒
  
  ,
  
  土司舍尔夫
  
  ,
  
  敬酒服务
  
  页:1

此外,如果我们不能工作 JavaScript 然后用户就会看到空白的白色屏幕 不管他们等了多久,它永远也不会解决我们的“Tast Playground”应用程序。

现在,在现实中,很少有人 残疾 JavaScript。现在大多数网站都要求这样做。*But every single user has the “JavaScript Disabled” *经历* for the first few moments,** 时 JS 正在下载。

如果有人用汽车在手机上访问你的网站 车子会进入隧道 JS 正在下载捆绑,他们得到“......JavaScript 残疾”经验。 而对于我们的土司游乐场项目来说, 这种体验是死亡的白幕。

![Screenshot of the toast playground, but it's a blank white screen. The devtools show an “Elements” pane which has an empty div with the ID root.](../../images/08_full_stack_react_02_04_screenshot_of_the_toast_playground_but_it_s_a_blank_white_screen_the_devtools_sh.png)

相比之下,让我们考虑一下这个课程平台上发生的事情. 如果我们禁用 JavaScript 并刷新页面, 它看起来像这样:

![Screenshot of this course platform, where things mostly look alright](../../images/08_full_stack_react_02_05_screenshot_of_this_course_platform_where_things_mostly_look_alright.png)

这看起来很正常!

它不完美:某些东西不起作用,比如代码编辑器中的按钮,光/暗切换等. 但所有内容都可见. 我们甚至可以点击课程导航中的链接,在课程之间移动!

**How is this possible?** 我们学到的 [much earlier in the course](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/01-hello-react), React 通常这样使用:

```js
import React from 'react';
import { createRoot } from 'react-dom/client';

const element = React.createElement(
  'p',
  { id: 'hello' },
  'Hello World!'
);

const root = createRoot(document.querySelector('#root'));
root.render(element);
```

我们指出 React 空荡荡的 `<div id="root">` 在我们 HTML,它能动态地创造出所有 DOM 我们需要节点!

鉴于我的课程平台也是 React 应用程序,没有 JavaScript 在浏览器中启用吗 ?

如果我们右键点击和"查看页面源",我们可以得到一点提示. 而不是一条赤骨 HTML 模板,我们看到一个完整的结构(尽管不是超级可读的) HTML 文档。 所有内容都在这里!

这是用一种叫做 *Server Side Rendering* (SSR). 这个大主意 SSR 是我们 **perform the first React render on the server.**

当用户访问我们的网站时,一个请求被发射到某处的服务器. 以前,与Parcel一起,服务器是一个简单的静态文件服务器. 它提供 `index.html` 我们创建的文件。 但现在,与 SSR, *a new HTML file is created*.

让我们看看一些代码。 **This is an oversimplified example.** 我们把事情保持高层次和抽象。

```js
/* /src/server/index.js */
import renderToString from 'react-dom/server';

import App from './components/App';

export function handleRequest(request, response) {
  const appContent = renderToString(<App />);

  response.send(`
<html>
  <body>
    ${appContent}
  </body>
</html>
  `);
}
```

我们有一个 Node.js 服务器,可以收听请求. 收到请求时,即引用此功能.

那个 `renderToString` 方法为 *similar* 页:1 `root.render()` 我们在客户端上使用的方法: 创建网络 React 元素,递归 使我们的组件一路下降。

而不是动态创建 DOM 节点 `document.createElement`不过,它准备了一项 HTML 字符串 。 然后把绳子插进去 HTML 将文件发送给客户端。

我想说清楚,这不是 *exactly* 如何运作。 `renderToString` 是一种真正的方法,但已被更新的,更幻想的方法所取代(我们将很快讨论). 此外,实际执行还需要包括: `<script>` 标记,以获取 JS 捆绑。

洞穴,这是整个想法 与服务器侧渲染。 我们在服务器某处做第一个渲染,这样用户就能收到“填充” HTML 文档。

**What's the point of this?** 通过记录课程平台的绩效概况,我们可以看到好处:

![screenshot of the profiler running on this course platform](../../images/08_full_stack_react_02_06_screenshot_of_the_profiler_running_on_this_course_platform.png)

这个课程平台需要 *a lot* 页:1 JavaScript. 在"快3G"连接上,需要6+秒才能全部下载!.

然而,用户可以在不到1.5秒内开始阅读内容,因为 HTML {\fn华文楷体\fs16\1cHE0E0E0}完全成型 不用等这么多 JS 下载!

对于内容繁忙的网站和类似这个课程平台的应用程序, SSR 可以有一个 *huge* 对用户经验的影响。 内容出现得更快!

服务器侧面渲染不是新内容: 它一直是在 React 这么多年了 但最近它发生了很大变化, 老实说,很少有开发者真正了解这一切是如何运作的。

在这个模块中,我们将深入挖掘这些想法. 我迫不及待想告诉你这一切是如何运作的!

> 视频跳过 。

**Correction:** 在这段视频中,我提到土司游戏场是使用 Create 创建的 React App. 自从拍摄这段视频以来, 这个项目已经转移到使用Parcel。 幸运的是,两者都创造了 React App和Parcel使用客户端的路由,因此结果相同.

> 指挥调色板?
>
> 在以上视频中,我禁用 JavaScript 使用 *command palette*:
>
> ![screenshot of the “command palette” showing a bunch of options to disable different things](../../images/08_full_stack_react_02_07_screenshot_of_the_command_palette_showing_a_bunch_of_options_to_disable_differen.png)
>
> 此手动面板可以通过按 QQ + Shift + P 在 Chrome 打开。 请注意, 演示工具必须打开才能工作 。
>
> 有调色板快捷键 *tons* 这是通过子菜单寻找正确控制器的绝佳选择!

## 摸出来

在这个模块中,我们将研究许多不同的渲染策略, 我认为用图表来制定这些策略是有益的, 来了解何时会发生什么, 以及潜在的性能影响是什么。

例如,这里的图表显示了我们一直在谈论的服务器侧面渲染流:

0

10

20

30

服务器

客户端

装入 JavaScript

提交申请

首先,服务器做初始 React 调制。 接下来, HTML 文件被发送到客户端(这就是swopy箭头的意思). 最后, JavaScript 捆绑被下载并执行, 在我们的应用程序中添加交互性 。

我又加了几面旗帜,

- 内容画
  
  ——这是用户看到页面主要内容的时刻. 例如,在我的课程平台上,这是他们能够开始阅读课文的时刻. 这常常被称为:
  
  内容最丰富的绘画
  
  (原始内容 (LCP).
- 交互式页面
  
  ——这是页面变得完全动态的时候;在我的课程平台上,此时用户可以与代码沙盒交互,切换暗/淡色主题等. 这常常被称为:
  
  时间到互动
  
  (TTI).

这里还有一张图,显示了我们迄今为止与大家合作过的传统“客户端渲染”:

0

10

20

30

服务器

客户端

提交申请

装入 JavaScript

启动时的闪烁箭头代表服务器随空发送 HTML 文档。 一旦客户端收到该文件,它就可以开始下载 JS 捆绑。 一旦 JS 捆绑准备好了 React 申请最终可以被执行。

**Please note: these graphs are abstract approximations.** 他们是为了帮助你了解事情的顺序 *not* 百分之百准确反映现实 在实际操作中,这些步骤中的每一步都会根据独特的情况(内容量,服务器的速度,网络强度等),采取不同程度的狂野时间.

**They're also oversimplified at the moment;** 下一课,我们会学到 *hydration*,这些图表中目前缺少的拼图。
