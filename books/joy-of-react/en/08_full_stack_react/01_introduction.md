# Introduction

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/00-introduction

![Full Stack React cover](../../images/08_full_stack_react_01_cover.png)

So far in this course, we've been dealing with React exclusively on the client. In this module, we're going to look at building *full-stack* web apps with React.

This is a particularly exciting time to be learning about this stuff. The React team has been quietly working for *years* on a number of advanced full-stack features (eg. Suspense, React Server Components), and they're *finally* ready to use.

As I write this in the summer of 2023, there's only one way to take advantage of all the new stuff, and that's to use *Next.js*.

[Next.js](https://nextjs.org/) (or simply Next, as it's often called) is a full-stack React meta-framework created and maintained by [Vercel](https://vercel.com/). It was originally released in 2016, and pioneered a lot of things that have since become common in meta-frameworks, like file-based routing.

Over the past couple of years, as the React team has been reimagining how React could work in a full-stack context, Vercel has decided to become an active participant in the process. They essentially rebuilt Next from the ground up, to be based around the next-gen React features. They've even hired several React core team members, like [Andrew Clark](https://twitter.com/acdlite) and [Sebastian Markbåge](https://twitter.com/sebmarkbage).

As a result, Next.js is currently the most modern React meta-framework. Using Next is like getting a glimpse into the future of React. And I have to say, it's pretty amazing. 😮

**All of that said, this isn't a Next.js course.** For the most part, we're going to focus on the core React features, and use Next as the “setting”, the environment in which we access those features. Ultimately, you'll still learn how to build a full-stack application using Next, but we won't cover *everything* that Next has to offer.

Right now, Next.js is the only game in town that supports modern React features, but it won't stay that way forever. Other meta-frameworks will catch up, and brand-new ones (like [Waku](https://waku.gg/)) will pop up. I want the skills you learn in this module to be transferrable!

I'm *exceptionally* excited to show you this stuff. So many new doors open when we can introduce a server into the mix. And you'll be learning the most bleeding-edge version of all this stuff; very few React developers understand what you'll understand by the end of this module. 😄

> What if I don't use a full-stack meta-framework?
>
> There are many production React applications in the world that *don't* use Next.js, or any other full-stack meta-frameworks. Maybe you work at a company that maintains a client-side React application. You might be wondering: **Will anything in this module be relevant for me?**
>
> I think you'll still get a lot out of this module!
>
> The most direct benefit is that you'll learn more about how React works. This module continues the work we've been doing throughout this course to understand React at a deeper level. Many of the bleeding-edge features we'll be discussing can still be used in a client-side rendering context. Suspense, for example, started off as a client-side feature.
>
> Now, to be clear, this module will be *most* beneficial for folks who work with Next.js, or another full-stack meta-framework. But I still think there's a lot of benefit for those who maintain client-side React apps.
>
> And honestly, once you see all of the benefits we get from all the new stuff, you might be tempted to migrate!

> Next 15
>
> Since releasing this course, Next has gone from version 14 to 15. This release is mostly about matching React 19, but there are a couple of breaking changes that we’ll bump into in this module.
>
> I’ve updated all of the associated projects to use Next 15 / React 19 and tweaked all of the solutions, but I haven’t re-filmed any of the videos. When something in a video is outdated, I’ve put a note below that contains the correction.
