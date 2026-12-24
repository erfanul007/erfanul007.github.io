# Portfolio redesign: master spec

Status: draft, waiting for the owner. This file holds the rules, the decisions and the order of work. [The stops](2026-12-24-portfolio-content.md) holds what happens and what is written at each stop. No other spec is planned. A slice with an open question gets it settled and written into these two files before it is built.

Two words are used throughout. A stop is one place in the story and on the map. A slice is one unit of building that the owner approves in the browser.

## Pitch

A hiring manager opens the link after reading the CV and has a few minutes. Today they get an empty page until the script runs, skill percentages and a list of cards that looks like many others. The redesign is one server rack that opens as they scroll. Each part shows one piece of real work with the problem, what was done and the result. Role, place, availability and resume are on the first screen, and the whole page can also be read as a plain document. It worked if a visitor can name two pieces of work after two minutes and find the resume in five seconds. The biggest risk is that the motion gets in the way of the facts.

## Scope

Everything goes live in one release. Each slice ends with something the owner can open on a preview link.

| Slice | Holds | Needs |
|---|---|---|
| S0 Plain site | Astro, colours, type, the content file, every stop on one plain page, panels, header, light and dark, page titles and search data, old addresses, a link test and a words test, the preview link | nothing |
| S1 Engine and first stop | Device test, room, rack, opening, loading, screen and cable, pointers, map, scroll hint, then the Experience stop and Single sign-on from start to handover | S0 |
| S2 Bid platform and AI assistant | Both stops, then closing the server | S1 |
| S3 Messaging and invoice checks | Both stops | S1 |
| S4 Projects and ending | Projects, tools, awards and background, contact, the rack goes back | S1 |
| S5 Detail pages | Up to four pages, written with the owner. Can run beside S2 to S4 | S0 |
| S6 Release | Share picture, analytics, the move to Cloudflare Pages | all |

S1 carries the first work stop on purpose. The scroll engine, the handover, a panel and the motion test are proven on one stop before the others are built on them. Until a stop's scene is built, the map still lists it and its text shows over the closed rack.

The preview link needs the owner's go twice: for the first push and for the Cloudflare Pages project.

The story runs in career order: Single sign-on, Bid platform, AI assistant, Messaging, Invoice checks. Projects, Tools, Awards and background, and Contact follow. Tools come after the projects because the tools list names them.

## Out of scope

- Photo realism. The rack is a clean drawing with real proportions.
- A blog on the site. Two articles are linked instead.
- A content editor. The text lives in one file in the repo.
- A contact form. An email link cannot fail, and no outside service holds the messages.
- A portrait. The orange pointer stands for the owner.
- Skill levels. A tool is shown next to the work it was used for.
- German text. It can come later without changing the design.

## Who does what

One rule for each actor, at every stop.

| Actor | Job | Never |
|---|---|---|
| Visitor | Scrolls, which is the only clock of the story | Waits for an animation to finish |
| Screen | Holds the cable, moves heavy parts, asks the question of a work or project stop | Shows a fact the text does not have |
| White pointers | Do small work on small parts, named after what they do | Move heavy parts, or appear without a job |
| Orange pointer | Is Erfanul. Presses the power button, tugs the server's handle to invite the scroll, checks a part before it goes back, and points to contact | Does the helpers' work |
| Orange light | Travels to the part the story is about | Leaves the rack |

Heavy means anything a person would lift with two hands or a tool: the rack, server, lid, cards, coolers, drives and blades.

## Colour

| Name | Dark | Light | Used for |
|---|---|---|---|
| Ground | `#0c0e10` | `#e7e6e1` | Page |
| Surface | `#16191b` | `#f4f3ef` | Panels, buttons, map |
| Ink | `#e9ecec` | `#191c1d` | Headings, facts, white pointers |
| Soft | `#9aa3a6` | `#555c5e` | Supporting text |
| Line | `#2a3033` | `#c3c3bc` | Borders |
| Hot | `#ff8a4c` | `#ad3f0b` | The light, the current stop, proof labels, Erfanul |
| Up | `#5fd39a` | `#12704a` | Checked |
| Bad | `#ff5a5f` | `#b3202c` | Failed |

Orange is where the story is or still has to go. Green is checked. A part is orange only while the light is on it. A unit's small status light is orange until its stop is checked, then green. Copper on cables and coolers is the metal's own colour and is duller than the light.

Page text measures 4.8:1 or better on the ground and is never dimmed below 4.5:1 while it can be read. A state always has a word as well as a colour. Words on parts, on the screen and on pointers belong to the drawing. Any fact among them is also in the page text.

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

Two long soft lights hang above the rack and show as reflections on metal. They never move, so every part is lit the same way.

These tables record what the owner approved in the prototype. A value changes here first and then in the code.

## Type

Barlow for words and B612 Mono for labels, in weights 400, 500 and 600. Both are free to use and served from the site, 86 KB together. B612 was drawn for cockpit screens, which fits a rack label.

The base size is `clamp(100%, .375rem + .35vw + .65vh, 200%)`. It grows with the window's width and height and never drops below the reader's own setting. All sizes are in `rem`.

| Use | Laptop and up | Upright | Sideways phone | Weight |
|---|---|---|---|---|
| Name | 2.2 | 1.6875 | 1.6875 | 600 |
| Stop title | 1.65 | 1.3125 | 1.1875 | 600 |
| Lead sentence | 1.0625 | 1 | .875 | 400 |
| Proof rows | 1 | .9375 | .8125 | 400 |
| Buttons | .875 | .875 | .8125 | 400 |
| Labels, pointer names, points | .75 | .75 | .75 | 400 mono, 500 sans |

No page text is smaller than .75rem. A title takes two lines at most, three on a small phone.

A text block has four pieces. The label is the small mono line on top. The title follows. The lead sentence is the one grey sentence under it. The proof rows are Problem, What I did and Result. The facts on Start are set like proof rows.

## Real parts

Every part is built to its real size in centimetres, from a published source that the part's file names. No part exists only for the story. A server technician should be able to name each one. Animation may show things that metal cannot, such as a message or a graph, and these are never drawn as hardware.

The cabinet is 14 units tall: screen 5, patch panel 1, switch 1, server 2, blades 5. The graphics card lies flat on a riser, as it does in a real server of that height.

Detail follows the lens. A part that fills the window has its screws, contacts, chips, traces and printed marks. A part in the back has its outline and vents.

- A screw has a head, a cross slot, a shaft and a hole where it goes.
- Lines keep one width on screen at any distance, and fine patterns fade out before they can shimmer.
- Text on metal is a single stroke, as if milled. It is a label, as on real hardware: the owner's name as the maker's mark, a unit's name, or the tool a chip stands for.
- Logos appear in one place: the label strip of the patch panel, at the Tools stop. Each is one colour, engraved like the other labels, and sits beside its name. It turns orange only while its row is lit.
- A logo goes in only if its owner's brand rules allow this use in one colour, checked on the day it is added. AWS and Azure stay as text.

## Camera and space

- One lens for the whole site, narrow enough that parts keep their true shape.
- The camera moves along one smooth path. It never cuts, never rolls and never passes through a part.
- While there is text, the part takes the free space beside it and shrinks to fit. It grows back when the text leaves.
- The part being discussed is sharp and lit. The others fade back.
- The background is a server room far out of focus. It gets a little clearer only while there is no text.

| Window | Is | Text | Part | Map | Screen |
|---|---|---|---|---|---|
| Laptop and up | Everything else | Left, about a third of the width | Right of the text | Right edge | Top right |
| Upright | Not sideways, and at most 800 px wide or taller than wide | Bottom | Above the text | One button at the bottom | Top right, smaller |
| Small phone | Upright and under 640 px tall | Bottom, lead sentence hidden | Above | One button | Top right, smallest |
| Sideways phone | At most 520 px tall and wider than tall. Checked first | Left, a bit over a third | Right | One button | Top right, smaller |

On a very wide monitor the side margins grow, so everything stays near the middle.

## Motion

Every position of a part comes from the scroll. Scrolling back plays the same thing in reverse, and stopping anywhere gives a complete picture.

| Name | Value |
|---|---|
| Easing | One curve for every part, with a soft start and a soft stop |
| Text fully still | At least 0.6 of a screen with proof rows, 0.4 without |
| One thing at a time | The cable carries one heavy part at a time. A part it lets go of stays where it is, as in an exploded drawing |
| Speed limit | No part moves across the window by more than 3% of its height for each 1% of a screen scrolled. Camera moves count |
| Length | At most 36 screens |

A jump from the map is a fast scroll. The story plays through on the way and nothing cuts.

A few small things keep their own time: the scene catching up with the scroll, the pointers settling, the dots of the screen changing, a panel opening, the opening and the scroll hint. None of them moves text or changes the layout.

**Opening.** It lasts about 2 seconds. The rack slides out of its row and turns to face the visitor, its units go in from the top and the server goes in on the cable. Four helpers plug its cables, the screen takes its seat, and the orange pointer presses the power button. Name, role and buttons are readable from the first frame and work the whole time. If the parts are still being built after 2 seconds, the opening is left out and the rack appears at rest when it is ready. A click, key or scroll finishes it at once. It plays once per browser session, and a link to a stop skips it.

**Loading.** The parts are built in the first moments. Until they are ready, one small line above the name says what is happening, like a terminal, and the screen shows a bar when it appears. If the scene cannot start, the visitor is on the plain page already and loses nothing.

**Slow devices.** When frames stay long, the scene first draws fewer dots, then leaves out the far lines and small lights. If it is still slow, one line offers the plain page. The numbers for "long" are set in S1 on a real phone.

**Scroll hint.** 1.5 seconds after the opening the orange pointer takes the server's handle. Its label says "Scroll to open". It pulls the server out a little three times, 4 seconds apart, then only the label stays. Any scroll ends it.

**Handover.** When a part that was taken out or opened is about to go back, the orange pointer comes to it, turns green and says "Checked". The part then goes back the way it came, its status light goes green and the light travels on. Then the next part moves.

## The screen

A dot screen of 128 by 64 dots in the rack's top 5 units. It leaves its seat when the story starts, hangs in the corner on its cable and returns at the end. Clicking it opens the All roles panel.

- Capitals only, 21 letters a line at most.
- From top to bottom: one or two lines of words, one picture, the career line with the current role lit, and one bottom line that says where this is.
- At a work or project stop the top line is the question the stop answers.
- During a heavy move it says what it does in two lines with a bar, for example "PULLING OUT / THE DRIVES". Every way out has one way back: pulling out and pushing in, lifting off and putting back, picking up and putting back, opening and closing, bringing out and putting back.
- Dots change one by one over a moment, so a new picture settles and never flashes.
- It swings with the scroll, tips slightly towards the mouse and leans against the weight when it carries something.
- It is a picture to a screen reader. Every fact on it is also in the page text, so nothing is lost where the screen is too small to read.

**The cable.** A dark lead with a moving orange dash and a two-finger gripper at the end. It hangs slack at rest and goes tight under load. When the job changes, the gripper swings to the next part. It grips a real edge or handle, never the middle of a surface.

## The pointers

A small arrow with a name tag under its right side. It scales with the text.

| State | Colour | Name says |
|---|---|---|
| Working | Ink | The job, with a verb ending in "-ing" |
| Waiting | Ink | Waiting |
| Failed | Bad | Failed |
| Checked | Up | Checked |
| Erfanul | Hot | Erfanul, or an invitation |

- A name is 32 characters at most. Where the text beside it has a word for the job, the name uses that word.
- At most four white pointers and the orange one at once. In an upright window at most two of them carry a name tag.
- Two tags never overlap, and none leaves the window or covers a button.
- They arrive on a light spring with a slight curve and settle in about half a second. A press shrinks the arrow for a moment.
- They sit on the part they work on and move with it.
- They are decoration to a screen reader and to the real mouse.

## Interaction

| Thing | Does | Keyboard and touch |
|---|---|---|
| Scroll | Moves the story | Arrow keys, space, page keys, swipe |
| Map | Lists the stops in story order and shows where you are. A stop with a rack unit has a small drawing of it | Tab and enter. On a phone it folds into one button |
| All roles | A button under Experience in the map, and the screen itself. Opens the panel with every role | Tab and enter |
| Point on a part | Opens a panel with problem, decision, result | Tab and enter, large enough for a thumb. Tab brings its stop into view first |
| Plain page | Turns the motion off and shows everything as a document | In the header |
| Light or dark | Follows the system, then remembers the choice | In the header |

A panel opens like a slit of light, closes with the button, escape or a click outside, and returns the focus.

The story is one page. The address ends in the current stop's name in small letters, such as `#bid-platform`, so any place can be shared. The back button leaves the site and does not step through stops.

**Plain page.** It is the same address with the motion off. It holds all site text in reading order. A panel is a section that opens in place. From S1 on it starts with one still picture of the rack, and a button in the header switches between plain page and story. The choice lasts for the visit. A visitor without JavaScript or with reduced motion starts on the plain page.

## Found by search

- Every page has its own title, description and address on `erfanul.com`.
- The home page carries structured data for a person: name, role, place and profile links.
- A link shared in chat or on LinkedIn shows a picture of the rack with name and role.
- The old addresses lead to their stops: `/experience` to Experience, `/projects` to Projects, `/skills` to Tools, `/education` to Awards and background, `/contact` to Contact.

## Decisions

| Choice | Pick | Options and evidence | Confidence | What would raise it | Trade-off |
|---|---|---|---|---|---|
| Scene code | Our own, on WebGL2 | Measured on 2026-12-24 with only the parts we would use: the prototype script is 37 KB compressed, Three.js 132 KB. No library ships the parts | 88% | The device test in S1 | Graphics bugs are ours to fix |
| Motion library | None | Every position comes from the scroll through one curve. GSAP is 45 KB, Motion 35, Anime.js 22 | 90% | | No ready timeline tool |
| Site builder | Astro | The options were Astro, React with pre-rendered pages, and hand-written HTML. Astro serves finished HTML with no script by default, and replaces React, the router and EmailJS | 85% | S0 built and measured | A new tool for the owner |
| Scene files | TypeScript, one file per part, shared values in one file | The prototype is one dense file, and the repo is public | 85% | The first stop rebuilt in S1 | A rewrite, not a copy |
| Styles | Plain CSS with named values, Tailwind removed | The other option was to keep Tailwind. The prototype needs 4.5 KB of styles | 80% | S0 built | No utility classes |
| Tests | Playwright | The other option was checking by hand. It can step the scroll, compare pictures and check links in three browser engines | 88% | The motion test running in S1 | It does not replace a real iPhone |
| Documents | Two specs and no spec per slice | The other option was one spec for each slice. Three separate reviews found that slice specs would repeat these two files | 80% | S1 built from these two files alone | The second file is long, and is read stop by stop |

## Risks

| Risk | What we do | Slice |
|---|---|---|
| Safari or a real phone draws it wrong | Run the prototype on both before any scene code is written. If it fails, add OGL, a 15 KB graphics library, for the setup code | S1 |
| Short pauses while scrolling, seen in three of eleven early runs, cause unknown | Find the cause in the same test. Build all parts before the first scroll | S1 |
| Three moves in the prototype break the speed limit: a document in the bid queue, the closing graphics card and an invoice as its drive closes | Each is slowed down when its stop is rebuilt | S2, S3 |
| Project texts stand still too briefly in the prototype | They get three times the scroll. The AI assistant has three texts, two fewer than in the prototype, to make room | S4 |
| The story is too long for a busy reader | Facts on the first screen, map, All roles, plain page, 36 screen limit. The test with three people decides | Before release |
| The prototype is the only record of the tuned shapes | With the owner's agreement, its local branch stays unpushed until the slice that rebuilds each stop is approved | S1 to S4 |
| A detail page cannot show a problem, the options, a decision and a result | It stays a panel | S5 |
| Tool logos clutter the panel or add little | The owner sees the patch panel with and without them and picks | S4 |
| Awards and background have no part of their own | They share one stop on the whole rack. S4 may give them a real part | S4 |
| The dot screen cannot be read on a small phone | Its words are in the page text. S1 decides what it shows at that size | S1 |
| A five-unit enclosure for four blades may not exist | Check against a maker's drawing, and change the unit count if needed | S4 |
| Old links break in the move | Test each old address on the preview before the switch | S6 |

## Acceptance criteria

For every slice:

1. With JavaScript off, all site text that the stops file gives for the slice's stops is in the page. A Playwright test compares the two.
2. A Playwright test finds no page text overlapping other text, the map, the screen or a pointer tag at 320x568, 390x844, 844x390, 820x1180, 1024x768, 1440x836, 2560x1440 and 3440x1440, in light and dark, at each stop.
3. With the keyboard only, every link, panel and map entry that exists so far can be reached and the focus is always visible.
4. Lighthouse mobile on the built site gives 70 or more for performance and 95 or more for accessibility and search.
5. The owner approves it on the preview link.

Before the owner sees a slice, it is reviewed once from five views: UX engineer, content writer, hiring manager, technical recruiter, and a visitor with no technical background. Each finding is fixed or rejected with a reason.

Per slice:

| Slice | Done when |
|---|---|
| S0 | The plain page holds every stop, every panel, All roles and the Full list. Each old address leads to its stop. The person data passes the checker at validator.schema.org. The first visit downloads at most 150 KB, compressed with Brotli, fonts included |
| S1 | The prototype has run on an iPhone in Safari, an Android phone and desktop Safari and Firefox, and the result is written into Decisions. A Playwright script steps from Start to the end of Single sign-on by 1% of a screen, forwards and backwards, with the timed things frozen. No part breaks the speed limit, each text stands still as long as the Motion table says, and the same scroll position gives the same part positions within one pixel in both directions. On the owner's phone, the page's own frame log shows nine of ten frames within 17 ms and none over 50 ms during one full scroll after the opening. The address ends in the current stop, and the back button leaves the site. The first visit, scene code included, downloads at most 200 KB with Brotli. Code and styles are at most 65 KB of that |
| S2 to S4 | The same script and the same phone check pass through the slice's stops. Every panel of the slice opens and closes by mouse, touch and keyboard. The download limit still holds. After S4 the story is at most 36 screens long |
| S5 | Each page shows a problem, the options, a decision and a result in 700 words at most with one diagram, and the owner has approved its text |
| S6 | Every old address works on the new host, and `erfanul007.github.io` links still lead to the site. The share picture shows in a LinkedIn and a chat preview. Cloudflare Web Analytics counts a visit, and Google Tag Manager is gone |

Before release, three people who have not seen it get two minutes each. One of them hires or recruits. It passes when all three find the resume within five seconds of being asked and at least two can name two pieces of work.
