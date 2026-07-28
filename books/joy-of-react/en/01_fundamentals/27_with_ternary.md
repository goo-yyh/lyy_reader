# With Ternary

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/07.03-ternary

The `&&` operator allows us to conditionally render something if a condition is met. But what if we want to render something *else* if the condition *isn't* met?

For example, suppose we're building an admin dashboard. If the user is logged in, we want to render the charts and tables and everything. If they're *not* logged in, we want to render a short message asking them to log in.

We *could* use two `&&` operators, like this:

```jsx
function App({ user }) {
  const isLoggedIn = !!user;

  return (
    <>
      {isLoggedIn && <AdminDashboard />}
      {!isLoggedIn && <p>Please login first</p>}
    </>
  );
}
```

This works, but it's a bit clunky. Fortunately, we can use the **ternary operator** to help us out.

Here's what it looks like:

```jsx
function App({ user }) {
  const isLoggedIn = !!user;

  return (
    <>
      {isLoggedIn
        ? <AdminDashboard />
        : <p>Please login first</p>}
    </>
  );
}
```

The ternary operator isn't new; it's been a part of the JavaScript language since Internet Explorer 3 launched in 1996! But for a long time, it was a pretty obscure language feature.

It's particularly useful in a React context because it allows us to embed if/else logic within our JSX. Because the ternary operator is an *operator* instead of a *statement*, it can be used inside JavaScript expressions.

A ternary operator consists of three parts:

```
condition ? firstExpression : secondExpression
```

If `condition` is truthy, the first expression will be the one that gets evaluated. If it's falsy, the second expression will be evaluated instead.

> Short circuiting
>
> Quick question: what do you think will happen when the following code runs?
>
> ```jsx
> console.log('condition')
>   ? console.log('first condition')
>   : console.log('second condition');
> ```
>
> Which log(s) will fire? And in what order?
>
> Give it some thought, and then expand this section to show the answer:
>

>
> ```
> condition
> second condition
> ```
>
> First, the condition needs to be evaluated, so that we know which "branch" to follow. All `console.log` expressions evaluate to `undefined`, which is a falsy value, and so the "second condition" branch is followed.
>
> The interesting thing here is that the code in that first branch *is never executed*. We'll never see "first condition" in our console.
>
> The `&&` operator works in much the same way:
>
> ```jsx
> false && console.log('I will never run!');
> // Nothing is logged
> ```
>
> When the evaluator sees that the left-hand value is falsy, it "short-circuits" and ignores everything that comes afterwards.
>
> In other words, it's safe to do something like this:
>
> ```jsx
> const networkRequest = isLoggedIn && fetch('/user/login-details');
> ```
>
> The `fetch()` call will only execute if `isLoggedIn` is true. So we don't have to worry about "wasted" network requests.
