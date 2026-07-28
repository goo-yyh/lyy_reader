# 移动端测试

设备工具栏中的预览看起来正确，并不代表响应式设计已经完成。模拟器很适合快速调整尺寸、媒体特性、限速和触摸事件，却无法完整复现移动浏览器、GPU、字体栅格化、虚拟键盘、安全区域、内存限制和网络环境。

可以采用分层测试策略：

1. 直接缩放普通桌面窗口，并覆盖非常窄的分屏宽度。
2. 用浏览器模拟代表性视口、横竖屏、触摸、减少动态效果、配色方案，以及网络和 CPU 限速。
3. 至少在一台真实 iOS 设备和一台性能普通的 Android 设备上测试。
4. 覆盖页面缩放、较大的默认字号、键盘导航、屏幕阅读器朗读顺序，以及缓慢或中断的网络。
5. 如果缺陷只会出现在自己没有的硬件或浏览器版本上，再使用云端真机服务。

## 在手机上打开本地网站

最简单的方式通常是通过局域网访问：

- 让开发服务器监听网络接口，常见设置是 `0.0.0.0`。
- 电脑和手机连接到同一个可信网络。
- 在手机上打开 `http://<电脑局域网地址>:<端口>`。
- 如果无法访问，检查开发服务器的 Host 白名单和操作系统防火墙。

如果局域网不可用，可以通过隧道生成一个临时 HTTPS 地址来转发端口。例如，完成 [ngrok](https://ngrok.com/docs) 配置后，可以这样转发 3000 端口：

```text
ngrok http 3000
```

![终端中显示的开发隧道及转发地址](../../images/06_responsive_css_03_01_a_screenshot_of_a_terminal_showing_an_online_session.png)

隧道会为开发服务器建立一条公网访问路径。不要暴露密钥、管理后台、生产凭据，或未经认证即可执行破坏性操作的 API；测试完成后立即关闭隧道。

## 远程调试

远程调试会把桌面开发者工具连接到手机上真实运行的页面。这样可以直接检查 DOM、计算样式、控制台、网络请求、存储和性能，而不是只凭截图猜测。

也有一些移动端工具会在设备上提供精简检查器：

![移动浏览器中显示的开发者工具](../../images/06_responsive_css_03_02_screenshot_showing_a_mobile_browser_with_typical_looking_devtools.png)

### iOS 与 iPadOS

测试 Safari/WebKit 时，先在设备上启用 Web Inspector，再连接 Mac 并信任这台电脑，然后在设备中打开页面，最后从 Safari 的“开发”菜单选择对应设备和标签页。具体步骤以当前的 [WebKit Web Inspector 指南](https://webkit.org/web-inspector/enabling-web-inspector/#ios-device) 为准。

![Safari 的开发菜单列出已连接的移动设备](../../images/06_responsive_css_03_03_a_screenshot_of_safari_menus.png)

![桌面开发者工具连接到 iOS 页面](../../images/06_responsive_css_03_04_a_screenshot_of_the_chrome_devtools_connected_to_an_ios_phone_using_the_inspect_app.png)

浏览器引擎的可用性和调试支持会随系统版本及地区变化，因此应测试产品真正需要支持的浏览器，不要预设所有 iOS 浏览器的行为完全相同。

### Android

启用开发者选项和 USB 调试，连接并授权设备，在 Chrome 中打开目标页面，再用桌面 Chrome 检查。最新步骤见 Chrome 官方的[远程调试指南](https://developer.chrome.com/docs/devtools/remote-debugging/)。

![Chrome DevTools 连接到 Android 浏览器标签页](../../images/06_responsive_css_03_05_a_screenshot_of_the_chrome_devtools_connected_to_an_android_phone.png)

记录缺陷时，应附上确切的设备、系统、浏览器版本、视口、缩放或字号设置、屏幕方向和复现步骤。可复现的环境远比一句“移动端坏了”更有价值。
