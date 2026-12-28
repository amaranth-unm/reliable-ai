---
title: AI Tutorials and Session Materials
layout: base
header-image: "/assets/images/stradanus-press-1600.jpg"
header-tier: section
header-filter: etching
header-position: center right
header-title: Research Tutorials
header-subtitle: "A printing house around 1600: people at work, a boy watching, a man in a fur robe talking it over with the pressman. The sessions run the same way: watch, work along on your own laptop, or stop us to ask about anything, as often as you like."
header-caption: "Jan van der Straet (Stradanus), <i>Impressio Librorum</i>, from <i>Nova Reperta</i>, engraved by Joannes Galle. Museum Plantin-Moretus, public domain." 
summary: "Work through AI Workbench tutorials from UNM with sample files, prompts and results you can check against the sources."
---

Pick a tutorial and work at your own pace. Try our prompts with the sample files, then compare your results with ours. Which answers would you trust, and what would you check first?
{: .lead}

Looking for a place to start? [Browse workshop overviews by topic]({{ '/workshops/' | relative_url }}).

{% comment %}
  Every session in date order, past and upcoming together, as one compact
  line each (cards/session-list.html): a reference list that links to the
  session pages. The home page is the display, with the next session's
  points, note and flyer. The lookup is repeated from index.md; see the
  comment there for why.
{% endcomment %}
{% assign today = site.time | date: "%Y-%m-%d" %}
{% assign session_pages = site.pages | where_exp: "p", "p.path contains 'sessions/'" | where_exp: "p", "p.path != 'sessions/index.md'" | where: "layout", "base" | where: "name", "index.md" | where_exp: "p", "p.published != false" | sort: "date" %}

## All sessions

Choose a session marked **Materials** to start a tutorial. For new workshops, the exercises become available on the day we meet.

{% include cards/session-list.html rows=session_pages today=today %}

## What to bring to a lunchtime workshop
{: #what-to-bring}

We work through a few exercises on screen and talk about what the tool is doing as we go. Follow along on your own laptop or just watch. Ask questions constantly or never say a word. Skeptics, critics, the curious and the enthusiastic all have a place here, and we're hoping to learn from each other.

- **Lunch.** It's a brown bag series.
- **A laptop, if you want to follow along**, with Claude, ChatGPT, Gemini or Copilot open in a browser tab. A free account is enough for most sessions; each session's page says if it isn't. No laptop is fine; you can watch.
- **Something of your own to try it on.** Each session's page says what, such as a paragraph of your writing or a photo of a handwritten page. If you don't have anything suitable, the session page has examples you can use instead.
- **Nothing you shouldn't share.** Leave out other people's unpublished work, student writing with names attached, and anything under embargo or an IRB protocol.

[Request a workshop for your class or department](mailto:amaranth@unm.edu?subject=AI%20workshop) or [check the lunchtime schedule]({{ '/' | relative_url }}).
