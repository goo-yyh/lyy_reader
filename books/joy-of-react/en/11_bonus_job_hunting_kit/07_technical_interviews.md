# Technical Interviews

Source: https://courses.joshwcomeau.com/joy-of-react/bonus-job-hunting-kit/04-technical-interviews

Video Summary

Perhaps the most stressful part of the job-hunting process is the technical interview. Typically, this involves meeting with one of the developers at the company, while they give you a technical challenge to solve live, in front of them.

A while ago, I had an epiphany about technical interviews that actually made them less stressful for me, and helped me understand what companies are actually looking for in these interviews. It's a bit counter-intuitive.

It'll be easier to understand with an example. Suppose you sit down with your interviewer and they give you a problem like this:

```js
Define a function that takes an integer argument and returns a logical value true or false depending on if the integer is a prime.

Per Wikipedia, a prime number ( or a prime ) is a natural number greater than 1 that has no positive divisors other than 1 and itself.

Requirements
• You can assume you will be given an integer input.
• You can not assume that the integer will be only positive. You may be given negative numbers as well ( or 0 ).
• NOTE on performance: There are no fancy optimizations required, but still the most trivial solutions might time out. Numbers go up to 2^31 ( or similar, depending on language ). Looping all the way up to n, or n/2, will be too slow.
```

Essentially, you have to write a function that calculates whether a given number is prime or not.

Suppose you had just written a blog post about prime numbers, as a follow-up to the Modulo Operator post from the final project. In that case, you'll likely ace this interview, solving the problem without breaking a sweat. You've encountered this problem recently, so you know how to solve it.

On the other hand, suppose you hadn't done this. Suppose you have the exact same set of skills and experience, but with one small difference: you've never worked with prime numbers before.

Well, in *that* case, you'd probably struggle to solve this problem, especially with the time pressure, and all the nerves and performance anxiety that comes with technical interviews. You might not be able to finish writing the function.

Whether you can solve any particular programming problem is a weak signal about your programming ability. There's a huge element of randomness, based on the sorts of problems you've run into recently. It's a lottery.

There's a much stronger signal that interviewers can use instead. They can examine your thought process. What sorts of things did you try? What troubleshooting and problem-solving skills did you display? How did you navigate the situation?

I learned this first-hand in my interview with Glitch. I left their technical interview feeling like I had *bombed* it. I forget exactly what they asked me, but it was some sort of “Data Structures & Algorithms” question.

I tried a bunch of stuff, but nothing worked. I hit one dead end after another. The time ran out, and I felt like I was no closer to solving the problem than I was at the beginning. I expected never to hear from them again, but a few days later, they made me an offer.

My takeaway from this was that it doesn't really matter whether you solve the challenge or not; that's really more about random chance. The much-more-important thing is that you're able to showcase your problem-solving skills. Let's face it: as developers, we're *constantly* running into problems that we don't know how to solve, and probably *can't* solve in 20 or 30 minutes.

And, at least for myself, I actually found this pretty comforting. I'm not expected to know *everything*, how to solve every single problem in the universe. That's an unrealistic expectation. But even if I fail the challenge, I can still pass the interview. Technical interviews are still stressful, but this realization took them down from a 9/10 to an 8/10.

Unfortunately, there are still some companies that haven't gotten the memo, and still treat interviews as a pass/fail check based on whether the problem is solved. These companies are undoubtedly having worse hiring outcomes, though, and so I expect this oldschool way of thinking will get rarer and rarer.

Given all of this, I want to share the #1 mistake I see developers make in technical interviews. *So* many developers will sit quietly, staring at the problem. Their mind is racing, working through the problem, but they're completely silent. This isn't helpful! **We want to think out loud, so that our interviewer can get a glimpse into our thought process!**

In the lessons that follow, I've created a series of technical interview challenges. To really get the most out of them, I think you should treat them as if they were real. Pretend that you have an interviewer sitting next to you, and share your thought process with them. Speak out loud (if you can do so without disturbing people around you). This is a bit of a skill, and like any other skill, it requires practice.

I really do think this is the best thing you can do to prepare for technical interviews.

Good luck, and have fun!

> Video skipped.
