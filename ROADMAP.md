# Website roadmap

## Implemented

- Home keeps the portrait, welcome, education and three project polaroids. Currently uses the documented STM32 migration. The latest timeline entry with an update supplies the dated link.
- The horizontal timeline at /#timeline supports native scrolling, touch, mouse drag, previous and next, arrow keys, Home and End. Add an entry in chronological order in src/data/timeline.ts. An optional href links to a related page. Otherwise the photograph opens in the viewer.
- /projects/ lists nine exhibits. Project Markdown holds year, cover, alt, description, optional video and the engineering notes. The piano hand has an interactive position-error example with arbitrary units.
- /photos/ and the homepage share the Gurleen + Robots album. The photo viewer uses the browser dialog and Escape. The underlying image link also works without scripting.
- /recommends/ uses shelves for films and reading-list books. Empty groups and draft recommendations stay hidden.
- /blog/ is chronological. Add draft: true to dated posts to omit them from routes, feeds, tags, search, homepage features and Surprise Me. Keep undated work outside src/content/blog until a publication date is approved. Optional marginNote accepts author-supplied text.
- /search/ filters local entries. Surprise Me uses published routes and real photographs. /colophon/ includes a short changelog. The custom 404 uses an open-circuit illustration.

## Verification

From this Astro directory, run npm run build and then node scripts/check-archive.mjs. The second command checks generated local links, fragments, images, titles, key routes and feed output. Set EXCLUDE_TEXT to a unique draft marker to check for accidental inclusion. The package defines no separate typecheck, lint or test script.

The Windows sandbox denied ancestor-directory access to esbuild. Builds succeeded with a temporary workspace drive and temporary Vite preserveSymlinks setting. Neither is needed in the checked-in configuration. A draft fixture was excluded. Card, timeline, search and position-error handlers were exercised with simulated inputs.

## Still to verify

- Chrome could not produce a screenshot in this sandbox. Check 360, 390, 768 and 1440 px in a browser. Look for overflow outside the timeline, image loading, readable captions, menu placement and light/dark contrast.
- Tab through navigation, toggle each card with Enter or Space and follow its independent link. Check dragging versus clicking, touch swipes, keyboard scrolling, dialog focus return, Escape, reduced motion, back navigation, Surprise Me and the cursor preference.
- Recheck live external profiles and the production 404 after an authorized deployment. No deployment was requested.
- See CONTENT_TODOS.md for author decisions and MEDIA.md for replacements.

## Optional later

Add a dedicated Now page when the dated content exists. Add a public PDF and additional project diagrams or video only when approved. Keep project filters optional while the archive fits one page.
