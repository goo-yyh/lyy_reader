# Mobile Testing

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/03-mobile-testing

One of the best things we can do to reduce the number of bug reports we get is to regularly check our websites and web applications on mobile devices.

I personally use two devices in my testing:

- An Apple iPhone (my actual phone)
- A Xiaomi Redmi 7A

When I purchased it, a few years back, the Redmi 7A was the most popular "budget" smartphone option in India. I picked it specifically because I wanted a representative option for what a global low-end device feels like.

For folks living outside of India, you can pick up a budget Android smartphone for [US$100 or less on AliExpress](https://www.aliexpress.com/wholesale?trafficChannel=main&d=y&CatId=5090301&SearchText=xiaomi&ltype=wholesale). Note that it ships from China, so it may take a few months to arrive, depending on where you live.

Alternatively, you can search your local classified ads (on sites like Craigslist) to find lower-end second-hand Android phones.

> An eye-opening experience
>
> If you currently use a high-end smartphone, I highly suggest spending a week or two using a low-end Android phone as your "daily driver".
>
> The conventional wisdom on Twitter is that React and other JS frameworks are bloated and will run poorly on budget Android phones. My experience was quite different, however.
>
> Popular React applications like Twitter and Airbnb were noticeably slower than on my iPhone, but they were perfectly usable. I was actually pretty surprised by how decent the experience was!
>
> On the other hand, ad-heavy CMS-driven sites like the New York Times / Washington Post were **awful**. Just loading the homepage for sites like this would take 30+ seconds.
>
> Performance is important and we *should* try to reduce the amount of JavaScript we include in our bundles, but it often feels to me like JS frameworks are held to a much higher performance standard than the rest of the web.

If you don't have access to a physical Android device, another option is to use a service like [BrowserStack](https://www.browserstack.com/). BrowserStack offers a huge range of devices, browsers, and operating systems. It allows you to load your site on a real device, which you can see and interact with through a screen-share.

It's not *perfect*—because of latency and other factors, it won't give you a realistic sense of the user experience. But it can help validate that a layout works on a specific device.

It's also not cheap; as I write this, plans start at US$40/month. If you currently work as a software developer, though, this is something that your employer should be able to pay for.

## Local development flows

Most front-end developers don't test as often as they should on mobile devices, probably because it can be pretty painful!

We want to make it easy for us to check out our CSS on our mobile devices. If it's easy, we'll do it regularly.

We'll need to set up 2 distinct superpowers:

- The ability to access
  
  localhost
  
  on our phone
- The ability to "remote debug", by opening the devtools for our mobile browser on our desktop machine.

### Accessing localhost

I have experimented with lots of methods for getting my local development server (eg. `localhost:3000`) to run on my phone. The best method I've found is to use a tunnelling service like [ngrok](https://ngrok.com/).

ngrok is software that you run on your development machine. It will burrow through your firewall and router and make a specified port publicly-available. It provides a randomly-generated URL that you can visit on your phone, which'll forward you to your localhost server.

ngrok is cross-platform (macOS, Windows, and Linux). There is a paid version, but the free tier is more than sufficient for what we need.

You can install ngrok via NPM. Follow the “Global Install” instructions:

- ngrok on NPM

Once it's set up, you ought to be able to open a terminal and run:

```
ngrok http 3000
```

Replace the number “3000” with the port that your application runs on. If you typically visit `http://localhost:8000`, you'll want to use 8000 instead.

You should see some output like this:

![A screenshot of a terminal showing an online session](../../images/06_responsive_css_03_01_a_screenshot_of_a_terminal_showing_an_online_session.png)

The “Forwarding” field shows us a URL we can visit. In this case, visiting `http://ff2b68d21f8e.ngrok.io` will load `http://localhost:3000`. I can visit this URL on my phone, or a tablet, or a computer running a different OS.

> Using your device’s local IP address
>
> Several students have suggested that instead of using a service like ngrok, we can instead access the development server from our mobile devices using its local IP address. For example, if your work computer has a local IP of `192.168.0.7`, you could visit `http://192.168.0.7:3000` on your phone. In theory, as long as both devices are connected to the same local network, this should work.
>
> In practice, however, I’ve found that this approach is hit-or-miss. I’ve tried this a few times over the years, and have found that more often than not, there’s some issue that blocks it from working, from router misconfiguration to device security policies. Services like ngrok or localtunnel are much more reliable, in my experience.
>
> That said, if this approach *does* work for you (or if you have the networking skills to troubleshoot any issues), feel free to use it!

> ngrok troubleshooting
>
> In some cases, you might need to [register for an account](https://dashboard.ngrok.com/signup) with ngrok, to generate an auth token. You can learn more about that in [their official documentation](https://ngrok.com/docs).
>
> If all else fails, there are other tunnelling services you can try:
>
> - localtunnel
> - serveo

### Remote debugging

Being able to view our development server on our phone is neat, but it's only half the battle: what happens if we want to inspect it, to figure out which CSS is being applied?

**Remote debugging** is the process of using our desktop developer tools to inspect a browser tab running on our mobile device.

The instructions will vary by phone type and desktop operating system.

> Debugging on the device
>
> Instead of using a *remote* debugger, where the debugger runs on a nearby desktop computer, there are also mobile devtools that allow debugging right on the device.
>
> Personally, I find it easier to use devtools on a laptop/desktop computer, but there are some options for those who prefer to do everything on-device:
>
> - Eruda
>
>   — iOS and Android, free and open-source.
> - Inspect Browser
>
>   — iOS only, paid.
>
> ![Screenshot showing a mobile browser with typical-looking devtools](../../images/06_responsive_css_03_02_screenshot_showing_a_mobile_browser_with_typical_looking_devtools.png)
>
> Thanks to Discord user avocato for letting me know about Eruda.

### iOS phones

To debug an iOS device, we need to start by enabling remote debugging in the iPhone settings. [Follow the official WebKit instructions](https://webkit.org/web-inspector/enabling-web-inspector/#ios-device) to get this enabled.

Next, plug the phone into your desktop, and allow access (if asked, confirm the dialog that reads "Trust this machine?").

On your phone, visit the website you wish to debug.

For macOS users, we can use desktop Safari to debug our iPhone. Open Safari, and select Develop › phone name › tab name:

![A screenshot of Safari menus](../../images/06_responsive_css_03_03_a_screenshot_of_safari_menus.png)

This will open the Safari DevTools, connected to the page on your phone.

> Can we debug iOS Chrome?
>
> This technique will allow us to debug iOS Safari, but what if we want to check our site in iOS Chrome?
>
> As far as I know, this isn't possible, but it also isn't that big of a deal.
>
> On iOS, all browsers are secretly Safari. Google Chrome on iOS uses a WebView that defers all page-rendering to iOS Safari. In other words, iOS Chrome isn't actually a discrete browser; it's more like a Chrome-scented skin for Safari.
>
> Why does Google do this? Because they don't have a choice; Apple doesn't allow any other browser renderers to be used.
>
> This draconian policy does have one upside: we don't have to test our products on multiple browsers on iOS.

For Windows users, we can't use Safari to debug our iPhones.

The best tool I've found is called [Inspect](https://inspect.dev/). It's a cross-platform developer tool that allows you to debug iOS devices using the Chrome developer tools:

![A screenshot of the Chrome DevTools, connected to an iOS phone, using the Inspect app](../../images/06_responsive_css_03_04_a_screenshot_of_the_chrome_devtools_connected_to_an_ios_phone_using_the_inspect_app.png)

This software is fantastic, but it isn't free. At the time of writing, there is a 30-day free trial, and then you'll need to pay $49 USD per year.

Discord user Avocato shared a free open-source option as well, [chii](https://github.com/liriliri/chii). I haven't used it myself, but it looks interesting!

### Android phones

Fortunately, things are a bit more straightforward on Android. Regardless of whether your development machine is Windows, macOS, or Linux, we can follow the same instructions.

The most up-to-date instructions will be found in this article: [“Remote Debug Android Devices”](https://developer.chrome.com/docs/devtools/remote-debugging/).

After following these instructions, you should be able to open a DevTools window connected directly to your Android Chrome session:

![A screenshot of the Chrome DevTools, connected to an Android phone](../../images/06_responsive_css_03_05_a_screenshot_of_the_chrome_devtools_connected_to_an_android_phone.png)

(The color output is funky, but everything else seems to work fine!)

Alternatively, if you use Firefox on your Android device and/or prefer desktop Firefox's debugging tools, you can follow [the MDN guides for debugging with Firefox](https://developer.mozilla.org/en-US/docs/Tools/about:debugging).
