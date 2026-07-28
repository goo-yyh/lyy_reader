# Next's Metadata API

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/05-metadata

Video Summary

All of the projects we've seen so far are missing one pretty important thing: **a title!**

![Screenshot of the previous exercise, showing a Chrome window with a nameless tab](../../images/08_full_stack_react_18_01_screenshot_of_the_previous_exercise_showing_a_chrome_window_with_a_nameless_tab.png)

This happens because we haven't included a `<title>` in the `<head>` of our document.

One way to fix this is to include it in our `layout.js`. After all, React owns the *entire* DOM when we work with Next!

```jsx
function FlashMsgLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>Inline title</title>
      </head>
      <body>
        <ToastProvider>
          {children}
          <ToastShelf />
        </ToastProvider>
      </body>
    </html>
  );
}
```

This is a perfectly viable solution, but there's a more conventional way to do this in Next: the *Metadata API*.

Here's how it works: from any `layout.js` or `page.js` component, we can export a JS object that contains information about the page's metadata:

```jsx
export const metadata = {
  title: 'Metadata Title',
};

function FlashMsgLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ToastProvider>
          {children}
          <ToastShelf />
        </ToastProvider>
      </body>
    </html>
  );
}
```

The `metadata` object can include lots of stuff: the page title, descriptions and other metadata for search engines, OpenGraph images, favicons… That said, I mostly use it for filling in text-based tags; as part of the Metadata API, things like favicons and OG images will automatically be included if we add those images to the `/app` directory.

When Next renders this page, it'll notice that we've exported a `metadata` object, and use it to automatically create and inject a `<title>` into the `<head>` of the document.

We can export `metadata` objects from multiple files: `metadata` in a `page.js` will be merged with the metadata in `layout.js`, allowing us to set a default value in the layout, and to overwrite it as-necessary in particular pages.

This will work in most cases, but every now and then, you'll hit a situation which requires a bit more control.

Earlier, we built the world's most boring social network. I think it'd be nice if the `<title>` was specific to the current profile. That's the way it works on Twitter!

For example, when we're visiting María's profile, we should see her name in the title:

![Screenshot of the social network, showing Maria's profile, with the title “María José Ramirez’s profile”](../../images/08_full_stack_react_18_02_screenshot_of_the_social_network_showing_maria_s_profile_with_the_title_maria_jo.png)

This is tricky, because the exact value will depend on the dynamic segment. We don't have access to that outside the Page component!

Fortunately, Next has an escape hatch for this exact situation. Instead of exporting a static `metadata` object, we can export a dynamic `generateMetadata` function.

Here's what it looks like:

```js
export async function generateMetadata({ params }) {
  const profile = await getProfileInfo(params.profileId);

  return {
    title: `${profile.name}’s profile`,
  };
}
```

When Next renders this page, it notices we've exported this function. It then invokes this function with the same arguments it passed to our component!

We return a Metadata object, the same type of object we had been exporting before. Except now, it'll be dynamically recalculated based on the route params!

In cases like this, the `generateMetadata` function is an absolute lifesaver. 💯

> Video skipped.

> Next 15 update
>
> In Next 15, params need to be `await`-ed. This is true within the `generateMetadata` function as well:
>
> ```jsx
> export async function generateMetadata({ params }) {
>   const { userId } = await params;
>
>   const user = await db.getUser(params.userId);
>
>   return {
>     title: `${user.name}’s profile`,
>   };
> }
> ```

You can learn much more about the Metadata API [in the Next docs](https://nextjs.org/docs/app/building-your-application/optimizing/metadata).

> Duplicated work?
>
> With the solution we've wound up with, you might've noticed that we're doing the same chunk of work twice:
>
> ```jsx
> export async function generateMetadata({ params }) {
>   const { profileId } = await params;
>
>   const profile = await getProfileInfo(profileId);
>
>   return {
>     title: `${profile.name}’s profile`,
>   };
> }
>
> async function ProfilePage({ params, searchParams }) {
>   const { profileId } = await params;
>
>   const profile = await getProfileInfo(profileId);
>
>   // ✂️ Content removed for brevity
> }
> ```
>
> Whenever someone visits this page, we wind up fetching their data two separate times!
>
> To improve performance, we can take advantage of the React Cache API. We'll learn more about this [later in this module](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/08-react-cache).
