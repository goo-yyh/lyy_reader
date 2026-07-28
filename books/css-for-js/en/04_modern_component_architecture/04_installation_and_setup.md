# Installation and Setup

Source: https://courses.joshwcomeau.com/css-for-js/03-components/04-setup

## (Optional lesson)

styled-components is a specialized tool, and there are some things we can do to improve our experience writing it. This article covers how to get it installed and running, and how to optimize the developer experience!

To be clear, the stuff covered in this lesson is useful if you want to use styled-components in your own projects. *This information isn't necessary for completing the exercises and workshops in this course.*

## Installation

styled-components is an [NPM package](https://www.npmjs.com/package/styled-components). You can install it by running:

```bash
npm install styled-components
```

If you're not familiar with NPM, you can read this short guide about [getting set up with Node and React](https://courses.joshwcomeau.com/css-for-js/guides/installing-node-and-react)

## Babel plugin

When you write a styled component, the runtime will transform that component into a CSS class with a randomly generated name, like `.a5gsgpzvq`. As you might imagine, this can be a little frustrating when you're poking around in the elements pane and trying to match an HTML element with its source component.

To make life easier, the styled-components team also released a Babel plugin which picks semantically-meaningful class names in development (the behaviour doesn't change in production, for performance reasons).

![Source code before the plugin: all class names are gibberish, like NGJNT or cUCqLa](../../images/04_modern_component_architecture_04_01_source_code_before_the_plugin_all_class_names_are_gibberish_like_ngjnt_or_cucqla.png)

![Source code after the plugin: all class names are semantically meaningful, like ShoeIndex__Wrapper](../../images/04_modern_component_architecture_04_02_source_code_after_the_plugin_all_class_names_are_semantically_meaningful_like_shoeindex_wrapper.png)

Class names will be structured in the following format: `Filename_componentName-hash`. So if the HTML is `<header class="ShoeIndex__Header-sc-123">`, you can look for the `const Header` inside `ShoeIndex.js`.

If you have access to your project's build tool (eg. Webpack), the plugin can be installed alongside other Babel plugins.

If you use [Create React App](https://github.com/facebook/create-react-app), the build configuration is hidden unless you eject. The styled-components team has you covered, though: you can use the Babel plugin *without ejecting* with this one weird trick.

First, install the plugin as a dev dependency:

```bash
npm install --save-dev babel-plugin-styled-components
```

In your React application, change all imports to match the following:

```jsx
// From this:
import styled from 'styled-components';

// ...to this:
import styled from 'styled-components/macro';
```

By importing from the macro, you get the benefits of the Babel plugin without needing to eject, or fuss with the build configuration.

This works because Create React App supports [Babel macros](https://github.com/kentcdodds/babel-plugin-macros). Other boilerplates/starters might not support it, so this trick may not work by default.

## Editor integrations

styled-components works by using tagged template literals. By default, this means that your styles will be treated like any other string: a solid, lifeless color:

![Screenshot of a code snippet with zero syntax highlighting within the styled-component string](../../images/04_modern_component_architecture_04_03_screenshot_of_a_code_snippet_with_zero_syntax_highlighting_within_the_styled_component_string.png)

Fortunately, editor integrations exist! This means that you can have proper CSS syntax highlighting even when using styled-components:

![Screenshot of a code snippet with zero syntax highlighting within the styled-component string](../../images/04_modern_component_architecture_04_04_screenshot_of_a_code_snippet_with_zero_syntax_highlighting_within_the_styled_component_string.png)

It isn't just syntax-highlighting, either: you also get proper auto-complete, and all the other niceties of working in a modern editor:

![Screenshot of a code snippet with zero syntax highlighting within the styled-component string](../../images/04_modern_component_architecture_04_05_screenshot_of_a_code_snippet_with_zero_syntax_highlighting_within_the_styled_component_string.png)

I personally use VS Code (and can wholeheartedly recommend [the official `vscode-styled-components` plugin](https://marketplace.visualstudio.com/items?itemName=styled-components.vscode-styled-components)!), but integrations exist for most popular IDEs. For the most up-to-date list, check out [the official list of resources](https://styled-components.com/docs/tooling#syntax-highlighting).

## Server-side Rendering

I use styled-components on my blog, [joshwcomeau.com](https://www.joshwcomeau.com/).

Here's something kinda cool: check out what happens when I disable JavaScript, and try to visit it:

Even though I've disabled JS, most of the site still works*. All of the styles still appear!

How is this possible? We learned that styled-components runs *in-browser*, and generates the classes on-the-fly.

styled-components has **server-side rendering support**, which means the initial HTML/CSS is generated beforehand. My blog uses Next.js, which means I can go 1 step further, and do all this work when I build the site.

In a way, this makes it like Sass — I can pre-compile all of the HTML and CSS before I even deploy the site! It's even more powerful, though, because it *also* runs in the browser. I can do dynamic stuff that wouldn't otherwise be possible.

Learning how to integrate styled-components into your SSR process is beyond the scope of this course, and will depend on the meta-framework you’re using.

> styled-components and React Server Components
>
> You may have heard that styled-components is incompatible with React 19 or Next.js. This isn’t entirely true, but there *is* a bit of an issue using styled-components with Next.js.
>
> I describe the issue in this blog post:
>
> - CSS in React Server Components
