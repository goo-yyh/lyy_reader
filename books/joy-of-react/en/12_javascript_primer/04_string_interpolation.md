# String Interpolation

Source: https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/03-string-interpolation

In earlier versions of JavaScript, if we wanted to dynamically create strings, we needed to use the addition operator (`+`):

```js
const userName = 'Mai';
const dynamicString = 'hello ' + userName + '!';
```

This works alright, but it feels pretty clunky at times, and can lead to bugs (eg. forgetting the space in `Hello`).

Modern JavaScript allows us to embed variables and other expressions right inside strings:

```js
const dynamicString = `hello ${userName}!`;
```

In order to use string interpolation, we need to use backticks (```). If you're using a standard QWERTY North American keyboard, the key is found in the top-left corner, above “Tab”. It shares a key with the tilde (`~`) character.

Strings created with backticks are known as “template strings”. For the most part, they function just like any other string, but they have this one super-power: they can embed dynamic segments.

We create a dynamic segment within our string by writing `${}`. Anything placed between the squiggly brackets will be evaluated as a JavaScript [expression](https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/02-statements-vs-expressions).

This means that we can do fancy things like this:

```js
const age = 7;
console.log(`Next year, you'll be ${age + 1} years old.`);
```

This creates the string “Next year, you'll be 8 years old.”.

> Why backticks?
>
> You might be wondering: wouldn't it be simpler if we could do string interpolation in *all* strings, regardless of whether they used single quotes, double quotes, or backticks? Why do we need to use this funky ``` character in order to do string interpolation?
>
> The problem is **backwards compatibility.**
>
> The folks who work on web standards really try not to change anything that can break older websites. In earlier versions of JavaScript, the backtick couldn't be used as a string, and so all older websites used either single or double quotes.
>
> Because backticks were unused for strings, they were able to dedicate this new string character as the way to do string interpolation. That way, developers can "opt in" to this new behaviour by using backticks, without breaking older websites that might, coincidentally, use `${}` within their strings without intending to interpolate anything.
