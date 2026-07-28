# Images

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/13-images

Like so many things in CSS / the web, images are deceptively complex.

It's (relatively) easy to get started with images. Throw a url in an `<img>` tag, and it displays! And yet, there is so much complexity under the surface.

Working with images in CSS has changed a lot over the past few years. We've gotten some new tools to make it easier, and some other new tools that make it more complex, but better for our users.

Over the next few lessons, we'll dig into the intricacies of image rendering and layout. Before we get ahead of ourselves, though, let's go over the fundamentals.

## About the img tag

The `img` HTML tag has two required attributes:

- src
- alt

`alt` is a property that allows you to specify "alternative text". It's meant to serve as a description of what the image contains.

You've probably heard that alt text is important. It provides critical context to folks who aren't able to see the images, whether because of a visual disability or because of a faulty network connection.

Not all images require alternative text. If the image is purely decorative and has no semantic value, you can specify `alt=""` to indicate that screen readers can ignore it.

How do we know if an image is semantically valuable? I try and imagine what the user experience would be like if the image failed to load. If I don't know what's depicted in the image, would it make the product harder to use? If so, it definitely requires alt text.

In some cases, an image isn't critical to the user experience, but it still provides value. For example, Wikipedia articles include relevant photos. While the article still makes sense without these photos, they provide valuable context, and should be described with alt text.

If you're not sure if an image qualifies as decorative or not, it's best to err on the safe side, and add alt text. Folks using screen readers can easily skip past images, so don't worry about "polluting" the experience for them!

Eric Bailey writes about how to judge if an image is decorative in the blog post “[Your Image Is Probably Not Decorative](https://www.smashingmagazine.com/2021/06/img-alt-attribute-alternate-description-decorative/)”.

### Writing effective alt text

There is a lot of confusion around how to write effective alternative text.

The goal with alternative text should be to convey the *semantic meaning* of the image to the user.

Let's look at an example. Suppose we're building an analytics dashboard called *Octo Analytics*. Here's a mockup I found online ([source](https://dribbble.com/shots/15298655-Vanti)):

![Screenshot of a web application dashboard with a company logo in the top left](../../images/07_typography_and_media_13_01_screenshot_of_a_web_application_dashboard_with_a_company_logo_in_the_top_left.png)

Like many sites, the company logo is in the top-left corner. Let's assume that it links to the product's homepage.

What should the alt text be, for this green corner logo?

Many developers will describe the image as they see it, something like “Abstract green octopus illustration”. This *seems* to make sense, but it isn't actually very helpful for real users. What is the *purpose* of this green octopus? What happens if I click on it?

As sighted users, we can infer a lot of meaning from the visual context. An image in the top-left corner of the page is usually a logo, and it usually links back to the homepage.

If we can't see the layout of the page, though, we don't have that context*. So we need to provide it in the alt text.

Here's what I'd set it to:

```html
<img
  alt="Octo Analytics logo - Home"
  src="/logo.png"
/>
```

We're letting the user know that it's a logo, and that it leads to the homepage. It's the same context that sighted users take for granted.

Interestingly, this means that the exact same image might have *totally* different alt text depending on the circumstances. The alt text depends on the context the image is used in, not just the contents of the image.

**One more thing:** Alt text should *not* include additional contextual information. For example, here's what you *shouldn't* do:

```html
<img
  src="/landscape.jpg"
  alt="Painting of a beautiful landscape. Artist: C. Essess"
/>
```

Instead, the attribution should go in a `<figcaption>` below the image:

```html
<figure>
  <img
    src="/landscape.jpg"
    alt="Painting of a beautiful landscape."
  />
  <figcaption>
    Artist: C. Essess
  </figcaption>
</figure>
```

Here are the best resources I've found for learning more about writing effective alt text:

- How To Design Great Alt Text
  
  by Deque
- Alternative Text
  
  by WebAIM

> Contradictory guidance
>
> The two guides linked above, from Deque and WebAIM, are slightly contradictory in places.
>
> For example, Deque recommends company logo images should have the word "logo", as well as some additional context about where the link goes (eg. "Octo Analytics logo - Home"). WebAIM says that the company name alone is sufficient ("Octo Analytics").
>
> Which one of these options is better? Well, it's subjective. On the one hand, WebAIM's suggestion is more terse, saving the user from an unnecessarily-long description. On the other hand, Deque's option is clearer, and the extra bit of information will be helpful for some people / in some contexts.
>
> Here's my personal view: it doesn't really matter which option you go with. Either way, you're doing better than 95% of the sites on the internet.
>
> The important thing is that you're writing alt text with the right goal in mind. You're not simply describing images for people who can't see them. You're trying to provide the context needed so that people can navigate and use your website / web application.

## img vs. background-image

In addition to the `<img>` tag, there's another common way to use images on the web: as a background image, through the `background-image` CSS declaration.

The `background-image` property is meant to be used for, well, backgrounds! For example, the old "Space Jam" website has a twinkly star background texture:

![Screenshot of an old website, showing a number of icons and a starry background](../../images/07_typography_and_media_13_02_screenshot_of_an_old_website_showing_a_number_of_icons_and_a_starry_background.jpg)

I would definitely use `background-image` in this case, because it functions as a wallpaper, something meant to be hung behind the content, for a purely aesthetic purpose.

It's important to use an `img` tag for semantically-meaningful images, because background images can't be given alt text.

A mistake developers often make is to use `background-image` on a semantically-relevant image because they need to take advantage of related CSS properties like `background-size` and `background-position`.

Thankfully, modern CSS has our back. In the next lesson, we'll learn how to control image rendering.
