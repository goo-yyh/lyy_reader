# Mobile Testing

Responsive design is not finished when a browser's device toolbar looks correct. Emulation is excellent for iterating on dimensions, media features, throttling, and touch events, but it cannot reproduce every mobile browser, GPU, font rasterizer, virtual keyboard, safe area, memory limit, or network condition.

Use a layered test strategy:

1. Resize an ordinary desktop window, including very narrow split-screen widths.
2. Use browser emulation for representative viewports, orientation, touch, reduced motion, color scheme, and network/CPU throttling.
3. Test at least one real iOS device and one modest Android device.
4. Include zoom, larger default text, keyboard navigation, screen-reader reading order, and slow or interrupted networks.
5. Use a hosted device service when a defect is specific to hardware or a browser version you do not own.

## Opening a local site on a phone

The simplest route is usually the local network:

- Bind the development server to a network interface, commonly `0.0.0.0`.
- Put the computer and phone on the same trusted network.
- Open `http://<computer-local-ip>:<port>` on the phone.
- Check the development server's host allowlist and the operating-system firewall if it fails.

If local-network access is unavailable, a tunnel can expose the port through a temporary HTTPS URL. For example, after configuring [ngrok](https://ngrok.com/docs), a server on port 3000 can be forwarded with:

```text
ngrok http 3000
```

![A terminal showing a development tunnel and its forwarding URL](../../images/06_responsive_css_03_01_a_screenshot_of_a_terminal_showing_an_online_session.png)

A tunnel is a public route into the development server. Never expose secrets, admin panels, production credentials, or an unauthenticated destructive API. Stop the tunnel after testing.

## Remote debugging

Remote debugging connects desktop developer tools to a page running on the phone. It lets you inspect the live DOM, computed CSS, console, network requests, storage, and performance instead of guessing from a screenshot.

Some on-device tools provide a compact inspector:

![Developer tools displayed inside a mobile browser](../../images/06_responsive_css_03_02_screenshot_showing_a_mobile_browser_with_typical_looking_devtools.png)

### iOS and iPadOS

For Safari/WebKit testing, enable Web Inspector on the device, connect it to a Mac, trust the computer, open the page on the device, and choose the device and tab from Safari's Develop menu. Follow the current [WebKit Web Inspector instructions](https://webkit.org/web-inspector/enabling-web-inspector/#ios-device).

![Safari's Develop menu listing a connected mobile device](../../images/06_responsive_css_03_03_a_screenshot_of_safari_menus.png)

![Desktop developer tools connected to an iOS page](../../images/06_responsive_css_03_04_a_screenshot_of_the_chrome_devtools_connected_to_an_ios_phone_using_the_inspect_app.png)

Browser-engine availability and debugging support can vary by OS version and region, so test the browsers that matter to the product instead of assuming every iOS browser has identical behavior.

### Android

Enable developer options and USB debugging, connect and authorize the device, open the target page in Chrome, and inspect it from desktop Chrome. The current steps are in Chrome's official [remote-debugging guide](https://developer.chrome.com/docs/devtools/remote-debugging/).

![Chrome DevTools connected to an Android browser tab](../../images/06_responsive_css_03_05_a_screenshot_of_the_chrome_devtools_connected_to_an_android_phone.png)

Record the exact device, OS, browser version, viewport, zoom/text settings, orientation, and reproduction steps with each bug. A reproducible environment is more useful than a generic “broken on mobile” report.
