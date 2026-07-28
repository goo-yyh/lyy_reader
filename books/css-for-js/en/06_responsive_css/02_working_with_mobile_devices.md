# Working with Mobile Devices

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/02-mobile-landscape

In 1996, the movie [*Space Jam*](https://en.wikipedia.org/wiki/Space_Jam) was released. A website was created, to help hype the launch:

![Screenshot of an old website, showing a number of icons and a starry background](../../images/06_responsive_css_02_01_screenshot_of_an_old_website_showing_a_number_of_icons_and_a_starry_background.jpg)

[This website is still online](https://www.spacejam.com/1996/), unchanged in 25 years. It's amazing how backwards-compatible the web is!

Back then, it was a fair assumption that just about everybody was looking at your website on a full-screened window on a desktop monitor, running with a resolution of 640x480.

Because every user was using an identically-sized device, you could hardcode sizes. The Space Jam website uses HTML tables for its layout, with a locked size of 500px wide.

![Screenshot of the Space Jam website showing a highlighted HTML element](../../images/06_responsive_css_02_02_screenshot_of_the_space_jam_website_showing_a_highlighted_html_element.png)

In the early days of the web, this was standard. Every website had a fixed size. Designers created the UI in Photoshop and exported directly to HTML. It was like printing a flyer. There was nothing dynamic or responsive about it, because there didn't need to be.

When Apple released the iPhone, it was clear something needed to change, since for the first time, websites were expected to run on small screens as well as large ones. To work around this, developers started creating "alternative" mobile websites. If you tried to visit facebook.com on an iPhone, you'd be redirected to “m.facebook.com”, an entirely different HTML file designed for phones.

This practice was known as **adaptive design**. The server would serve different HTML files depending on the user-agent.

Building two versions of every website was a cumbersome process, and when Apple released the iPad, sized halfway between phones and desktop monitors, it became clear that a new paradigm was needed.

**Responsive design** is the idea that all clients will receive identical HTML files from the server, but those HTML files will be flexible, and will display differently on different devices. Using CSS, we can tweak the layout to work across many different form factors.

Adaptive design was much more work than responsive design, since we had to create multiple versions of the site from scratch. But it was significantly less complex; figuring out how to get a single HTML file to look good across all devices is no small task!

In this module, we'll learn all about how to structure our CSS to make this manageable. But first, we need to learn a bit about modern mobile devices.

## Mobile Quirks

### More pixels

Nowadays, just about every phone comes with a "High DPI" display. DPI stands for "Dots Per Inch", and it refers to the pixel density. Apple has branded this the "Retina display", but the same technology is used on Android phones.

The iPhone 15 has a native resolution of 1179×2556 pixels—for context, this is more than most large desktop monitors!

If we take that resolution literally, and try to render a website, it'll be completely illegible:

![The New York Times website on an iPhone, but impossibly small / hard to read](../../images/06_responsive_css_02_03_the_new_york_times_website_on_an_iphone_but_impossibly_small_hard_to_read.png)

Mobile devices have a “device pixel ratio”. This can be accessed in JavaScript with the following statement:

```js
console.log(window.devicePixelRatio);
```

This number is the ratio between the physical LED pixels on the device, and the "theoretical" pixels we use in CSS.

On my iPhone, this number is `3`. This means that a 10px length will actually be 30px long. Each software pixel actually corresponds to 9 hardware pixels:

![A 3x3 grid showing the relationship between software and hardware pixels](../../images/06_responsive_css_02_04_a_3x3_grid_showing_the_relationship_between_software_and_hardware_pixels.png)

(In reality, [pixels aren't tiny squares](http://alvyray.com/Memos/CG/Microsoft/6_pixel.pdf), but for our purposes, we can pretend they are.)

Mapping a software pixel to multiple hardware pixels happens “under the hood”. In CSS, we can only access software pixels:

```css
.box {
  /*
    This CSS will ACTUALLY draw a
    150×150 box on a modern iPhone.
  */
  width: 50px;
  height: 50px;
  background: pink;
}
```

This is especially important to know when rendering images: We want to use large images on high-DPI screens, to make sure they look sharp and clear. We'll see how to do this later on in the course.

### The magical meta tag

To make sure that our pages render correctly on mobile, it's imperative that we add the following meta tag to our HTML:

```html
<meta
  name="viewport"
  content="width=device-width, initial-scale=1"
>
```

This tag comes stock with every HTML skeleton and boilerplate out there. It's included by default when generating an app with tools like create-react-app.

But what is it doing, exactly?

This tag was invented by Apple as a way to disable some of the "optimizations" that the browser makes. Android quickly adopted it as well, and it's [making its way](https://www.w3.org/TR/css-device-adapt-1/#viewport-meta) into the CSS specification.

When the iPhone was released, mobile websites didn't exist. Safari would therefore render the website *as if* it was a desktop browser window with a width of 980px, and then scale it down to fit on its 320px-wide screen.

This gave users a 30,000-foot view of the page, and they could pinch-to-zoom when they spotted the content they were interested in, sort of like a mini-map.

We don't want mobile browsers to do this anymore. On the modern web, pages are built with the expectation that they'll be viewed on a narrow mobile screen.

`width=device-width` instructs the browser to set the viewport width to match the device's width (so, 320px instead of 980px). `initial-scale=1` says that we should start at 1x zoom.

> Other options
>
> This meta tag also allows us to constrain the user's ability to zoom, either by setting a min/max scale, or by disabling it altogether.
>
> This can be useful when building certain types of applications. For example, if we were building Google Maps, we would want to disable user scaling so that we could implement our own pinch gestures. But this is an escape hatch that 99.9% of applications don't need, and shouldn't use. Zooming is a critical browser feature, and disabling or limiting it will make our products less accessible.
