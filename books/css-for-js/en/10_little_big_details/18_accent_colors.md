# Accent Colors

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/04.03-accent-colors

## (Optional lesson)

When styling certain types of UI (eg. checkboxes, radio buttons, sliders), we've typically had two choices:

- Use the browser defaults pretty much as-is
- Rebuilt the element from scratch, using more-flexible tags like
  
  <button>
  
  .

Often, designers will push for custom elements, because the browser defaults clash with the designs.

Fortunately, an upcoming addition to the CSS language is going to give us a third choice: **accent colors.**

With the `accent-color` property, we'll be able to change the colors used in a handful of HTML elements:

![A set of UI elements with a pink accent color](../../images/10_little_big_details_18_01_a_set_of_ui_elements_with_a_pink_accent_color.png)

In the image above, [courtesy of Adam Argyle and Joey Arhar](https://web.dev/accent-color/), we see how setting `accent-color: hotpink` changes a handful of form controls.

The specific appearance of form controls will vary by browser and operating system. The specification shows how accent-color affects [radio buttons across platforms](https://www.w3.org/TR/css-ui-4/#widget-accent)

![A table showing radio buttons across platforms. Taken from the linked CSS Specification](../../images/10_little_big_details_18_02_a_table_showing_radio_buttons_across_platforms_taken_from_the_linked_css_specifi.png)

In terms of browser support, this property has been [supported in all major browsers](https://caniuse.com/mdn-css_properties_accent-color) since March 2022!
