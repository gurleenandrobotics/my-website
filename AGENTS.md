# Portfolio design rules

- Avoid gradient text, purple, violet, indigo, glass effects, backdrop-blur cards, and blurred background blobs.
- Use no emoji as icons or in headings. Never append arrows to link text.
- Use one border radius across the site. Avoid thick colored left borders, pill-shaped eyebrow labels, and tracked all-caps labels.
- Never put a single italic serif word inside a sans-serif headline. Avoid beige-and-serif themes.
- Use real photos only. Never invent numbers, logos, testimonials, or status dots.
- Write in Gurleen's first-person voice with real project names and verified numbers. Leave a TODO comment when details are missing.

## Navigation and editorial ownership

- Link Gurleen Batra to /. Keep Projects as a keyboard and touch disclosure for Engineering (/projects/) and Women in STEM (/women-in-stem/). Follow with Thoughts, Recommendations, Contact and the search icon. Preserve /search/ as the dialog fallback and support Ctrl/Cmd+K and Escape.
- Keep individual project URLs stable and include RISE in Engineering. Use data/exhibits.ts for the implementation index and data/outreach.ts for community initiatives under src. Keep broader leadership in the biography, timeline and resume.
- Keep the homepage photographic with three featured prints, compact education and recent writing. Reserve the skills inventory for the resume. Write distinct summaries for each page.
- Use /contact/ for communication. Keep /meet as a permanent redirect only. Use the shared public address and Netlify Forms as documented in CONTACT_SETUP.md. Never send live tests, change account permissions or deploy without approval.
- Build before running npm test. Use npm run preview:checks for the local browser harness. Report simulated interactions separately from browser and delivery verification.
