# Vendor Prefixes

Source: https://courses.joshwcomeau.com/css-for-js/03-components/09.01-vendor-prefixes

Back in the day, it was common for bleeding-edge CSS properties/values to be released with a vendor prefix. For example, in the early days of Flexbox, we had to write:

```css
.flex-wrapper {
  /* Supported in Safari and other webkit browsers: */
  display: -webkit-flex;
  /* Supported in Internet Explorer: */
  display: -ms-flexbox;
  /* Supported in all other browsers: */
  display: flex;
}
```

This was a major pain in the butt, and so we built tools that would solve this problem for us. CSS preprocessors like Sass would add these duplicate declarations automatically for us. We’d write `display: flex`, and the tool would generate the rest.

styled-components uses a preprocessor called Stylis under the hood, and stylis also generates these vendor prefixes for us. So, this isn’t something we’ve historically had to deal with.

**However, starting in styled-components v6, vendor prefixes are disabled by default.**

I can understand their reasoning. These days, vendor prefixes are much less common; it’s been many years since a new CSS feature was released with any sort of vendor prefix. This is a thing of the past. And we can trim our bundles down a bit by excluding these mostly-unnecessary prefixes.

Unfortunately, there are still some properties that require vendor prefixes to work correctly. For example, the [backdrop-filter property](https://courses.joshwcomeau.com/css-for-js/09-little-big-details/01.03-backdrop-filters) (Discussed in Module 9) drops from 97% support all the way down to 85% support when we exclude the vendor prefix.

Ideally, we’d be able to select *which* vendor prefixes to opt into, but Stylis doesn’t offer any sort of granularity, it’s an all-or-nothing kind of thing. Personally, I think it’s still worth including vendor prefixes.

Here’s how we can opt into vendor prefixes:

```jsx
import { StyleSheetManager } from 'styled-components';

function App() {
  return (
    <StyleSheetManager enableVendorPrefixes>
      {/* Entire application here */}
    </StyleSheetManager>
  );
}
```

This tag should wrap around our entire application, like other context providers.

This change has been made for all playgrounds on this course platform, so you don’t have to worry about vendor prefixes here.
