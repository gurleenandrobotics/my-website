# Editing the site

Replace files in src/assets/images in place. Use approved images and update alt text. Keep captions, dates and locations optional in src/data/robots.ts. The album uses natural proportions. Edit milestones and their photographs in src/data/timeline.ts. Edit titles, status and links in src/data/recommendations.ts. Books use a title and author separated by a spaced em dash. Empty categories stay hidden.

The plain color mounts with corner marks are temporary. Film and book slots are sized for vertical artwork. No poster or book cover has been fabricated. Photos 01, 02 and 05 are local copies of existing project photographs, ready to replace separately.

| File | Page and intended media |
| --- | --- |
| hero.jpeg | Homepage, personal album and default social preview |
| dimensional.png | 2022 timeline and album · The Dimensional Program |
| purdue.png | 2024 timeline and album · Purdue campus |
| stars-hollow.png | 2025 timeline and album · Stars Hollow Club |
| graduation.png | Expected 2027 milestone · campus view, no implied graduation photo |
| project-1.jpg | Homepage, timeline and piano hand |
| project-2.jpg | Homepage, timeline and Wavelogix bench |
| project-8.jpg | Homepage, timeline and RISE collage |
| robot-01.png | Homepage and /photos/ · electronics bench |
| robot-02.png | Homepage and /photos/ · piano hand |
| robot-03.png | Homepage and /photos/ · sensor glove |
| robot-04.png | Homepage and /photos/ · debugging session |
| robot-05.png | Homepage and /photos/ · RISE demonstration |
| robot-06.png | Homepage and /photos/ · team build |
| the-shawshank-redemption.png | Recommends · The Shawshank Redemption |
| 3-idiots.png | Recommends · 3 Idiots |
| confessions-of-a-shopaholic.png | Recommends · Confessions of a Shopaholic |
| cheddar-jalapeno-nuggets.png | Recommends · Cheddar jalapeño nuggets |
| butter-garlic-naan.png | Recommends · Butter garlic naan |
| krillion.png | Recommends · Krillion |
| the-innovators.png | Recommends · The Innovators — Walter Isaacson |
| the-second-machine-age.png | Recommends · The Second Machine Age — Erik Brynjolfsson and Andrew McAfee |
| the-design-of-everyday-things.png | Recommends · The Design of Everyday Things — Don Norman |
| the-lessons-of-history.png | Recommends · The Lessons of History — Will and Ariel Durant |
| surely-you-re-joking-mr-feynman.png | Recommends · Surely You're Joking, Mr. Feynman! — Richard Feynman |
| the-righteous-mind.png | Recommends · The Righteous Mind — Jonathan Haidt |
| project-3.png | /projects/project-3/ · clock tree diagram |
| project-4.png | /projects/project-4/ · leg actuation PCB |
| project-5.png | /projects/project-5/ · evacuation app demo with anonymized data |
| project-6.png | /projects/project-6/ · equalizer circuit |
| project-7.png | /projects/project-7/ · sensor plot |
| protopaw.png | Timeline and /projects/protopaw/ · glove and robotic finger |

Original JPGs 3–7 remain archived. Edit project Markdown, cover filenames, alt text and optional video paths in src/content/projects (put approved video files under public). Homepage selections live in src/data/experience.ts. Edit About, outreach, resume and contact under src/content/pages. Edit navigation in src/data/site-config.ts.

Use src/content/blog for approved writing with optional tags such as Engineering Notes, Robotics & Society or Personal. TODO topics for author review only include debugging SPI, what a robotic finger taught me, the economics of automation and ethics of collecting human-motion data. Update the confirmed status in src/data/archive.ts.

## Exhibit and yearbook updates

The six PNGs named project-3 through project-7 and protopaw now contain original labeled illustrations. They are conceptual, including the synthetic signal plot. Keep them or replace them with the approved media listed above. Change alt text in project frontmatter and src/data/timeline.ts when replacing. Eight SVG downloads are generated from src/data/exhibits.ts under /diagrams/. They explain signal paths and omit production implementation details.

The timeline uses dimensional.png, purdue.png, stars-hollow.png and graduation.png as neutral mounts. The existing album still needs robot-03, robot-04 and robot-06. The movie, book, food and game filenames in the table are temporary. No new personal photo or poster was generated.

Optional video destinations under public/video are piano-hand.mp4, protopaw.mp4 and rise.mp4. Only after media approval, set video in the corresponding project frontmatter to the absolute public path, for example /video/piano-hand.mp4. Supply captions or a transcript for speech. There are no video files or demo players in the current exhibits.
