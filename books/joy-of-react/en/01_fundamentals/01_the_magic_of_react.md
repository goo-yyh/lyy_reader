# The Magic of React

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/00-magic-of-react

![React Fundamentals cover](../../images/01_fundamentals_01_cover.png)

In the early 2010s, Facebook had a problem. Thousands of people were complaining about "phantom messages".

Users would see a little 1 notification badge by the "messages" icon, suggesting they had new messages. But when they'd click it, **there wouldn't be anything new**, just the same old messages.

At the time, the UI had 3 separate locations where message state was presented:

![Screenshot of the Facebook UI from 2014, showing a header with a chat icon and a red notification badge, a chat widget at the bottom, and a main view consisting of chat messages](../../images/01_fundamentals_01_01_screenshot_of_the_facebook_ui_from_2014_showing_a_header_with_a_chat_icon_and_a.png)

Users were getting phantom messages because these 3 parts of the UI were powered by separate views, and those views were getting out of sync.

This might seem like a trivial problem to solve, but Facebook is a tremendously complex app, with hundreds of developers across dozens of teams all collaborating, adding new features, moving fast and breaking things. Every week, some new edge-case would crop up, leading to phantom messages. It was like playing whack-a-mole; every time they fixed a bug, a new one would pop up.

The team eventually solved this problem by migrating to an experimental new internal tool: React. This problem, along with so many others, disappeared.

If you're interested in hearing a more-detailed version, this story is told by Jing Chen in a talk, [Rethinking Web App Development at Facebook](https://youtu.be/nYkdrAPrdcw?t=624)*.

---

The truly magical thing about React is that we don't have to worry about keeping our state (held in JavaScript) and our UI (in the DOM?) in sync.

With React, we're describing what we want the UI to be, based on the current application state. React takes those descriptions and makes it real.

I started building with React in 2015. I've had the privilege of working on a number of large React codebases, including Khan Academy, which was one of the first large applications outside of Facebook to migrate to it, and Unsplash, the internet's 250th most popular website*.

I can honestly say that I never want to build dynamic web applications any other way. Once you get comfortable with React, it becomes *such* a powerful tool.

I'm so excited to share the joy of React with you. Let's get started!
