---
title: "AI for Coding Just Crossed the Threshold. Why You, a Non-Techie CEO, Should Care."
date: 2026-02-21
tags:
  - ai
  - software-engineering
  - leadership
toc: true
toc_label: "Contents"
toc_icon: "list"
---

*Note: I originally sent a version of this to several founders in our portfolio who run tech or tech-adjacent companies. A few of them told me I should publish it, so here it is, lightly edited for a wider audience.*

---

Coding is my first love. I love writing code. I do it for fun, I do it over the weekend, and of course, I've been fortunate enough to have spent the first twenty years of my career doing it professionally. A decade of that was at Goldman Sachs and Morgan Stanley building derivatives platforms, building systems where a bug doesn't annoy users... it enrages them because it costs us a lot of money really, really quickly. After that, I was the Group CTO of Traveloka for ~4 years, managing roughly 1,300 engineers at peak.

So, out of love, and, to be totally honest, out of fear looking at the trajectory of AI, I've been trying out pretty much all the AI tools and harnesses out there. My monthly AI subscription bill is embarrassing.

Now, I know what you're thinking. "Oh great, yet another AI hype piece." Trust me, I've been that guy rolling his eyes at all these hype cycles for the past few years. And for years, my honest assessment was: interesting, but not there yet.

But in the last couple of months, the tools got really, really good. To the point that I think we have a narrow window right now where the cost of learning is low, but the cost of waiting is about to get very high. If your competitors figure this out before you do, you may never catch up with them again.

And that's why I'm writing to you today.

## The Biggest Skeptics Are Converting

If it's an AI company saying this, I wouldn't even bat an eye. But if a staunch techie skeptic is saying it, there is something there worth digging into.

**Andrej Karpathy** (founding team of OpenAI, former AI Director at Tesla, Stanford PhD) summarized AI coding tools as overhyped [on the Dwarkesh Patel podcast](https://www.dwarkesh.com/p/andrej-karpathy) in October 2025. His exact words: the models are "not there" and the industry is "trying to pretend like this is amazing, and it's not. It's slop."

Two months later, on December 27, he [posted](https://x.com/karpathy/status/2004607146781278521) what became one of the most-shared developer tweets of the year:

> "I've never felt this much behind as a programmer. The profession is being dramatically refactored as the bits contributed by the programmer are increasingly sparse and between. I have a sense that I could be 10X more powerful if I just properly string together what has become available over the last ~year."

Then in late January, he [shared field notes](https://x.com/karpathy/status/2015883857489522876) from weeks of heavy AI coding use. He'd gone from 80% manual / 20% AI to 80% AI / 20% manual in a matter of weeks. His words: "easily the biggest change to my basic coding workflow in ~2 decades of programming and it happened over the course of a few weeks."

**David Heinemeier Hansson (DHH)**, creator of Ruby on Rails and co-founder of Basecamp, is one of the most opinionated people in software. In [July 2025 on the Lex Fridman podcast](https://lexfridman.com/dhh-david-heinemeier-hansson/), he described using AI to code as feeling like "competence draining out of my fingers." He'd tried the tools and hated them. His advice at the time: don't let AI write your code directly.

Six months later, he [reversed course](https://x.com/dhh/status/2007504187568074843): "Half the resistance was simply that the models weren't good enough yet. I spent more time rewriting what it wrote than if I'd done it from scratch. That has now flipped." On his blog, he [called them](https://world.hey.com/dhh/promoting-ai-agents-3ee04945) "fully capable of producing production-grade contributions to real-life code bases."

## Why Should You Care?

Most of you are CEOs who don't write code. You don't care which text editor your engineers prefer, which programming language they code in, and normally you shouldn't. But this one, you really should care about, because it changes how much it costs you to build software.

Some of you have a feature backlog that will never get done because you can't hire enough engineers. Some of you can't execute your product roadmap because a key client integration would take six months. Some of you are making build-vs-buy tradeoffs based on assumptions about engineering capacity that may no longer hold.

If AI coding tools deliver even a fraction of what people like Karpathy are describing, those assumptions break. What took a team of five might take three. What took six months might take two with the same team. Competitors who figure this out first will move at a speed you can't match at a lower cost. If that doesn't get your attention, I don't know what will.

## What I'm Hearing From CTOs

So who should you listen to on this? I know many CTOs across the region. A good number of them work fractionally, serving multiple companies at once. I pay close attention to what they think, because their incentive structure is different from a full-time CTO's.

A fractional CTO has no kingdom to protect. No team they built, no tech stack they championed, no set of processes they'll have to admit are now obsolete. And their economics push them in the opposite direction from caution: more clients means more revenue, but only if the quality stays high. They need to be fast *and* good, or they don't get rehired.

Now, of course, you can argue that they have their own biases too. Anything that allows them to take on more clients is going to look very attractive to them. But if the stuff they deliver keeps breaking, pretty soon they're going to spend all their time fixing things for existing clients, instead of taking on new ones.

AI tools that actually work are a godsend for these people. And they're all saying the same thing: it's finally good enough.

Your full-time CTO is probably already thinking about this. But they can't push AI adoption alone. They have a team managing production systems, a roadmap full of commitments, and a hundred things on fire at any given time. AI adoption will keep losing to whatever's urgent today, unless you as CEO signal that it's a priority and that smart failures along the way are okay.

Your CTO needs your support! There's a reason Jamie Dimon [pulled AI out of JPMorgan's technology org entirely](https://www.constellationr.com/blog-news/insights/jpmorgan-chases-dimon-ai-data-cybersecurity-and-managing-tech-shifts). His words: "We took AI and data out of technology. It's too important." He made it a leadership priority.

## The Objections You'll Hear

When you bring this up internally, expect pushback. Some of it will be legitimate. Some of it won't be. Most objections come from a good place, and it's worth keeping this in mind. People aren't being difficult for the sake of being difficult. Many appear so because they genuinely care.

**"The code quality isn't good enough."** This was true a year ago. It's becoming less true by the month. AI-generated code written by someone who doesn't know what they're looking at is dangerous. But a good engineer using AI as a drafting tool will move much faster, and they still review, test, and own the output.

**"It'll create technical debt."** Possibly, if used carelessly. But technical debt comes from bad engineering decisions, not from the tool that wrote the code. A skilled engineer using AI can produce cleaner code faster than a mediocre engineer writing everything by hand. And honestly, if you're relying on low-cost vendors to build your applications, you're already carrying technical debt. I know. I evaluated many such vendors during the 2021 hiring frenzy.

**"We tried it and it didn't work."** When? The tools from six months ago are nothing like what's available today. Karpathy went from skeptic to convert in two months. If your team tried it in mid-2025, they tried a different product.

**"It's going to replace us."** A perfectly understandable fear. One you should address head-on. Make it clear to your team that the goal isn't fewer engineers. The goal is more output from the same team. Finally making a dent in that backlog. Revisiting those SaaS contracts you signed because building in-house was "too expensive." Shipping the features your customers have been asking for.

## Why Now?

Big shifts still take time. As the AWS folks like to say, "There's no compression algorithm for experience." The learning curve can't be skipped. Your team will make mistakes along the way, and that's okay. What's more important is to start.

If you cut a project from six months to four, that's two extra months your team can spend on the product roadmap. And those two months will be more productive than before, because after four months, your team will be better at using the tools.

But imagine a point in the future where your competitors have already been through this learning curve. Where they've compressed that same six-month project into--let's say for the sake of argument--six days. If you're only managing four months by then, you're not only behind, but it's even harder for you to catch up, because you still need to go through all the trial and error that your competitors already went through.

Your CTO has the same window. Right now, they can experiment and make mistakes while the bar is still relatively low. Far better to do that now than later, when falling behind means losing customers.

## Concrete Things You Can Do

I don't like advice that ends at "you should adopt AI." So here's what I'd actually suggest to a founder, starting this week. Or heck, why not today?

**Squeeze the deadlines.** This sounds brutal, but it's the single most reliable way to force adoption. If a project is scoped at eight weeks, tell the team they have five. They will reach for the tools. People don't change workflows because you send them a Slack message about AI! They change when the old way stops working, and the new way becomes a necessity. But be mindful that as an experiment, this might fail. And this is part of your learning. What didn't work? What worked? And iterate from there.

**Give your team a real budget for AI tools.** I'm amazed how many companies still don't do this. Engineers end up using free tiers or pirating accounts, and then leadership complains about "code security concerns." Think about that for a second: you're worried about your proprietary code leaking, but you won't pay for plans with contractual guarantees that your data *isn't* used for training. So your engineers use the free plans, where your data may be used for training. Make it make sense.

And while we're on code secrecy: let's face it, for most companies, your secret sauce isn't your code. It's probably your customer relationships. Maybe it's your domain expertise that is hard to hire and train for. Maybe it's your cost structure, whatever. Don't let "but our code is proprietary" become an excuse to stand still.

**Don't wait for the perfect metric.** You're not going to find a clean, un-gameable way to measure AI's impact on your engineering org. That's fine! Start with something imperfect. Features delivered per sprint, tickets closed, whatever. Yes, people will game it. But an imperfect metric that gets your team moving is better than no metric while you wait for the perfect one.

**Pair every target metric with a counter-metric.** This is important. If you measure delivery speed, also set a ceiling on production bugs. If you measure tickets closed, also track rollbacks. You need both metrics to ensure corners aren't cut as you're moving faster.

**As CEO, you need to communicate this clearly and repeatedly.** Your team needs to hear from you, not just from the CTO, that AI adoption matters. And when someone figures out a better workflow, or ships something faster because of these tools, recognize it publicly. If the only people talking about AI in your company are the tech team, adoption will stall.

**Have engineers demo their AI workflows to each other.** One engineer figuring out a trick is one thing. But if she shows the team, and everyone is trying it, then suddenly you have learning spreading through the organization. Make it a regular thing.

*Ray Djajadinata*
