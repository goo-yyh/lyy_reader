# Font Optimization

Source: https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/10-font-optimization

Font optimization is a *huge* topic, and one well beyond the scope of this course.

I'll link to some resources at the bottom of this article, but for our purposes, I'm gonna suggest that we let Google do all the hard work for us.

A little-known fact about Google Fonts is that they come *heavily* optimized. Let's look at an example.

Inter is a critically-acclaimed sans-serif font. It's free and open-source. When you download it from its [official website](https://rsms.me/inter/), each `.woff2` font file ranges from 99kb to 151kb. When I added 3 font weights to a sample product, it downloaded 427kb worth of fonts.

When I load the same 3 font weights through Google Fonts, it squeezes them all into 1 file* that was only 37kb. A savings of over 90%!

In this video, we'll show how this is possible, and how we can self-host Google's optimized versions of fonts.

> Video skipped.

In addition to the method shown in this video, Discord member tris shared a helpful tool, [google-webfonts-helper](https://gwfh.mranftl.com/fonts). It allows you to quickly download optimized fonts from Google Fonts. It seems quite a bit more convenient, though there is a caveat: it doesn't support variable fonts.

> Font optimization
>
> If we can reduce the filesize of each font file, we can increase our expressiveness without harming performance.
>
> For example, if your app only includes a single language like English, you can remove glyphs that only appear in other languages, like `é` or `ç`. This can drastically reduce the size of a font file.
>
> Font optimization is beyond the scope of this course, but here are some resources to get you started:
>
> - Using Glyphhanger to optimize font files
>
>   , by Sara Soueidan
> - Reduce Web Font Size
>
>   , a guide from Google's web.dev.
