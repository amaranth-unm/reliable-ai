---
layout: base
title: AI Workshops at UNM
header-title: AI Workshops at UNM
header-eyebrow: Amaranth · AI Workbench
header-image: /assets/images/stradanus-press-1600.jpg
header-tier: section
header-filter: etching
header-caption: "Jan van der Straet (Stradanus), <i>Impressio Librorum</i>, from <i>Nova Reperta</i>, engraved by Joannes Galle. Museum Plantin-Moretus, public domain."
summary: "Explore Amaranth’s hands-on AI workshops at the University of New Mexico. Try tutorials on editing, archival research, mapping, literature reviews and more."
---

What would you like to try? Each workshop starts with a question about research or teaching. Pick one to see what you’ll make, what you’ll need and where AI can lead you astray.
{: .lead}

You can [try a tutorial at your own pace]({{ '/sessions/' | relative_url }}) or [request a workshop for your class or department](#bring-a-workshop-to-your-class-or-department). Check the [AI Workbench schedule]({{ '/' | relative_url }}) for lunchtime sessions open to UNM students, staff and faculty.

## Choose a workshop

{% assign workshops = site.pages | where: "layout", "workshop" | sort: "order" %}
{% include cards/session-row.html rows=workshops limit=workshops.size pairs=true %}

## Bring a workshop to your class or department

[Email Amaranth](mailto:amaranth@unm.edu?subject=AI%20workshop) with a question your students or colleagues are working on. We’d love to talk about adapting a workshop for your group.
