# Portfolio redesign: master spec

Status: draft, waiting for the owner. The words of the site are in [the content spec](2026-12-24-portfolio-content.md). Each stage gets its own spec that follows the rules here.

## Pitch

A hiring manager opens the link after reading the CV and has a few minutes. Today they get an empty page until the script runs, skill percentages and a list of cards that looks like many others. The redesign is one server rack that opens as they scroll. Each part shows one piece of real work with the problem, what was done and the result. Role, place, availability and resume are on the first screen, and the whole page can also be read as a plain document. It worked if a visitor can name two pieces of work after two minutes and find the resume in five seconds. The biggest risk is that the motion gets in the way of the facts.

## Scope

Everything goes live in one release. The slices are the order of work, and each has its own spec.

| Slice | Holds | Needs |
|---|---|---|
| S0 Base | Astro project, colours, type, content file, plain page, panel, test setup | nothing |
| S1 Opening | Server room, rack, screen, cable, pointers, scroll hint, map, light and dark | S0 |
| S2 Sign-in and bids | Network card, processor and memory | S1 |
| S3 AI assistant | Graphics card, graph above the chip | S1 |
| S4 Front of the rack | Switch, drives | S1 |
| S5 Projects and end | Four blades, patch panel, awards, background, contact, rack returns | S1 |
| S6 Pages and release | Detail pages, search data, share image, redirects, Cloudflare Pages and Web Analytics | S0 to S5 |

The story runs in career order: sign-in, bids, AI assistant, messaging, invoice checks. Projects, tools, awards, background and contact follow. Tools come after the projects because the tools list names them. The camera then changes direction twice on the rack front instead of three times.

## Out of scope

- Photo realism. The rack is a clean drawing with real proportions.
- Sound. Nobody expects it from a CV link.
- A blog on the site. Two articles are linked instead.
- A content editor. The text lives in one file in the repo.
- A contact form. An email link cannot fail, and no outside service holds the messages.
- A portrait. The orange pointer stands for the owner.
- Skill levels. A tool is shown next to the work it was used for.
- German text. It can come later without changing the design.

## Who does what

One rule for each actor, in every stage.

| Actor | Job | Never |
|---|---|---|
| Visitor | Scrolls, which is the only clock of the story | Waits for an animation to finish |
| Screen | Holds the cable, moves heavy parts, says what is happening | Repeats the text beside it |
| White pointers | Do small work on small parts, named after what they do | Move heavy parts, or appear without a job |
| Orange pointer | Is Erfanul. Checks a part before it closes, and points to contact | Does the helpers' work |
| Orange light | Travels to the part the story is about | Leaves the rack |

Heavy means anything a person would lift with two hands or a tool: the server, lid, cards, coolers, drives and blades.

## Colour

| Name | Dark | Light | Used for |
|---|---|---|---|
| Ground | `#0c0e10` | `#e7e6e1` | Page |
| Surface | `#16191b` | `#f4f3ef` | Panels, buttons, map |
| Ink | `#e9ecec` | `#191c1d` | Headings, facts, white pointers |
| Soft | `#9aa3a6` | `#555c5e` | Supporting text |
| Line | `#2a3033` | `#c3c3bc` | Borders |
| Hot | `#ff8a4c` | `#ad3f0b` | The light, current stop, labels, Erfanul |
| Up | `#5fd39a` | `#12704a` | Checked and done |
| Bad | `#ff5a5f` | `#b3202c` | Failed |

All text colours measure 4.8:1 or better on the ground. Colour never carries meaning alone: a state also has a word. Text is never faded below 4.5:1.

Orange means "follow this" and nothing else. A part gets orange only while the light is on it. Copper on cables and coolers is the metal's own colour and is duller than the light.

| Material | Dark | Light | Parts |
|---|---|---|---|
| Steel | `#30373b` | `#d2d2cd` | Chassis, lid, frame |
| Dark plastic | `#1c2023` | `#b4b5b1` | Fans, handles, bezels |
| Bright metal | `#667178` | `#dfdfda` | Screws, fins, heat spreader |
| Circuit board | `#142a21` | `#a5bcae` | Every board |
| Copper | `#b0633b` | `#d08d66` | Cooler base, heat pipes, some cords |
| Gold | `#c79d4e` | `#d9ba78` | Contacts only |
| Chip | `#14171a` | `#6d7374` | Chip packages |
| Die | `#66758a` | `#97a5b0` | Bare silicon |

Two long soft lights hang above the rack and show as reflections on metal. The left one is wide and bright, the right one narrow. They never move, so every part is lit the same way.

## Type

Barlow for words and B612 Mono for labels. Both are free to use and served from the site. B612 was drawn for cockpit screens, which fits a rack label.

The base size is `clamp(100%, .375rem + .35vw + .65vh, 200%)`. It grows with the window and never drops below the reader's own setting. All sizes are in `rem`.

| Use | Laptop and up | Upright phone and tablet | Sideways phone | Weight |
|---|---|---|---|---|
| Name | 2.2 | 1.6875 | 1.6875 | 600 |
| Stage title | 1.65 | 1.3125 | 1.1875 | 600 |
| Lead sentence | 1.0625 | 1 | .875 | 400 |
| Proof text | 1 | .9375 | .8125 | 400 |
| Buttons | .875 | .875 | .8125 | 400 |
| Labels, pointer names, points | .75 | .75 | .75 | 400 mono, 500 sans |

Nothing is smaller than .75rem. Titles take two lines at most. A line of text is at most 60 characters.

## Real parts

Parts are built in centimetres. No part exists only for the story: a server technician should be able to name each one. Animation may show things that metal cannot, such as a message or a graph, and these are never drawn as hardware.

| Thing | Size in cm |
|---|---|
| Rack unit (U) | 4.445 tall |
| Front panel | 48.26 wide, holes 46.5 apart |
| Rack holes | Three per U, spaced 1.5875, 1.5875, 1.27 |
| Cabinet | 14U: screen 5, patch panel 1, switch 1, server 2, blades 5 |
| Server | 44 wide, 8.7 tall, 66 deep |
| Memory stick | 13.3 by 3.1 |
| 3.5 inch drive | 10.2 by 14.7 by 2.6, twelve in the front |
| Processor | 7.2 by 7.5 |
| Graphics card | 11.1 by 26.7, two slots thick |
| Server network card | 7.6 by 11.5 |
| Network plug | 1.2 wide |

Each stage spec checks its rows against a published source before the part is built.

Detail follows the lens. A part that fills the window has its screws, contacts, chips, traces and printed marks. A part in the back has its outline and vents.

- A screw has a head, a cross slot, a shaft and a hole where it goes.
- A line is 1.15 px wide on screen at any distance, and 1.9 px on a path the light takes.
- Lines that would sit closer than 1.6 px fade out, so vents never shimmer.
- Status lights are 3 px at least. Orange is waiting, green is done.
- Text on metal is a single stroke, as if milled. It is a label, as on real hardware: the owner's name as the maker's mark, a unit's name, or the tool a chip stands for.
- Logos appear in one place: the label strip of the patch panel, at the Tools stop. Each is one colour, engraved like the other labels, and sits beside its name. It turns orange only while its row is lit. There are six at most.
- A logo goes in only if its owner's brand rules allow this use in one colour, checked on the day it is added. AWS and Azure stay as text.

## Camera and space

- One lens for the whole site: 24 degrees, which keeps parts close to their true shape.
- The camera moves along one smooth path. It never cuts, never rolls and never passes through a part.
- While there is text, the part takes the free space beside it, at 50 to 82% of its full size. It grows back when the text leaves.
- The part being discussed is sharp and lit. The others fade by 78 to 90%.
- The background is a server room far out of focus. It gets a little clearer only while there is no text.

| Window | Text | Part | Map | Screen |
|---|---|---|---|---|
| Laptop and up | Left, at most 28.75rem or 36% of the width | Right of the text | Right edge | Top right, 16rem wide |
| Upright phone or tablet | Bottom | Above the text | One button at the bottom | Top right, 12rem wide |
| Phone under 640 px tall | Bottom, supporting sentence hidden | Above | One button | Top right, 7.5rem wide |
| Sideways phone | Left, 36 to 44% | Right | One button | Top right, 12rem wide |

Side margins are `max(clamp(1.25rem, 4.4vw, 4rem), (100vw - 200vh) / 2)`, so a very wide monitor keeps everything near the middle.

## Motion

Every position in the story is a function of the scroll. Scrolling back plays the same thing in reverse, and stopping anywhere gives a complete picture.

| Name | Value |
|---|---|
| Easing for every part | `6t⁵ - 15t⁴ + 10t³`, which starts and stops with no jerk |
| Follow | The scene closes on the scroll at 7 per second, about 0.3 s to settle |
| Text in and out | 0.25 and 0.22 of a screen, moving 18 px |
| Text fully still | At least 0.6 of a screen with proof, 0.4 without |
| Heavy move | 0.3 to 0.95 of a screen |
| Gap between heavy moves | None overlap. One thing is carried at a time |
| Speed limit | Nothing moves more than 3% of the window height for each 1% of a screen scrolled |
| Length | At most 36 screens |

In the prototype 99.9% of the motion keeps the speed limit. Three places break it: a job in the bid queue (15%), the closing graphics card (13%) and an invoice that jumps as its drive closes (52%). S2, S3 and S4 fix one each. The project texts stand still for only 0.2 of a screen, and S5 gives them three times that. The room for it comes from the AI assistant, which goes from five texts to three.

Only four things run on time instead of scroll: the opening, the pointers' small drift, the diagrams on the screen, and the scroll hint. None of them moves text or changes the layout.

**Opening, 2.4 s.** The rack slides out of its row (0 to 0.65 s), turns to face the visitor (0.62 to 1.25), its units go in from the top, the server goes in on the cable (1.2 to 1.75), the screen takes its seat (1.75 to 2.25) and the lights come on. Name, role and buttons are readable from the first frame. A click, key or scroll finishes it at once. It plays once per visit, and a link to a stage skips it.

**Loading.** The parts are built in the first moments. Until they are ready, the screen shows "GETTING THE PARTS READY" with a bar, and one small line above the name says what is happening, like a terminal. The text and buttons work the whole time. Nothing else waits for the scene.

**Slow devices.** The scene draws at twice the screen's dots at most. When frames run long for two seconds it draws at fewer dots, then leaves out the far lines and small lights. If it is still slow, a line offers the plain page. With reduced motion the visitor gets the plain page with one still picture of the rack.

**Scroll hint.** 1.5 s after the opening the orange pointer takes the server's handle. Its label says "Scroll to open". It pulls the server 5 cm three times, 4 s apart, then only the label stays. Any scroll ends it.

**Handover.** When a stage ends, its part goes back the way it came, the light goes green, the orange pointer says "Checked" and the light travels on. Then the next part moves.

## The screen

A 128 by 64 dot screen in the rack's top 5U. It leaves its seat when the story starts, hangs in the corner on its cable and returns at the end. Clicking it opens the full experience.

- Letters are 5 by 7 dots, at most 20 in a line, capitals only.
- Row 3: the question this stage answers. Rows 14 to 44: one live diagram. Row 47: the career line with the current job lit. Row 55: year and company, or the project.
- During a heavy move it says what it does in two lines with a bar, for example "PULLING OUT / THE DRIVES". Moves come in fixed pairs: pulling out and pushing in, lifting off and putting back, picking up and putting back, opening and closing.
- Dots change over 4 to 16 frames, each at its own pace, so a new picture settles and never flashes.
- It swings with the scroll and tips up to 3 degrees towards the mouse. It leans against the weight when it carries something.

**The cable.** A dark lead with an orange dash running along it and a two-finger gripper at the end. It hangs slack at rest and goes tight under load. When the job changes, the gripper swings to the next part. It touches a real edge or handle, never the middle of a surface.

## The pointers

An arrow of 15 by 18 px with a name tag under its right side.

| State | Colour | Name says | Example |
|---|---|---|---|
| Working | Ink | What it does now | Moving group 3 |
| Waiting | Ink | Waiting | Waiting |
| Failed | Bad | Failed | Failed |
| Checked | Up | Checked | Checked |
| Erfanul | Hot | Erfanul, or an invitation | Talk to me |

- A name is a job ending in "-ing" or a state, 32 characters at most. It uses the words of the text beside it.
- At most four at once on a laptop and three on a phone. Two tags never overlap, and none leaves the window.
- They arrive on a light spring with a slight curve and settle in about half a second. A press shrinks the arrow to 78%.
- They sit on the part they work on and move with it.
- They are decoration to a screen reader and to the real mouse. They never cover a button.

## Interaction

| Thing | Does | Keyboard and touch |
|---|---|---|
| Scroll | Moves the story | Arrow keys, space, page keys, swipe |
| Map | Lists the stops in story order, each with a small drawing of its rack unit. Goes to a stop and shows where you are | Tab and enter. On a phone it folds into one button |
| Point on a part | Opens a panel with problem, decision, result | Tab and enter, at least 40 px tall on touch |
| Screen | Opens the full experience | Same |
| Plain page | Turns the motion off and shows everything as a document | Same, in the header |
| Light or dark | Follows the system, then remembers the choice | Same, in the header |

A panel opens like a slit of light in 0.42 s, closes with the button, escape or a click outside, and returns the focus. The address always names the current stage, so any place can be shared. The back button leaves the site and does not step through stages.

**Plain page.** The header has a "Plain page" button on every screen. It is what a visitor gets without JavaScript, with reduced motion or when the scene cannot run. It holds every word, link and panel in reading order, under one still picture of the rack. It is the short way for someone with 40 links to open.

## Found by search

- Every page has its own title, description and address on `erfanul.com`.
- The home page carries structured data for a person: name, role, place and profile links.
- All text is in the served HTML. The scene adds nothing a crawler or AI search needs.
- A link shared in chat or on LinkedIn shows a picture of the rack with name and role.
- Old addresses such as `/experience` and `/projects` lead to the matching stop.

## Decisions

| Choice | Pick | Evidence | Confidence | Trade-off |
|---|---|---|---|---|
| Scene code | Our own, on WebGL2 | The prototype script is 37 KB compressed. Three.js alone is 132 KB, and no library ships the parts | 88% | Graphics bugs are ours to fix |
| Fallback for that | OGL, 15 KB | Only if Safari or a phone fails in the device test | 80% | A dependency for setup code |
| Motion library | None | Every position comes from the scroll through one easing. GSAP is 45 KB, Motion 35, Anime.js 22 | 90% | No ready timeline tool |
| Site builder | Astro | It serves finished HTML with no script by default, and replaces React, the router and EmailJS | 85% | A new tool for the owner |
| Scene files | TypeScript, one file per part, all shared values in one file | The prototype is one dense file, and the repo is public | 85% | A rewrite, not a copy |
| Styles | Plain CSS with named values, Tailwind removed | The prototype needs 4.5 KB of styles | 80% | No utility classes |
| Tests | Playwright | Checks motion, screenshots and links in Chrome, Safari's engine and Firefox | 88% | Another tool to keep up to date |
| Contact | Email link and copy button | No form to fail, no third party that holds messages | 80% | A visitor without a mail app has to copy |
| Fonts | Barlow 400, 500, 600 and B612 Mono, 86 KB | Chosen by the owner in the prototype | 95% | The largest part of the download |

## Risks

| Risk | What we do | Slice |
|---|---|---|
| Safari or a phone draws it wrong | Test the prototype on both before S1 is specified | S0 |
| The story is too long for a busy reader | Map, plain page, facts on the first screen, 36 screen limit | S1 |
| Short pauses while scrolling, seen in three of eleven early runs, cause unknown | Find the cause before S2. Build all parts before the first scroll | S1 |
| Employer contracts limit what a page may show | The owner confirms per page. A page that fails becomes a panel | S6 |
| Tool logos clutter the panel or add little | The S5 prototype shows the patch panel with and without them, and the owner picks | S5 |
| Awards and background have no part of their own yet | S5 gives each a real part, or shows them on the whole rack | S5 |
| Old links break in the move | Test each old address on the preview before the switch | S6 |

## Acceptance criteria

These hold for every slice.

1. A script steps through the story by 1% of a screen, forwards and backwards. No visible part, text or pointer target breaks the speed limit, and both directions give the same picture.
2. No text overlaps another text, the screen, the map or a pointer tag at 320x568, 390x844, 844x390, 820x1180, 1024x768, 1440x836, 2560x1440 and 3440x1440, in light and dark.
3. A scroll through the page on a phone slowed four times has no frame over 50 ms after the opening, and at most 1% over 20 ms.
4. A first visit downloads at most 200 KB, of which 65 KB is code and styles.
5. Lighthouse mobile gives 70 or more for performance and 95 or more for accessibility and search.
6. With JavaScript off, every word and link of the content spec is in the page.
7. With the keyboard only, every link, panel and map entry can be reached and the focus is always visible.
8. Each stage passes five separate reviews with their findings fixed: UX engineer, content writer, hiring manager, technical recruiter, and a visitor with no technical background.
9. Every word on the screen, on a pointer and on a part is in the content spec.
10. The owner approves each stage in the browser.

Before release, three people who have not seen it try it for five minutes. One of them hires or recruits. They are asked who this is, which two pieces of work they remember and where the resume is.
