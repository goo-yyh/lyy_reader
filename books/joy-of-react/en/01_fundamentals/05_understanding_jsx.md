# Understanding JSX

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/02-jsx

In the last lesson, we saw how to create a React element using plain, everyday JavaScript.

In reality, very few developers create elements this way. It's much more common to use a specialized syntax called *JSX*.

Here's that same example, but using JSX instead of JavaScript:

Instead of writing `React.createElement`, we use an HTML-like syntax to create React elements.

**Why do we use JSX?** It might not be obvious from this tiny example, but as our chunk of markup grows, it becomes increasingly clear that JSX is just easier to read.

Remember how I mentioned that React elements can form a tree structure, just like HTML elements? This happens when we set the “children” parameter of a React element to another React element.

In practice, we often wind up with pretty significant tree structures in our React code. Here's an example, using plain JavaScript:

```js
const element = React.createElement(
  "nav",
  { id: "main-nav" },
  React.createElement(
    "ul",
    null,
    React.createElement(
      "li",
      null,
      React.createElement(
        "a",
        { href: "/" },
        "Home"
      )
    ),
    React.createElement(
      "li",
      null,
      React.createElement(
        "a",
        { href: "/archives" },
        "Archives"
      )
    )
  )
);
```

Pretty hard to read, right? Here's that same example in JSX:

```jsx
// In JSX:
const element = (
  <nav id="main-nav">
    <ul>
      <li>
        <a href="/">
          Home
        </a>
      </li>
      <li>
        <a href="/archives">
          Archives
        </a>
      </li>
    </ul>
  </nav>
);
```

For whatever reason, HTML-like syntax is easier for our brains to process. It's nicer to read, and it's nicer to write.

> Why the parentheses?
>
> In the example above, we wrap the JSX in parentheses, like this:
>
> ```jsx
> const element = (
>   <nav id="main-nav">
>     <ul>
>       (List items removed, for brevity)
>     </ul>
>   </nav>
> );
> ```
>
> This is done purely for formatting purposes. It allows us to push the JSX onto the next line.
>

>
> If we wanted to, we could skip the parentheses and keep it "inline", like this:
>
> ```jsx
> const element = <nav id="main-nav">
>   <ul>
>     (List items removed, for brevity)
>   </ul>
> </nav>;
> ```
>
> This is totally valid, but it's a bit harder to read; things don't “line up” as nicely. And so, it's convention in React to push the JSX onto its own line, and to use parentheses to ensure it works correctly.
>
> This is a trick we can use even outside of JSX/React. Parentheses can be used to improve formatting, like this:
>
> ```js
> const friendlyGreeting = (
>   "Totally valid way to format things!"
> );
> ```

## Compiling JSX into JavaScript

If we try to run this JSX code in the browser, we'll get an error. JavaScript engines don't understand JSX, they only understand JavaScript. And so we need to "compile" our code into plain JS.

This is most commonly done as part of a build step, using a tool like Babel; we'll talk much more about this later in the course.

**Here's the important thing to understand for now:** The JSX we write gets converted into `React.createElement`. By the time our code is running in the user's browser, all of the JSX has been zapped out, and we're left with a JS file full of nested `React.createElement` calls.

> “transpiled” vs. “compiled”
>
> The process of converting JSX into browser-friendly JS is sometimes referred to as “transpiling” instead of “compiling”. Are these terms synonyms, or is there a difference?
>
> There *is* a difference, but in my opinion, that difference doesn't really matter. You can treat them as synonyms. In this course, I'll be using "compiling" exclusively.
>
> If you're curious, you can read more about the distinction here:
>

>
> In formal computer-science lingo, "compiling" typically refers to the process of taking human-readable code and transforming it into machine-readable code.
>
> For example, a compiler might take a high-level language like Python and convert it into “machine code”, low-level instructions that appear like gibberish to us:
>
> ```
> // An example of machine code, courtesy of Wikipedia:
>    6      5     5     5     5      6 bits
> [  op  |  rs |  rt |  rd |shamt| funct]  R-type
> [  op  |  rs |  rt | address/immediate]  I-type
> [  op  |        target address        ]  J-type
> ```
>
> The term "transpiling", by contrast, typically refers to taking one high-level language and transforming it into another high-level language. For example, we might "transpile" JavaScript into Python.
>
> So, if we wanted to be really strict and pedantic, which term is more appropriate for the JSX → JS transformation?
>
> Well, it's hard to say! Browsers don't understand JSX, but they do understand JS, and so we're definitely getting "closer to the metal" when we process JSX. We're making it less human-readable and more machine-readable.
>
> On the other hand, most React developers can understand the JS code that the process produces. It's a bit harder to read, but it isn't gibberish. When a Python developer compiles their application into machine code, they absolutely cannot understand the output.
>
> Keep in mind: we're speaking about formal computer-science terminology. For most of us, "compile" isn't defined so precisely. I think when most developers use the term "compile", we're really just talking about transforming code from one form to another.
>
> For that reason, I prefer to use the term "compile". Most of us will understand what we mean by "compiling JSX to JS", and that's the most important thing.

> File extensions and JSX
>
> In the playground above, the file is named `index.js`. Several students have asked: shouldn't the file be named `index.*jsx*`, since it's not a “pure” JS file?
>
> To provide a bit of context: in the early days of React, any file that included JSX had to use the `.jsx` file extension. This was how we told the compiler: “Hey! This file has some JSX in it, and needs to be compiled to JS.”
>
> This turned out to be a bit annoying. It was one more thing to think about, one more bit of friction in the development process. Having to rename a file whenever we add/remove JSX is a bit of a pain!
>
> And so, the rules were loosened. These days, we can include JSX in a `.js` file, and everything will work perfectly*. Compilers assume that any `.js` file can contain JSX.
>
> Now, some developers *prefer* to continue using the `.jsx` extension, to make it clear which files actually contain JSX. And you're absolutely welcome to do this, if you'd like! Either approach is just fine. 👍

## Skipping the React import?

Let's look again at this code snippet:

```jsx
import React from 'react';
import { createRoot } from 'react-dom/client';

const element = (
  <p id="hello">
    Hello World!
  </p>
);

const container = document.querySelector('#root');
const root = createRoot(container);
root.render(element);
```

On the very first line, we're importing `React`, but we aren't actually using it anywhere… Are we? Can we omit it?

In fact, we *are* using the React import! Let's unpack what's going on here.

After we compile away the JSX, we're left with the following code:

```js
import React from 'react';
import { createRoot } from 'react-dom/client';

const element = React.createElement(
  'p',
  { id: 'hello' },
  'Hello World!'
);

const container = document.querySelector('#root');
const root = createRoot(container);
root.render(element);
```

When the JSX is compiled into plain JS, the dependency makes itself clear. That `<p>` tag becomes a `React.createElement` call! It's obfuscated? by the JSX.

In earlier versions of React, you'd get an error if you forgot to include the React import:

Error: React is not defined

This error message produced a lot of confusion for beginners. Most tutorials gloss over how JSX actually works. And so, if you don't understand that `<p>` becomes `React.createElement('p')`, you won't have any idea what this error message is about, or how to fix it. 😬

This was such a common stumbling block for beginners that the React team decided to spend some time seeing how they could improve things. And they came up with a pretty clever solution!

With React 17, the React team introduced a new “JSX transformer”, used by Babel and other compilers. Essentially, it *automatically injects the import* during the build process.

For example, let's suppose we had this code:

```jsx
const element = (
  <p id="hello">
    Hello World!
  </p>
);
```

Using the modern JSX transformer, it will get compiled to:

```jsx
import { jsx as _jsx } from 'react/jsx-runtime';

const element = _jsx(
  'p',
  { id: 'hello' },
  'Hello World!'
);
```

Note that our original code *didn't* include that import statement. It was included automatically by the compiler.

`_jsx` is a fancy optimized version of `React.createElement`. It includes some shortcuts when we use certain React features like Fragments or Portals. Otherwise, it does the exact same thing as `React.createElement`: it creates a React element.

And so, these days, we *don't* have to import React. The JSX compiler will solve this problem for us.

Personally, though, I continue to import React whenever I work with JSX. It's partially that old habits are hard to break, and partially that we still *do* need to import React in order to use many React features, like hooks (covered in depth in Module 2 and Module 3). By always importing React, I know that it'll be there whenever I need it.
