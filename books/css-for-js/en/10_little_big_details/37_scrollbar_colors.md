# Scrollbar Colors

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/10.03-scrollbar-colors

Styling the scrollbar is somewhat controversial.

There are some folks who feel like the scrollbar shouldn't be touched, that it's a native part of the web and we shouldn't subvert user expectations by getting creative with the scrollbar.

There's an important distinction, though, between two different ways to tweak scrollbar styles:

1. We can make the scrollbar ostentatious, brightly-colored, as a design statement.
2. We can tweak the scrollbar so that it fits the theme of our application, helping it blend in.

If we veer too far away from the platform default, some users might not recognize that it's a functional scrollbar. They might assume it's a border, and not even attempt to use it to navigate. As a result, some say that this is a potential accessibility issue.

That said, I believe it's possible to use custom scrollbar styles that improve the user experience. For example, on this course platform, I use custom scrollbar styles to help the scrollbar "blend in", and prevent it from calling too much attention to itself.

Here's what it would look like (on Chrome + macOS) without custom scrollbar styles:

![This platform's sidebar with a loud white scrollbar](../../images/10_little_big_details_37_01_this_platform_s_sidebar_with_a_loud_white_scrollbar.png)

By choosing more-subtle colors, the sidebar blends in with the application. It's still clearly recognizable as a scrollbar, but it isn't monopolizing the user's focus.

## Examining scrollbars

Before we start splashing colors on the scrollbar, let's learn some terminology!

The scrollbar is made up of at least 2 components: the *thumb* and the *track*:

![Annotated scrollbar](../../images/10_little_big_details_37_02_annotated_scrollbar.svg)

Every operating system has its own scrollbar, and this scrollbar will be used for just about all applications. This means that scrollbars aren't usually browser-specific, they're OS-specific.

Here are the current scrollbars for macOS and Windows:

macOS

![scrollbar across macOS browsers](../../images/10_little_big_details_37_03_scrollbar_across_macos_browsers.png)

Windows

![scrollbar across Windows 10 browsers](../../images/10_little_big_details_37_04_scrollbar_across_windows_10_browsers.png)

There is no universal standard when it comes to scrollbar thickness. Historically, they've hovered between 12px and 17px wide, but we shouldn't make any assumptions about their width.

Scrolling on mobile devices is a bit different. On mobile, there is no visible scrollbar. When you drag the screen, a thumb appears along the right edge, to provide context for where you are on the page.

As we've discussed in the [overflow lesson](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/14-overflow), macOS will mimic this "mobile-style" floating scrollbar if you're using a supported peripheral, something like a trackpad or magic mouse:

## Changing colors

The CSS specification does provide a nifty CSS property to tweak scrollbar colors:

```css
body {
  scrollbar-color: color1 color2;
}
```

`scrollbar-color` accepts two color values. The first color is for the thumb, the second color for the track.

Unfortunately, these properties are only supported in Firefox at the moment. For all other browsers, we'll need to rely on legacy vendor-prefixed alternatives.

They work a bit differently. Instead of a unique property, we'll use the familiar `background-color` property, but apply it on global pseudo-elements:

```css
::-webkit-scrollbar {
  /* Track color */
  background-color: color2;
}

::-webkit-scrollbar-thumb {
  /* Thumb color */
  background-color: color1;
}
```

By combining both sets of styles, we achieve [fantastic browser support](https://caniuse.com/css-scrollbar). IE is missing, but surely that isn't a problem for a nice-to-have thing like scrollbar colors.

We can assemble them both into a complete working demo:

```html
html {
  --color-thumb: red;
  --color-track: white;

  /* Official styles (Firefox) */
  scrollbar-color:
    var(--color-thumb)
    var(--color-track);
  scrollbar-width: thin;
}

/* Vendor prefix for other browsers */
::-webkit-scrollbar {
  background-color: var(--color-track);
}
::-webkit-scrollbar-thumb {
  background-color: var(--color-thumb);
}

body {
  padding: 24px;
  background: white;
}
p {
  line-height: 1.5;
  margin-bottom: 24px;
}
```

On Firefox, the end result is a native-looking scrollbar with new colors. But on other browsers, we wind up with a bit of a different result:

Firefox

![The above playground, captured on Firefox](../../images/10_little_big_details_37_05_the_above_playground_captured_on_firefox.png)

Chrome

![The above playground, captured on Chrome](../../images/10_little_big_details_37_06_the_above_playground_captured_on_chrome.png)

Why is the non-Firefox scrollbar so clunky and 8-bit? Well, by specifying a custom color, we reset all of its native properties. It's like how operating systems come with their own button styles, ones that disappear when you tweak the border or background.

Here's the good news, though: many CSS properties can be used inside the `-webkit-scrollbar` pseudo-elements!

By using `border` and `border-radius`, we can create something that looks roughly the same across all browsers:

```html
html {
  --background: hsl(210deg, 15%, 6.25%);
  --text: hsl(210deg, 10%, 90%);
  --gray-300: hsl(210deg, 10%, 40%);
  --gray-500: hsl(210deg, 8%, 50%);

  /* Official styles (Firefox) */
  scrollbar-color:
    var(--gray-300)
    var(--background);
  scrollbar-width: thin;
}

::-webkit-scrollbar {
  width: 10px;
  background-color: var(--background);
}
::-webkit-scrollbar-thumb {
  border-radius: 1000px;
  background-color: var(--gray-300);
  border: 2px solid var(--background);
}
/*
  Little bonus: on non-Firefox browsers,
  the thumb will light up on hover!
*/
::-webkit-scrollbar-thumb:hover {
  background-color: var(--gray-500);
}

body {
  padding: 24px;
  background: var(--background);
  color: var(--text);
}
p {
  line-height: 1.5;
  margin-bottom: 24px;
}
```

We can't use `padding` to increase the space around the thumb, but we can fake it with a border that matches the track color.

A `:hover` pseudoselector allows us to brighten the color on mouse-over.

## Mobile scrollbar styles

In my experimentation, we can't tweak the scrollbar styles on iOS. Even though the properties are supported in iOS safari, they appear to have no effect.

In Android, the scrollbar styles work as you'd expect.

But that begs the question: *should* we style mobile scrollbars?

On mobile devices, the scrollbar doesn't take up any space; the thumb floats above the content. And it's fairly inobtrusive. If our goal is to create a well-blended scrollbar, our custom CSS might do more harm than good!

Therefore, I wrap my scrollbar styles in a media query:

```css
@media (pointer: fine) {
  html {
    scrollbar-color: /* ... */;
  }

  ::-webkit-scrollbar {
    /* ... */
  }
  ::-webkit-scrollbar-thumb {
    /* ... */
  }
}
```

Unfortunately, there is no "mobile devices only" media query. I think the best option is to use `pointer: fine`, even though it’s not perfect; it means our scrollbar styles won’t be applied for folks who use a computer without a mouse/trackpad, for example. But given that the custom scrollbar styles are a cosmetic enhancement, I don’t think we need 100% accuracy here.

Previous versions of this lesson used `min-device-width`, which has since been deprecated, and `min-width`, which isn’t as accurate as `pointer: fine`. Thanks to Discord user Darmovys for the suggestion!
