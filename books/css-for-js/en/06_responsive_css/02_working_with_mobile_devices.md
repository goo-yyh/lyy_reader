# Working with Mobile Devices

Early websites were often designed as fixed canvases. The preserved [1996 *Space Jam* site](https://www.spacejam.com/1996/) is a useful example: a table-based layout is locked to roughly 500 pixels.

![An early fixed-width website with icons on a starry background](../../images/06_responsive_css_02_01_screenshot_of_an_old_website_showing_a_number_of_icons_and_a_starry_background.jpg)

![A fixed-width table highlighted in the page inspector](../../images/06_responsive_css_02_02_screenshot_of_the_space_jam_website_showing_a_highlighted_html_element.png)

That model broke down when browsing spread across phones, tablets, laptops, large monitors, split-screen windows, and embedded web views. Serving separate mobile HTML—often called adaptive design—can still be appropriate when the product itself differs, but most interfaces should begin with one semantic document whose layout responds to its available space.

## CSS pixels and device pixels

Modern screens often contain several hardware pixels for each CSS pixel. JavaScript exposes the current ratio:

```js
console.log(window.devicePixelRatio);
```

A ratio of `3` means that one CSS pixel maps to a three-by-three area of device pixels at the current scale. CSS layout still works in CSS pixels:

```css
.box {
  width: 50px;
  height: 50px;
  background: pink;
}
```

![An unreadably small page rendered as though every hardware pixel were a CSS pixel](../../images/06_responsive_css_02_03_the_new_york_times_website_on_an_iphone_but_impossibly_small_hard_to_read.png)

![A simplified three-by-three mapping from one CSS pixel to device pixels](../../images/06_responsive_css_02_04_a_3x3_grid_showing_the_relationship_between_software_and_hardware_pixels.png)

The ratio is not a physical measurement and can change with display scaling or browser zoom. Do not multiply layout dimensions by it. Its practical importance is mostly raster detail: use responsive images (`srcset`, `sizes`, or `<picture>`) so a high-density display can select a sufficiently detailed file without forcing every device to download the largest asset.

## The viewport declaration

Every responsive HTML document should include:

```html
<meta
  name="viewport"
  content="width=device-width, initial-scale=1"
>
```

`width=device-width` asks the browser to make the layout viewport match the device width in CSS pixels. `initial-scale=1` starts the page at its intended scale. Without this declaration, mobile browsers may use a wide virtual viewport and shrink the desktop layout, preventing narrow-width media queries from matching as intended.

Avoid `user-scalable=no` and restrictive `maximum-scale` values. Page zoom is an essential accessibility feature. If a specialized application owns pinch gestures, preserve an equivalent way to enlarge content and verify the decision against accessibility requirements.

The [MDN viewport reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport) documents additional options such as `viewport-fit` and virtual-keyboard behavior, but they should be added only for a concrete need.
