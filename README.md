# Reliable AI redirects

The workshop series is now part of [AI Workbench](https://amaranth.unm.edu/ai-workbench/). Edit sessions, examples, workshops, presentation decks and schedules in the ai-workbench repository.

This site keeps the old /reliable-ai/ addresses working. Each HTML route under legacy-routes/ declares its original permalink. The legacy layout forwards it to the same path on Workbench unless a target is specified. The redirects use JavaScript to preserve query strings and anchors, with an immediate HTML refresh and a link as fallbacks. Non-HTML files remain available here for direct downloads and embeds.

Keep this repository and its Pages site in place. Run `bundle exec jekyll build` to verify the redirect pages and generated redirects.json. Historical authoring files are excluded from publication.
