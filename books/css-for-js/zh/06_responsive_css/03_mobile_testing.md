# 移动测试

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/03-mobile-testing

为了减少错误报告的数量,我们可以做的最好的事情之一是定期检查我们的网站和移动设备上的网络应用.

我个人在测试中使用两个装置:

- 一个苹果 iPhone(我实际的电话)
- 一个小米红米7A

当我购买了它,几年前,Redmi 7A是印度最受欢迎的"预算"智能手机选项. 我之所以选它 是因为我想要一个具有代表性的选项 对于全球低端设备的感觉

对于生活在印度以外的人,你可以拿起预算Android智能手机 [US$100 or less on AliExpress](https://www.aliexpress.com/wholesale?trafficChannel=main&d=y&CatId=5090301&SearchText=xiaomi&ltype=wholesale)请注意,它从中国出发,可能需要几个月的时间才能到达,这取决于你住在哪里。

或者,你可以搜索本地的分类广告(在Craigslist等网站),以找到下端二手Android手机.

> 一个开眼的经历
>
> 如果你现在使用高端智能手机,我强烈建议花一两周时间使用低端Android手机作为你的"每日司机".
>
> 推特上的传统智慧是: React 其他项目 JS 框架膨胀,在预算Android电话上运行不良。 不过,我的经历却大不相同。
>
> 大众 React Twitter和Airbnb等应用程序的应用明显慢于我的iPhone,但它们完全可用. 我其实很惊讶 经历是多么体面!
>
> 另一方面,像《纽约时报》/《华盛顿邮报》这样的CMS驱动的广告网站 **awful**。只要装入主页 这样的网站需要30+秒。
>
> 表现很重要,我们 *should* 尝试减少数量 JavaScript 我们的捆绑中包含, 但是它常常感觉喜欢 JS 与网络其他部分相比,框架的业绩标准要高得多。

如果无法访问物理Android设备,另一种选择是使用类似服务 [BrowserStack](https://www.browserstack.com/). 浏览器Stack提供了大量的设备,浏览器,以及操作系统. 它允许您将您的网站加载到一个真正的设备上,您可以通过屏幕共享看到并与之交互.

这不是 *perfect*——由于耐久和其他因素,它不会给你一个现实的用户体验感. 但是它可以帮助验证一个布局在特定设备上起作用.

这也是不便宜的;在我写这个的时候,计划开始为每月40美元. 如果您是软件开发者, 您的雇主应该能够支付这笔费用。

## 地方发展流动

大多数前端开发者不会像他们应该的那样频繁在移动设备上进行测试,可能是因为可能会相当痛苦!

我们想让它容易 我们检查我们 CSS 我们的移动设备。 方便则常行.

我们需要建立两个不同的超能力:

- 获取能力
  
  本地主机
  
  我们的电话
- 通过在桌面机上打开我们移动浏览器的devtools,实现"远程调试"的能力.

### 访问本地主机

我尝试了许多方法来获取我的本地开发服务器(例如. `localhost:3000`用我的电话跑 我找到的最好方法是 使用一个隧道服务 像 [ngrok](https://ngrok.com/).

ngrok是您在开发机器上运行的软件. 它会潜入您的防火墙和路由器, 让指定的端口被公开 。 它提供了一个随机生成的URL,您可以通过您的手机访问,它将转发到您的本地主机服务器.

ngrok是跨平台的(macOS,Windows,和Linux). 有付费版本,但免费等级已足以满足我们的需求。

您可以通过 NPM。遵循“全球安装”指示:

- 新闻 NPM

一旦建成,你应该能够打开一个终端并运行:

```
ngrok http 3000
```

将“3,000”改为应用程序运行的端口。 如果你一般来看望 `http://localhost:8000`你会想用8000来代替。

你应该看到这样的输出:

![A screenshot of a terminal showing an online session](../../images/06_responsive_css_03_01_a_screenshot_of_a_terminal_showing_an_online_session.png)

“前进”栏目向我们展示了我们可以访问的URL。 在这种情况下,访问 `http://ff2b68d21f8e.ngrok.io` 将加载 `http://localhost:3000`。我可以访问这个URL 通过我的手机, 或平板电脑, 或运行不同的OS。

> 使用您设备的本地IP地址
>
> 几位学生建议,与其使用 ngrok 这样的服务,不如使用我们的移动设备的本地IP地址访问开发服务器. 例如,如果您的工作计算机有本地IP: `192.168.0.7`你可以来参观 `http://192.168.0.7:3000` 在你的电话。 在理论上,只要两个设备都连接到同一个本地网络上,这应该可行.
>
> 但实际上,我发现这种做法是中不中。 这些年来, 我尝试过几次, 发现更常见的是, 有些问题阻止它工作, 以我的经验来看,Ngrok或地方隧道等服务更可靠。
>
> 如果这样的话 *does* 工作(或者如果你有网络技能解决任何问题),

> Ngrok 排除故障
>
> 在某些情况下,你可能需要 [register for an account](https://dashboard.ngrok.com/signup) 用 ngrok 生成一个认证符号。 你可以多了解一点 [their official documentation](https://ngrok.com/docs).
>
> 如果所有其它的失败, 你可以尝试其它的隧道服务 :
>
> - 本地隧道
> - 服务

### 远程调试

能在手机上查看我们的开发服务器是整齐的,但它只是一半的战斗: 如果我们想检查它,会怎样,找出哪个 CSS 正在应用中?

**Remote debugging** 是使用我们的桌面开发工具检查在我们移动设备上运行的浏览器标签的过程。

指令会因电话类型和桌面操作系统而异.

> 在设备上调试
>
> 而不是使用一个 *remote* 调试器,调试器运行在附近的桌面计算机上,也有一些移动的devtool允许在设备上右侧调试.
>
> 我个人觉得在笔记本电脑/台式电脑上使用devtool比较容易,
>
> - 埃鲁达
>
>   ——iOS和Android,自由开源.
> - 检查浏览器
>
>   只有iOS,支付。
>
> ![Screenshot showing a mobile browser with typical-looking devtools](../../images/06_responsive_css_03_02_screenshot_showing_a_mobile_browser_with_typical_looking_devtools.png)
>
> 多亏了Discord用户Avoro 让我知道Eruda的事

### iOS 电话

要调试iOS设备,我们首先需要在iPhone设置中允许远程调试. [Follow the official WebKit instructions](https://webkit.org/web-inspector/enabling-web-inspector/#ios-device) 以启用此选项。

下一步, 将电话插入您的桌面, 并允许访问( 如果被请求, 请确认读作“ 信任此机器? ” 的对话框) 。

在您的手机上访问您想要调试的网站 。

对于macOS用户,我们可以使用桌面Safari来调试我们的iPhone. 打开 Safari, 并选择开发 QQ 手机名 QQ 标签名 :

![A screenshot of Safari menus](../../images/06_responsive_css_03_03_a_screenshot_of_safari_menus.png)

这将打开Safari DevTools, 连接到你手机的页面。

> 我们可以调试iOS Chrome吗?
>
> 这个技术可以让我们调试iOS Safari, 但是如果我们想检查我们的网站 在iOS Chrome?
>
> 据我所知,这是不可能的 但也不是什么大不了的事
>
> 在iOS上,所有浏览器都是秘密的Safari. iOS上的Google Chrome使用一个WebView,它将所有页面递归iOS Safari. 换句话说,iOS Chrome实际上并不是一个离散的浏览器;它更像是用于Safari的Chrome-scent的皮肤.
>
> 谷歌为什么要这么做? 因为他们没有选择;苹果公司不允许使用任何其他浏览器渲染器.
>
> 这个华丽的政策确实有一个颠倒:我们不必在iOS上的多个浏览器上测试我们的产品.

对于Windows用户,我们不能使用Safari调试我们的iPhone.

我找到的最好的工具是名为 [Inspect](https://inspect.dev/)。这是一个跨平台开发工具,允许您使用 Chrome 开发工具调试 iOS 设备:

![A screenshot of the Chrome DevTools, connected to an iOS phone, using the Inspect app](../../images/06_responsive_css_03_04_a_screenshot_of_the_chrome_devtools_connected_to_an_ios_phone_using_the_inspect_app.png)

这个软件很棒,但它不是免费的。 在编写本报告时,有30天的免费审判,然后每年需要支付49美元.

Discord用户Avavo 也共享了自由开源选项, [chii](https://github.com/liriliri/chii)我没有自己用过,但看起来很有趣!

### 安卓电话

幸运的是,对于Android来说,事情更简单一些。 无论您的开发机器是Windows, macOS, 还是Linux, 我们可以遵循同样的指令 。

最新指示见此条: [“Remote Debug Android Devices”](https://developer.chrome.com/docs/devtools/remote-debugging/).

遵循这些指令后, 您应该能够打开直接连接到您的 Android Chrome 会话的 DevTools 窗口 :

![A screenshot of the Chrome DevTools, connected to an Android phone](../../images/06_responsive_css_03_05_a_screenshot_of_the_chrome_devtools_connected_to_an_android_phone.png)

(颜色输出很怪异,但其他一切似乎都很好!)

或者,如果你在Android设备上使用Firefox和(或)更喜欢桌面Firefox的调试工具,你可以跟随 [the MDN guides for debugging with Firefox](https://developer.mozilla.org/en-US/docs/Tools/about:debugging).
