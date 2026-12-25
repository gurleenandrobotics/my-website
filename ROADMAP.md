# Website roadmap

This is a local implementation record. No deployment, Google authorization or external message was performed. Paths beginning with components, data, pages, layouts, styles, content, utils or scripts/meet and scripts/lab are under src. Other paths are relative to the Astro project. Each row is independently reviewable.

## Verification key

- Built means generated locally and checked against the static output. It does not imply browser review.
- Mocked means exercised with substitutes, without a provider account. Integrated means implemented but awaiting the listed service or browser check.
- Pending means content or functionality is absent. Optional items are not launch requirements.
- B = npm run build, 51 HTML pages plus eight SVG routes, vCard, sitemap and RSS. In this Windows sandbox esbuild could not read an ancestor. A temporary drive rooted at this project and temporary Vite preserveSymlinks let the build run. Configuration was restored. One Vite dependency warning concerns unused remote-image imports.
- A = node scripts/check-archive.mjs. Passed 1,895 local references and 196 assets, including image candidates, OG images, IDs, heading checks, fragment targets and titles. Generated image files also undergo a decode check.
- T = npm run typecheck, tsc --noEmit passed. This checks TypeScript, not Astro template diagnostics. No lint script is configured.
- C = scripts/booking.test.mjs server tests. U = scripts/booking-ui.test.mjs compiled client simulated against the in-memory service. L = scripts/models.test.mjs. I = scripts/interactions.test.cjs compiled handler simulations. All passed under npm test after build.
- V = visual, browser keyboard, real pointer and screen reader verification pending. Chrome timed out and the sandbox refused localhost connections. Browser captures, console logs and real device checks were not available. scripts/browser-check.html runs only under npm run preview:mock at /__checks/. It exercises 360, 390, 768 and 1440 px, overflow, image decoding, console errors, the menu, cards, photo controls, timeline, lab and mock label. Review Safari, reduced motion, dark mode, focus return and print separately.

## P1 · Front page

| Task | Status | Files | Acceptance | Result |
| --- | --- | --- | --- | --- |
| Masthead and portrait | Built | components/Hero.astro, layouts/BaseLayout.astro | Full-width name, responsive landscape portrait and original welcome and intro | B A, V |
| Education | Built | components/Hero.astro | Purdue, degree and expected date stay with the photo, GPA stays on résumé | B, source |
| Selected work | Built | components/Work.astro, Polaroid.astro, data/experience.ts | Three prints, distinct tilts, flip, Escape, separate links and inert hidden faces | A I, V |
| Yearbook preview | Built | pages/index.astro, data/timeline.ts | Scroll to photographs and open the corresponding milestone | A, V |
| Robots | Built | pages/index.astro, data/robots.ts | Three approved existing images lead to six album positions | B A, V |
| Currently | Built | data/archive.ts, pages/index.astro | Understated status leads to current page and version notes | A |
| Meeting invitation | Built | components/Hero.astro, Footer.astro | Both links reach scheduling | A |
| Editorial index | Built | pages/index.astro | Writing and five destinations replace the skills inventory | B A |
| Footer | Built | components/Footer.astro, data/site-config.ts | Public email, secondary navigation, socials, cursor and random link | A, external profiles pending |

## P2 · Booking

Use CALENDAR_SETUP.md for local mock mode and owner-only configuration. None of the tests uses live provider credentials.

| Task | Status | Files | Acceptance | Result |
| --- | --- | --- | --- | --- |
| Owner consent | Integrated | scripts/authorize.mjs | Local callback, state, PKCE, offline grant and two scoped permissions | Syntax checked, real consent pending |
| Secret isolation | Built | .gitignore, .env.example, netlify/functions/booking.mjs | Only variable names in example, no tokens in client or committed environment files | Source, C fallback |
| Access renewal | Mocked | server/services.mjs | Exchange refresh token on server only | C |
| Availability | Mocked | server/services.mjs | Include destination and optional calendars, fail on partial FreeBusy errors | C |
| Hours and holidays | Mocked | server/schedule.mjs | Configurable local weekday hours, blocked days via calendar | C |
| Zone conversion | Mocked | server/schedule.mjs, src/scripts/meet.ts | Use visitor dates and distinguish offsets with real instants | C spring, autumn and India, U |
| Durations | Mocked | server/schedule.mjs | Configurable subset of 15, 30, 45 only | C |
| Buffers | Mocked | server/schedule.mjs | Reject occupied intervals and configured gap | C |
| Notice and window | Mocked | server/schedule.mjs | Reject too early or too late even on manual submissions | C |
| Date and time selection | Mocked | pages/meet.astro, src/scripts/meet.ts | Select date, previous/next day, length and slot | U, V |
| Visitor information | Mocked | pages/meet.astro, server/booking.mjs | Require name/email, bound optional text and reject links or honeypot | C U |
| Status handling | Mocked | src/scripts/meet.ts | Loading, empty, unavailable, retry and confirmation messages | U success and fallback, V |
| Calendar event | Mocked | server/booking.mjs | Recheck availability and create a private event with one guest | C U |
| Invitation and Meet | Mocked | server/services.mjs | Notify attendee, optional conference request and validated link | C request only, delivery pending |
| Management token | Mocked | server/booking.mjs | Verify keyed event-specific capability and original event before changes | C |
| Cancel | Mocked | server/services.mjs, src/scripts/meet.ts | Explicit confirmation and conditional deletion, reject replay | C U |
| Reschedule | Mocked | server/booking.mjs | Recheck non-overlapping replacement slot, use ETag, reject stale requests | C |
| Duplicate prevention | Mocked | server/booking.mjs, server/services.mjs | Deterministic event ID, request guard, global lease and propagation hold | C, live race test pending |
| Abuse controls | Mocked | netlify/functions/booking.mjs, server/services.mjs | Origin, payload limits, IP/email counters and fail-closed lock | C, live Redis pending |
| Local preview | Built | scripts/mock-preview.mjs, mock-calendar.mjs | Loopback only, conspicuous mock label, no live adapters | U, browser pending |
| Provisioning | Pending | CALENDAR_SETUP.md, netlify.toml | Owner confirms hours, OAuth, Redis, Calendar, Netlify and authorized test mailbox | No deployment |

## P3 · Yearbook

| Task | Status | Files | Acceptance | Result |
| --- | --- | --- | --- | --- |
| Chronology | Built | data/timeline.ts | Ten entries covering 2022 foundation, Purdue, ARC, humanoid robotics, Stars Hollow, Wavelogix, SoCET, ProtoPaw, RISE and expected graduation | B A |
| Horizontal composition | Built | pages/timeline.astro, components/Timeline.astro | Large year markers, alternating entries, continuous rule, concise links | B, V |
| Manual navigation | Built | components/Timeline.astro | Arrow controls, mouse drag threshold, native swipe and keyboard arrows/Home/End | I at four simulated widths, V |
| Image navigation | Integrated | components/Lightbox.astro, LocalPhoto.astro | Enlarge, previous/next, arrow keys, Escape and native link fallback | A I, V |
| Original milestones | Pending | MEDIA.md | Replace four temporary yearbook mounts | No approved assets |

## P4 · Museum

| Task | Status | Files | Acceptance | Result |
| --- | --- | --- | --- | --- |
| Exhibition entrance | Built | pages/museum.astro, data/exhibits.ts | Three robotic mechanisms link to their exhibits and experiments | B A |
| Project archive | Built | pages/projects, components/ProjectPreview.astro | Nine exhibits retain URLs, alternating layout, year, large media and concise descriptions | B A, V |
| Technical notes | Built | pages/projects/[id].astro, content/projects | Expand live Markdown notes and trace supported versions | B, V |
| Previous/next | Built | pages/projects/[id].astro | Follow archive direction, no blank endpoints | A |
| Architecture | Built | data/exhibits.ts, pages/diagrams/[id].svg.ts | Eight labeled conceptual paths with downloadable SVGs | A |
| Drawings | Built | assets/images/project-3.png through project-7.png, protopaw.png | Six original technical figures are marked as illustrations | Contact sheet inspected |
| PCB | Integrated | components/Board.astro | Keyboard and click selection explain power, control, output and feedback | B, V |
| Hand and position error | Built | components/ControlLoop.astro, pages/lab.astro | Finger linkage and independent measured/target controls | I L, V |
| Before and after | Built | components/Timing.astro, data/exhibits.ts | Show both SoCET comparisons, distinguish measurements from models | Source and B |
| Hardware photos, video and artifacts | Pending | content/projects, MEDIA.md | Use approved files, transcripts and public artifacts only | No videos supplied; SVG exports available |

## P5 · Independent experiments

All experiments live in pages/lab.astro, src/scripts/lab.ts and src/scripts/models.mjs. Each requires live controls, visible numeric readout and reset. Numerical tests do not imply visual checks.

| Task | Status | Files | Acceptance | Result |
| --- | --- | --- | --- | --- |
| Servo | Built | lab, servoPulse | Show 20 ms period, 1–2 ms example pulse and duty cycle | L I, V |
| PID | Built | lab, response | Adjust three gains, redraw 8-second step response and overshoot | L I, V |
| Flex sensor | Built | lab, divider | Update resistance and divider voltage with bend | L I, V |
| SPI | Built | lab, frame | Mode 0 clock, active-low selection, MSB first | L I, V |
| UART | Built | lab, frame | 8N1 framing LSB first and frame duration | L I, V |
| I²C | Built | lab, frame | Adjustable address and byte, write bit, two ACKs, start and stop | L I, V |
| Finger | Built | lab, finger | Three joints preserve link lengths and update tip position | L I, V |
| Clock trees | Built | lab, tree, components/Timing.astro | Switch 16/64 endpoints without inventing a measurement per grid | L I, V |

## P6 · Personal archive

| Task | Status | Files | Acceptance | Result |
| --- | --- | --- | --- | --- |
| Yearbook and contact sheets | Built | pages/photos.astro, components/Album.astro, data/robots.ts | Natural proportions, optional date/location and six robot slots | A, V |
| Bookshelf | Built with temporary media | pages/recommends.astro, data/recommendations.ts | Titles and authors labeled reading list, no reviews | B A |
| Films and food | Built with temporary media | pages/recommends.astro | Three movie and two food entries, enlarge local images | A, real posters and food photos pending |
| Game and favorites | Partial | data/recommendations.ts | Krillion plain text and empty favorite groups hidden | B, more entries pending |
| Status page | Built | pages/now.astro, data/archive.ts | Show confirmed work and a real dated event without fabricated updates | B A |
| Memorabilia | Pending | data/archive.ts, pages/now.astro | Album requires approved object photographs | Empty and hidden |
| Internet discoveries | Pending | data/archive.ts, pages/now.astro | Display supplied names and links | Empty and hidden |
| Open questions | Pending | data/archive.ts, pages/now.astro | Display author-supplied questions only | Empty and hidden |
| Travel map | Optional | No route | Only if locations and permission are supplied | Deferred |
| Colophon and changes | Built | content/pages/colophon.md, CHANGELOG.md | Record implementation without invented publication dates | B A |

## P7 · Utilities

| Task | Status | Files | Acceptance | Result |
| --- | --- | --- | --- | --- |
| Search | Built | pages/search.astro, components/Utilities.astro | Local filtering, accents, multiple words and Ctrl/Cmd+K | I filtering and shortcuts, V |
| Surprise Me | Built | components/Footer.astro | Random eligible page or real photo, no drafts | Source and A, V |
| Contact | Integrated | components/ContactForm.astro, pages/[...id].astro | Name/email/message and honeypot via Netlify Forms | A markup, live discovery/delivery pending |
| Print | Integrated | components/Utilities.astro, styles/global.css | Print handler and paper layout without navigation or phone | B, print preview pending |
| vCard | Built | pages/gurleen.vcf.ts | Download public name, email and website | A, inspected contents |
| Sharing | Integrated | components/Utilities.astro, pages/blog/[id].astro | Copy current public URL and avoid management links | B, clipboard V |
| Feed and drafts | Built | pages/rss.xml.js, utils/data-utils.ts | RSS includes A Love Letter, excludes samples and drafts | A, draft filter reviewed |
| Custom 404 | Built | pages/404.astro | Illustrated recovery links | A, hosted response pending |
| SEO | Built | components/BaseHead.astro, astro.config.mjs, public/robots.txt | Unique titles, canonical and social images, sitemap exclusions | A, live crawlers pending |
| Navigation | Integrated | components/Nav.astro, layouts/BaseLayout.astro, styles/global.css | Menu, skip link, focus, reduced motion and optional cursor | A I, V |
| Guestbook | Optional | No public endpoint | Require moderation, retention rules and consent before collection | Deferred |

## P8 · Content ownership

| Task | Status | Files | Acceptance | Result |
| --- | --- | --- | --- | --- |
| Home and About | Built | pages/index.astro, content/pages/about.md | Keep first-person introduction short, preserve personal biography | Source review |
| Chronology and status | Built | data/timeline.ts, data/archive.ts | Reuse milestone dates and confirmed work | B |
| Exhibits and résumé | Built | data/experience.ts, data/exhibits.ts, content/projects, content/pages/resume.md | Remove stale duplicate role inventory and avoid home résumé repetition | Source review |
| Photos and shelves | Built | data/robots.ts, data/recommendations.ts | One entry per slot, optional metadata, no generated endorsements | A |
| Original writing | Built | pages/blog, utils/data-utils.ts | Keep 14 legacy URLs discoverable separately from authored work | A, author review pending |
| Scheduling | Integrated | pages/meet.astro | Focus on private booking and fallback only | C U |
| Media and author review | Pending | MEDIA.md, CONTENT_TODOS.md | Replace mounts, check public permissions and review current statements | Awaiting owner input |
