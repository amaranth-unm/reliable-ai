---
title: AI Workbench Brown Bag Series
seo-title: AI Workbench Brown Bag Series at UNM | Formerly Reliable AI
layout: base
header-image: "/assets/images/aldine-colophon-1521.jpg"
header-tier: hero
header-position: center center
header-filter: botanical
header-caption: "Festina lente: the closing leaves of the Aldine <i>Terence</i>, Venice, June 1521, showing the imprint and the anchor-and-dolphin mark. John Carter Brown Library."
header-eyebrow: Amaranth Brown Bag Series
header-title: AI Workbench
header-divider: workshops and tutorials
header-subtitle: >-
  <a href="sessions/">Try a tutorial</a> at your own pace or
  <a href="mailto:amaranth@unm.edu?subject=AI%20workshop">invite us to your class</a>.
  We’ll show you how to check AI’s answers against the sources.
summary: "Explore self-paced AI tutorials from Amaranth at the University of New Mexico or request an AI Workbench workshop for your class or department."
---

{% comment %}
  Upcoming/past sessions are read from the sessions/ folder's own front matter
  (date, time, location, summary, note) instead of being typed here. Add a
  session's file and this picks it up. sessions/index.md repeats this same
  lookup for its reference list: Liquid's include tag scopes assigned
  variables to the include, so this can't be worked out once and shared across pages.
  Keep the two in sync if the lookup logic changes.

  A session stays upcoming through its own date (>=), and moves to past
  sessions the night after, when .github/workflows/nightly-rebuild.yml
  rebuilds the site. site.time is the build time, so without that rebuild
  the page would keep announcing a session until the next push.
{% endcomment %}
{% assign today = site.time | date: "%Y-%m-%d" %}
{% assign session_pages = site.pages | where_exp: "p", "p.path contains 'sessions/'" | where_exp: "p", "p.path != 'sessions/index.md'" | where: "layout", "base" | where: "name", "index.md" | where_exp: "p", "p.published != false" %}
{% assign session_pages = session_pages | sort: "date" %}
{% assign upcoming_sessions = "" | split: "," %}
{% assign past_sessions = "" | split: "," %}
{% for s in session_pages %}
  {% assign s_date = s.date | date: "%Y-%m-%d" %}
  {% if s_date >= today %}
    {% assign upcoming_sessions = upcoming_sessions | push: s %}
  {% else %}
    {% assign past_sessions = past_sessions | push: s %}
  {% endif %}
{% endfor %}
{% comment %}
  Upcoming sessions are set as a program (cards/session-program.html): the
  next one opens out with its points, later ones are agenda rows, each
  labelled with how many weeks away it is. Past sessions run oldest first,
  two to a row, so the semester fills in as a grid in the order it happened.
{% endcomment %}
{% capture remaining_dates %}{% include schedule-list.html tba_only=true %}{% endcapture %}
{% if upcoming_sessions.size > 0 or remaining_dates contains 'schedule-item' %}
Our lunchtime series, formerly **Reliable AI**, is now part of [AI Workbench](https://amaranth.unm.edu/ai-workbench/). We meet at UNM to try research tasks that once seemed out of reach, from mapping census records to searching a handwritten archive.
{: .lead}

[Browse workshops by topic →]({{ '/workshops/' | relative_url }}){: .btn-primary}

We work through one task together, then check the results against the sources. Bring a laptop or just watch. Students, staff and faculty from every field are welcome. [What to expect at a workshop]({{ '/about.html' | relative_url }})

## Upcoming sessions
{: .sessions-heading}

{% if upcoming_sessions.size > 0 %}
{% include cards/session-program.html rows=upcoming_sessions today=today %}
{% endif %}

{{ remaining_dates }}
{% else %}
Map New Mexico census records or transcribe a handwritten page using the files and prompts from our UNM workshops. We don’t have any lunchtime sessions scheduled right now.
{: .lead}

[Browse tutorials →]({{ '/sessions/' | relative_url }}){: .btn-primary}

Want to try this with a group? [Request a workshop for your class or department](mailto:amaranth@unm.edu?subject=AI%20workshop) or [browse workshops by topic]({{ '/workshops/' | relative_url }}).

Our lunchtime series, formerly **Reliable AI**, is part of [AI Workbench](https://amaranth.unm.edu/ai-workbench/). Students, staff and faculty from every field are welcome. [What to expect at a workshop]({{ '/about.html' | relative_url }})
{% endif %}

{% if past_sessions.size > 0 %}
## Past sessions

{% include cards/session-row.html rows=past_sessions limit=20 pairs=true %}
{% endif %}

<p>
  <a href="{{ site.baseurl }}/sessions/" class="btn-primary">All sessions at a glance →</a>
</p>

*Hosted by [Amaranth](https://amaranth.unm.edu), a digital humanities and public scholarship studio at UNM.*
