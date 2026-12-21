---
layout: post
date: 2026-12-21
title: "I wrote a lot of code in 2026. Blog posts, on the other hand…"
description: "I finished my master's, built a few iOS apps, and figured out what I want to learn in 2027. Marketing scares me a little."
---

Back in February, I wrote a [welcome post](/blog/welcome/) about moving my blog over here and all the things I was going to write about. I went back and read it. I actually told people to “stay tuned.”

So, thanks for hanging in there.

I think I've written more code this year than I have in any other year of my life. Between work and personal projects, it's been a pretty crazy year. I also finished my master's degree, which means I finally have some time to get back into writing.

## Five years of school

I started my master's in computer science at Johns Hopkins in 2022, focusing on AI. I did it part-time while working full-time, and it took me five years. One of the reasons I went back to school was that I wanted to get into AI, and I figured a master's would be a good stepping stone.

Well, it worked. Somewhere in the middle of all that, I got to start working on Semantic Kernel at Microsoft. From there I went on to work on Agent Framework, and now I work on Foundry Agent Service.

It's funny to think about what I had in mind when I applied to the program. The other reason I wanted to get a master's was that my undergrad was in physics, and I didn't have a formal CS background. Nobody at work was telling me I needed one. I think I just had a little bit of FOMO. What did everybody else learn in those four years of computer science that I missed out on?

I learned a lot about what it means to be a good software engineer on the job, especially when I first started at Microsoft. Going back to school forced me to sit down and work through some of the fundamentals I'd always wanted to spend more time on, like how to design an algorithm and figure out how well it scales.

With the AI focus, we also got pretty deep into transformers and some of the more traditional AI algorithms. I found that stuff super interesting. I also don't know that I would've spent nearly as much time on my own thinking about how to make a left turn.

My last class was AI in Robotics. For my final paper, Timing-Aware Trajectory Compression and Driving Decisions at Intersections, I wanted to see if I could get a simulated self-driving car to make better decisions about when to turn left across oncoming traffic.

Say you're sitting in the intersection waiting to turn. In one prediction, the oncoming car gets to you in two seconds. In another, it gets there in five. A few seconds later, it could end up in pretty much the same spot either way. If you're the one making the left turn, though, you care quite a bit about those three seconds.

The model I used came up with 64 possible paths for each car, and the planner only got to see six. So I figured if I picked six that preserved those timing differences, the car would do a better job deciding when to go.

Did it? Well, I could get it to make different decisions. I couldn't show that it made better ones.

The part that reminds me of my day job is picking those six paths. What can you leave out without losing the one detail that might change the decision?

I ran into a version of that question working on Agent Framework at Microsoft. Say one agent spends half an hour tracking down a bug and then hands it off to another agent to fix. Do you pass along the entire conversation? Just a summary? What if the most useful thing in that half hour was the list of things the first agent had already tried and ruled out?

I learned a ton on the job figuring out how to give developers control over those handoffs. Getting to work on problems like that while I was studying the theory in school made me a more well-rounded engineer. For me, the five years were worth it. I'm also really happy to be done.

## I have to give the sidebar some credit

In the time it took me to finish my degree, we got to the point where pretty much anyone could open up a browser and use an LLM. I now have opinions about which model I want to use for a particular coding task and which harness I want to run it in.

Here's the part I really didn't see coming in 2022. I went back to school to get a formal CS education, and by the time I graduated, I was having agents do pretty much all of my coding for me.

I'm still an individual contributor, but some days I feel like my own personal engineering manager. I figure out how to break up the work, decide which agent gets what, and review what comes back. And when I look at a solution and think, “Why are we looping over this entire list every single time?” I'm pretty glad I spent all that time on algorithms.

The biggest change for me this year has been how little time there is between having an idea and getting to play around with a working version of it.

Take frontend work. I don't have a ton of experience there. In the past, if I had an idea for an app, I'd have to factor in how much time I wanted to spend figuring out the frontend just to see if I even liked the idea. Now I can get a prototype up and running pretty quickly and try it out.

The biggest game changer for me has been T3 Code. I was actually a little reluctant to try it. I had my process down with Codex and Claude Code, and I was pretty happy with it.

I can delegate work to different agents across multiple machines now, which is pretty wild. But honestly, just having a sidebar with all my projects and the different threads for each one has made my life so much easier.

I actually did this while updating this site. I had Claude and Gemini weigh in on the layout of the homepage. I didn't like how it went from two columns down to one when you got to the Writing and About sections. They came back with different ideas for what should go next to what. Claude suggested putting About next to Contact. Gemini suggested putting Writing next to About. I went with [the second one](/#blog).

## What I've been building

I've been building iOS apps that I find useful and putting them on the App Store. [RollBloom](https://rollbloom.app), for example, lets you compress large videos on your phone and compare the compressed version with the original before you decide which one to keep. I've also been helping a few friends with their apps.

The one I'm trying to get out the door now is [Dance Mob](https://dancemob.app). It's a dance app that uses AI. I don't think I'm going to change the world with this one. I just think it's fun, and I want to see if other people think so too.

Which brings me to the part I have a much harder time with.

## Getting people to use what I build

Marketing scares me. I know next to nothing about it.

If you asked me how I'd build an iPhone app that does something with AI, I could talk your ear off. If you asked me how I'm going to get Dance Mob in front of people who like to dance, well, that's a much shorter conversation.

That's what I want to spend more time figuring out in 2027. Where do people who'd enjoy an app like Dance Mob go to find new apps? What would I show them in the first few seconds of a video to make them want to try it? And if they did try it, what would make them want to send it to a friend?

I think it'd be fun to write about some of this as I go. I can share what I tried, how many people actually downloaded the app, and whether anyone came back and used it again.

If you've built an app of your own, I'd love to hear how you got your first few users outside of friends and family. [Send me a note](/#contact).

And since I already told you to stay tuned back in February, I'll leave it at that.

Happy New Year from Seoul!
