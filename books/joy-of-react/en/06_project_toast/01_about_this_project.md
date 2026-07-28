# About This Project

Source: https://courses.joshwcomeau.com/joy-of-react/project-toast/01-introduction

![Project Toast cover](../../images/06_project_toast_01_cover.png)

In this project, we'll build our very own “Toast” component!

Like so much in front-end development, Toast components are deceptively complex. If we want to build an accessible, production-ready component, we'll need to be really thoughtful about the decisions we make!

This is also a fantastic chance to review what we've learned so far in the course. We'll get to leverage the skills we've been building in every module!

I'm *so* excited about this one. Let's get into it!

## Introduction to the Toast UI component

A toast message is a common UI pattern used to deliver notifications. A toast message pops up, like a piece of toast popping out of a toaster.

Semantically, they're a bit like dialogs/modals, but with 2 big differences:

1. Dialogs should be used when
  
  immediate attention
  
  is required. They generally block the user from what they were doing, trapping focus within the dialog. Toast messages, by contrast, should be used for
  
  non-urgent status updates
  
  . They shouldn't interfere with what the user is doing.
2. Multiple toasts can be present at once. We aren't limited to one at a time.

In our implementation, toasts will stack up in the bottom corner.

## Project format

Like the [“Word Game” project](https://courses.joshwcomeau.com/joy-of-react/project-wordle/01-introduction), you've been given a good chunk of starter code, using Parcel. Over the course of 6 exercises, you'll finish implementing this component, adding new features and refactoring the code.

All of the required CSS has been provided as well (though you should feel free to change or tweak things, if you want!).

Each exercise has a set of hints, as well as a solution video.

### Choose your own adventure

**So, I'll be honest with you:** This is a *hard project*. Unless you have previously worked in a production React codebase, it is *very likely* that you won't be able to complete the last few exercises without some guidance.

**Why would I make the project so difficult?** Because I believe it's the most effective way to learn something new! You learn so much more from struggling and failing than you do from effortless success.

That said, you should never feel stranded! There are three resources that you can take advantage of:

1. I've assembled
  
  several hints per exercise
  
  , designed to give you just enough information to get you “unstuck”.
2. There are
  
  solution videos
  
  that walk you through exactly how I'd solve the problem.
3. You can always ask questions in our
  
  community Discord
  
  !

If you have a good amount of React experience and/or a high tolerance for frustration, I think the most effective approach looks like this:

- Give each exercise a solid attempt.
- If you're not sure where to start, or you get stuck on something, check out the hints.
- If they don't help, watch the solution video.
- If you're still confused, ask questions in Discord.

If you're brand new to React and/or you don't want to feel frustrated, you might prefer a different flow:

- Watch the solution videos
  
  first
  
  , to see how I'd solve the problem. Ask questions in Discord if the solution video doesn't make sense.
- See if you can reproduce my solution, without checking the video.
- Consult the hints if you get stuck, and re-watch the solution video if the hints don't help.

Ultimately, *this course is for you.* There is no right/wrong way to go through this material. The most important thing is that you don't give up on it!

## No third-party components

In this project, we'll build a `Toast` component from scratch. We won't use a pre-built component from an unstyled component library.

This might seem like a curious decision; after all, we just learned about [all these awesome libraries!](https://courses.joshwcomeau.com/joy-of-react/04-component-design/10-unstyled-libraries) Radix Primitives, for example, has a [solid Toast component](https://www.radix-ui.com/docs/primitives/components/toast). Why *wouldn't* we take advantage of these tools, to make our life easier?

**Here's the deal:** I want to help you develop a core set of React skills. Libraries are great, but I don't want you to become *overly dependent* on them.

There will be times where you won't be able to rely on a library. Maybe you have a specialized use case that isn't covered by any of them. Or, maybe the library you depend on becomes unmaintained, and grows incompatible with newer versions of React (this is happening with Reach UI *right now!*).

**Ideally, we shouldn't depend on any component we couldn't build ourselves.** I use a handful of helpful third-party components, but if they disappeared tomorrow, I could build them myself. It would be inconvenient, but it wouldn't be catastrophic. And so this project is a great opportunity for us to build those foundational skills, to practice what we've been learning throughout all 4 modules of this course.
