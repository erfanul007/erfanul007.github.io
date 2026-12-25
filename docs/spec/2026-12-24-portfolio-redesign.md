# Portfolio redesign: master spec

Status: the owner approved this spec on 2026-12-24, after approving the look, the story and the map in the prototype. This file holds the rules, the decisions and the order of work. [The stops](2026-12-24-portfolio-content.md) holds what happens at each stop, and `src/content.ts` holds the words. The owner approved S0 and S1 on the same day. No other spec is planned. A slice with an open question gets it settled and written into these two files before it is built.

Four words are used throughout. A stop is one place in the story and on the map. A slice is one unit of building that the owner approves in the browser. The rack is the server rack, where the work for companies is shown. The desk is the owner's desk, where everything personal is shown.

## Pitch

A hiring manager opens the link after reading the CV and has a few minutes. Today they get an empty page until the script runs, skill percentages and a list of cards that looks like many others. The redesign is one story. A question is sent from a terminal and travels as an orange light along a cable into a working server rack. It passes four systems the owner worked on, and each one shows the problem, what was done and the result. The answer leaves the rack, runs through a wall and arrives on the laptop at the owner's desk, where the projects, awards and degree are. Role, place, availability and resume are on the first screen, and the whole page can also be read as a plain document. It worked if a visitor can name two pieces of work after two minutes and find the resume in five seconds. The biggest risk is that the motion gets in the way of the facts.

## The story

1. **Terminal.** The site starts in a terminal that fills the window. Its lines are the real loading steps. The last one is "send the question".
2. **Rack.** The terminal fades into a server room. The question's light runs along the orange cable, and the cable draws a complete, running rack out of its row.
3. **Four systems.** The server opens. The light stops at one part for each system, oldest work first. The first three are inside the server, which then closes. The last one is at the front of the rack.
4. **Patch panel.** The skills light up row by row and build the answer. Then the screen says that it goes to the desk.
5. **Way home.** The light leaves through the patch panel. The camera follows the cable through a wall that is cut open like a drawing, and into a warm room.
6. **Desk.** The laptop opens and shows the answer. The projects, the awards, the degree and the contact follow.
7. **Terminal again.** The laptop ends on the same terminal as the start, with "say hello".

The rack is work for companies and the desk is the person. Skills may name a project as a place where a tool was used, and an award may name the company that gave it.

## Scope

Everything goes live in one release. Each slice ends with something the owner can open on a preview link.

| Slice | Holds | Needs |
|---|---|---|
| S0 Plain site | Astro, colours, type, the content file, every stop on one plain page, all windows, header, page titles and search data, old addresses, a link test and a words test, the preview link | nothing |
| S1 Engine and first system | Device test, terminal, server room, rack, opening, screen and lead, pointers, map, scroll hint, then Experience and Dental platform from start to handover, and closing the server | S0 |
| S2 Bid platform and AI assistant | Both stops | S1 |
| S3 Invoice checks | The stop | S1 |
| S4 Skills, the way home and Projects | The patch panel, the cable and the wall, the desk, the laptop and the phone, Projects and its three stops | S1 |
| S5 Awards, Education and Contact | The badge and the trophy, the notebook and the end | S4 |
| S6 Detail pages | Two pages, CareerOps and Invoice checks, written with the owner. Can run beside S2 to S5 | S0 |
| S7 Release | Share picture, analytics, the move to Cloudflare Pages | all |

S1 carries the first work stop on purpose. The scroll engine, the handover, a window and the motion test are proven on one stop before the others are built on them. Until a stop's scene is built, the map still lists it and its text shows over the closed rack, or over the desk once S4 has built it.

The preview link needs the owner's go twice: for the first push and for the Cloudflare Pages project.

The systems run in career order: Dental platform, Bid platform, AI assistant, Invoice checks. A system is named after its business, because a client's name is never published. Skills come after the four systems, so the list can point back at them. The full job list runs the other way, newest first, as on a resume.

## Out of scope

- Photo realism. The rack and the desk are clean drawings with real proportions.
- A blog on the site. One article is linked instead.
- A content editor. The text lives in one file in the repo.
- A contact form. The email address stands on the page, and no outside service holds the messages.
- A portrait. The orange pointer stands for the owner.
- Skill levels. A skill is shown next to the work it was used for.
- German text. It can come later without changing the design.
- A light theme. The story needs a dark room, where the light, the screens and the lamp can glow.
- A full room. The desk holds only what a stop needs.

## Who does what

One rule for each actor, at every stop.

| Actor | Job | Never |
|---|---|---|
| Visitor | Scrolls, which is the only clock of the story | Waits for an animation to finish |
| Orange light | Is the question. Travels to the part the story is about, then home as the answer | Disappears between the first screen and the last |
| Orange cable | Carries the light. Draws the rack out, and joins the rack to the laptop | Hangs loose without a reason |
| Screen | Moves heavy parts on its lead and asks the question of a system | Shows a fact the text does not have, or leaves the rack for the desk |
| White pointers | Do small work on small parts in the rack, named after what they do. At CareerOps two of them are AI agents | Move heavy parts, or appear without a job |
| Orange pointer | Is Erfanul. Tugs the server's handle to invite the scroll, checks a part before it goes back, and uses the laptop and the phone | Does the helpers' work |
| Lamp | Lights the desk from outside the picture | Is seen |

Heavy means anything a person would lift with two hands or a tool: the server, lid, cards, coolers and drives.

At the desk the table and the laptop stand still, and only the laptop's lid opens. A thing lifts only when a person would pick it up to show it, which is the phone.

## Colour

There is one dark theme, on the plain page too.

The page's colours are in `src/style.css` and the materials are in `src/scene/look.ts`. Wood `#4a3527` comes with the desk.

Orange is where the story is or still has to go. Green is checked. A part is orange only while the light is on it. A unit's small status light is orange until its stop is checked, then green. Copper on cables and coolers is the metal's own colour. S1 made it duller than in the prototype, so it is never mistaken for the light.

Every text colour measures 5.8:1 or better on the ground and on a surface, and is never dimmed below 4.5:1 while it can be read. A state always has a word as well as a colour. Words on parts, on the screen and on pointers belong to the drawing. Any fact among them is also in the page text.

Two long soft lights hang above the rack and show as reflections on metal. They never move, so every part is lit the same way. The desk is lit by one warm lamp outside the picture and by the laptop's own page. Each thing on the table has a soft shadow.

## Type

Barlow for words and B612 Mono for labels, in weights 400, 500 and 600. Both are free to use and served from the site, 86 KB together. B612 was drawn for cockpit screens, which fits a rack label and the terminal.

The base size is `clamp(100%, .375rem + .35vw + .65vh, 200%)`. It grows with the window's width and height and never drops below the reader's own setting. All sizes are in `rem`.

| Use | Laptop and up | Upright | Sideways phone | Weight |
|---|---|---|---|---|
| Name | 2.2 | 1.6875 | 1.6875 | 600 |
| Stop title | 1.65 | 1.3125 | 1.1875 | 600 |
| Lead sentence | 1.0625 | 1 | .875 | 400 |
| Proof rows | 1 | .9375 | .8125 | 400 |
| Buttons | .875 | .875 | .8125 | 400 |
| Labels, pointer names, points | .75 | .75 | .75 | 400 mono, 500 sans |

On a small phone the proof rows are .8125. No page text is smaller than .75rem. A title takes two lines at most, three on a small phone.

A text block has four pieces. The label is the small mono line on top. The title follows. The lead is the one or two grey sentences under it. At the start it is a bio of two. The proof rows are Problem, What I did, Result and Built with. The facts on Start are set like proof rows. At Awards and Education the rows are named after what they hold.

## Real parts

Every part is built to its real size in centimetres, from a published source that the part's file names. No part exists only for the story. A server technician should be able to name each one. Animation may show things that metal cannot, such as a message or a graph, and these are never drawn as hardware.

The rack stands complete and running from the first frame, cabled and lit. It is never put together in front of the visitor. The cabinet is 14 units tall: screen 5, patch panel 1, switch 1, server 2, blade enclosure 5. A unit is 44.45 mm, the published standard. The enclosure is drawn after the Dell PowerEdge VRTX, with four flat blades under twelve drives. The network card has the real 76 by 115 mm of its standard. The graphics card lies flat on a riser, as it does in a real server of that height.

The desk follows the same rule. It holds a laptop, a phone, a notebook with a pen, a university trophy and a hackathon badge, each at its real size. The laptop and the phone show pictures of the real products with demo data. The trophy is a gold cup with two handles, like the real one.

Detail follows the lens. A part that fills the window has its screws, contacts, chips, traces and printed marks. A part in the back has its outline and vents.

- A screw has a head, a cross slot, a shaft and a hole where it goes.
- Lines keep one width on screen at any distance, and fine patterns fade out before they can shimmer.
- Text on metal is a single stroke, as if milled. It is a label, as on real hardware: the owner's name as the maker's mark, a unit's name, the tool a chip stands for, or what an award is for. The notebook is the one exception, with handwriting.
- The label strip of the patch panel names the tools in text, engraved like the other labels. A label turns orange only while its row is lit.
- There are no tool logos. The brand rules of .NET, Python, React, RabbitMQ and PostgreSQL were checked on 2026-12-25. None clearly allows an engraved logo in one other colour, and RabbitMQ allows its name only.
- Logos in their own colours were checked on 2026-12-25 for the chips and the Skills list too. Python, LangGraph and Kotlin allow them. RabbitMQ, Azure, SQL Server, AWS, Neo4j and Docker do not without permission, and PostgreSQL not beside other logos. A list with logos on some rows looks unfinished, so tools are named in text everywhere.

## Camera and space

- One lens for the whole site, narrow enough that parts keep their true shape.
- The camera moves along one smooth path. It never cuts, never rolls and never passes through a part.
- While there is text, the part takes the free space beside it and shrinks to fit. It grows back when the text leaves.
- On the rack the text stands left of the part. At the desk it stands right of it. The change happens on the way home, where there is no text.
- The part being discussed is sharp and lit. The others fade back, also at the desk: the trophy is dim while the notebook is the subject.
- Behind the rack is a server room, and behind the desk a warm room in the evening. Both are far out of focus. They get a little clearer only while there is no text.

| Window | Is | Text | Part | Map | Screen |
|---|---|---|---|---|---|
| Laptop and up | Everything else | About a third of the width, left at the rack and right at the desk | Beside the text | Button, bottom right | Top right |
| Upright | Not sideways, and at most 800 px wide or taller than wide | Bottom. On Start the text is at the top and the rack below it | Above the text | One button at the bottom | Top right, smaller |
| Small phone | Upright and under 640 px tall | Bottom. The lead sentence is hidden where proof rows follow it. At Skills only the lit row shows, here and on a sideways phone | Above | One button | Top right, smallest |
| Sideways phone | At most 520 px tall and wider than tall. Checked first | Left, a bit over a third | Right | One button | Top right, smaller |

On a very wide monitor the side margins grow, so everything stays near the middle.

## Motion

Every move that tells the story comes from the scroll. Scrolling back plays the same thing in reverse, and stopping anywhere gives a complete picture.

| Name | Value |
|---|---|
| Easing | One curve for every part, with a soft start and a soft stop |
| Text fully still | At least 0.6 of a screen with proof rows, 0.4 without |
| One thing at a time | The lead carries one heavy part at a time. A part it lets go of stays where it is, as in an exploded drawing |
| Speed limit | No part moves across the window by more than 3% of the window's height for each 1% of a screen scrolled. Camera moves count |
| Length | About 44 screens. A guide, not a limit: the story and its details come first |

A jump from the map is a fast scroll. The story plays through on the way and nothing cuts.

Two kinds of things run on a clock instead. None of them moves text or changes the layout, and a test can freeze them all.

- **Loops:** fans, the dash on the lead, the pictures on the screen, documents on the processor, invoices on the drives. A loop shows work going on, so any moment of it is a complete picture.
- **Settling:** the scene catching up with the scroll, pointers, dots, a window opening, the opening and the scroll hint.

**Terminal.** The site starts in a terminal that fills the window. It names the owner and the role, then lists the real steps as they finish: fonts, light and materials, the two rooms, the server parts, the desk parts, the project pictures. A bar at the bottom shows the share that is done. No line is made up and no step is slowed down by more than a blink. It shows on every load of the story, also at a stop, for at least 1 second, so a quick reload does not only flash it. When everything is there it types "send the question" and fades out over the scene. In the prototype this took 1.6 seconds on the owner's laptop. The header with the resume stays usable above it. A click, key or scroll skips it as soon as the first screen can be drawn. After 6 seconds it goes away in any case. If the scene is still not ready then, the visitor gets the plain page, and the header button offers the story once it is ready.

**Opening.** It lasts about 2 seconds. The light runs along the cable, the cable goes tight and draws the rack out of its row, and the rack turns to face the visitor. Name, role and buttons come in as it moves. A click, key or scroll finishes it at once. A link to a stop, or a reload there, goes from the terminal straight to that stop.

**Parts still loading.** After a skip, on a repeat visit or from a link to a stop, the text shows at once. Until every part is built, the rack's screen says GETTING THE PARTS READY with a bar and the light has not set off.

**Slow devices.** The scene looks at 90 frames at a time. When a third of them take longer than 25 ms, it draws with 1.5 and then 1.2 dots per pixel instead of 2, and then leaves out the far lines and small lights. If a third still take longer than 40 ms, one line offers the plain page. A Pixel 8a has about one frame in twenty over 17 ms and stays far from the first step.

**Scroll hint.** 1.5 seconds after the opening the orange pointer takes the server's handle. Its label says "Scroll to open". It pulls the server out a little, up to three times, 4 seconds apart, then only the label stays. Any scroll ends it.

**Handover.** When a part that was taken out or opened is about to go back, the orange pointer comes to it, turns green and says "Checked", and the part's status light goes green with it. The part then goes back the way it came and the light travels on. Then the next part moves.

## The screen

A dot screen of 128 by 64 dots in the rack's top 5 units. It leaves its seat when the story starts, hangs in the corner on its lead for the four systems, and returns when Skills begins. It does not come to the desk. Clicking it opens All my jobs, and on a laptop a line under it says so.

- Capitals only, 21 letters a line at most.
- From top to bottom: one or two lines of words, one picture, four bars that fill as the systems are checked, and one bottom line with the name of the system, for example "DENTAL PLATFORM". No words give a number of systems, because the story shows a selection.
- At a system the top line is the question the stop answers.
- During a heavy move it says what it does in two lines with a bar, for example "LIFTING OFF / THE LID". Every way out has one way back: pulling out and pushing in, lifting off and putting back, picking up and putting back, opening and closing.
- Dots change one by one over a moment, so a new picture settles and never flashes.
- It swings with the scroll, tips slightly towards the mouse and leans against the weight when it carries something.
- It is a picture to a screen reader. Every fact on it is also in the page text, so nothing is lost where the screen is too small to read. On a small phone it shows the same words and pictures at 120 pixels wide.

**The lead.** A dark lead with a moving orange dash and a two-finger gripper at the end. With nothing to move it hangs straight down below the screen, always inside the window. A jump leaves it there, however many moves it passes. It is slack when it takes a part and goes tight under load. When the job changes, the gripper swings to the next part. It grips a real edge or handle, never the middle of a surface.

## The pointers

A small arrow with a name tag under its right side. It scales with the text.

| State | Colour | Name says |
|---|---|---|
| Working | Ink | The job, with a verb ending in "-ing" |
| Waiting | Ink | Waiting |
| Failed | Bad | Failed |
| Checked | Up | Checked |
| Erfanul | Hot | Erfanul, or an invitation |

- A name is 34 characters at most, the length of the longest skill row with its verb. Where the text beside it has a word for the job, the name uses that word.
- At most four white pointers and the orange one at once. In an upright window helpers have no name tag where a button needs the room. The orange pointer has none at the email button when its name would cover the text or the buttons.
- Two tags never overlap, and none leaves the window or covers a button.
- They live in the orange light. A pointer leaves it small and orange, flies to its part with a short trail on a light spring with a slight curve, and turns to its own colour as it arrives after about half a second. Its name appears only then. Several leave one after another.
- When the job is done the name goes first, and the pointer flies back and shrinks into the light. The light swells for a moment each time one leaves or comes home. A jump calls all of them home.
- Each kind of job has its own way to move and a small picture before its name. At a screw the arrow turns in short strokes, and so does the screw in its name. Beside a group it walks in small steps. Both follow the scroll and pause with it. Erfanul goes around the part once, clicks it, and a ring and a check mark show that it is checked.
- A press shrinks the arrow for a moment.
- At the desk only the orange pointer works. It clicks the browser tabs and the phone, as a person would. The two AI agents appear at CareerOps alone, because agents really work in that app.
- They sit on the part they work on and move with it.
- They are decoration to a screen reader and to the real mouse.

## Interaction

| Thing | Does | Keyboard and touch |
|---|---|---|
| Scroll | Moves the story | Arrow keys, space, page keys, swipe |
| Map | Shows where you are and jumps to any stop. Experience holds the four systems and Projects holds the three projects. One small button at the bottom right names the stop and opens a panel in two columns, the same on every screen. An orange line around the button shows how far the story is. It starts at the top left and closes at the end. In the open map the same line runs down beside the names | Tab and enter, large enough for a thumb |
| Names on the open server | The four names at Experience are links. A click travels to the stop, as from the map, and the browser's back button returns to the open server. The name and its line turn orange when pointed at | Tab and enter, large enough for a thumb |
| Detail button | A small round button on a part. Opens a window with problem, decision and result | Tab and enter, large enough for a thumb. Tab brings its stop into view first |
| All my jobs | A button at Experience, and the screen itself. Opens the full job list | Tab and enter |
| All skills, All projects | Buttons at Skills, at Projects, at ReonSight AI and at ExpenseXpert. Open the full lists | Tab and enter |
| System design | A button at a stop that has a detail page, in the place of All projects, because a small phone has no room for three. Opens the page in the same tab, and its last button leads back to the stop | Tab and enter |
| Resume | Opens the PDF from any stop, in a new tab | In the header |
| Link to another site | Opens in a new tab, so the reader keeps their place | Tab and enter |
| Plain page | Turns the motion off and shows everything as a document | In the header |

Every window looks and works the same, on the rack and at the desk. Its name is written in dots across the top, and a name over 17 letters gets smaller dots. The full lists carry the name of their button. It opens like a slit of light, closes with the button, escape or a click outside, and returns the focus.

The story is one page. The address ends in the current stop's name in small letters, such as `#bid`, so any place can be shared. The back button leaves the site and does not step through stops.

**Plain page.** It is the same address with the motion off. It holds all site text in reading order. A window is a section that opens in place. From S1 on it starts with one still picture of the rack, and a button in the header switches between plain page and story. The choice lasts for the visit. Its text makes sense without the scene. A visitor without JavaScript or with reduced motion starts on the plain page.

## Found by search

- Every page has its own title, description and address on `erfanul.com`.
- The home page carries structured data for a person: name, role, place and profile links.
- A link shared in chat or on LinkedIn shows a picture of the rack with name and role.
- The terminal is drawn over the finished page, so a crawler reads the page and never the terminal.
- The old addresses lead to their stops: `/experience` to Experience, `/projects` to Projects, `/skills` to Skills, `/education` to Education, `/contact` to Contact.

## Decisions

| Choice | Pick | Options and evidence | Confidence | What would raise it | Trade-off |
|---|---|---|---|---|---|
| Setting | A rack for company work and a desk for the person, joined by one cable | The options were the rack alone, a full room and one desk. The owner saw all three. The rack alone had no place for a person, and the room had too many things | 90% | | Two places to build |
| Naming | A system is named after its business | "Single sign-on" and "Messaging" are techniques, and a client's name is never published | 90% | | The technique, such as single sign-on, is named in the stop's text and in All skills |
| Theme | One dark theme | The prototype first had two. The light, the screens and the lamp only glow in the dark, and every colour and picture was checked twice | 85% | The test with three people | A visitor who prefers light pages gets a dark one |
| Map button | One labelled button on every screen | Thin marks on a laptop were quiet, but nothing said that they are a menu, and they opened by hover, which a touch screen lacks. In the header the button crowds a small phone and the panel covers the dot screen | 80% | The test with three people | A laptop needs a click to see the whole list |
| Progress | A line around the map button | Around the whole screen it competed with the orange light, and phones hide parts of the edges. Along the top it is easy to read, but it says nothing about the place | 80% | The test with three people | It is quiet, so some visitors may not notice it at first |
| Glass | Dark smoked glass on the map, its button and every window: nearly black, with the blurred colours of the scene glowing through. The scene behind a window goes slightly out of focus | A darker version looked solid, and a lighter one looked grey. Plain CSS does it in every browser. The libraries need React, and their bending of light is only sure to work in browsers built on Chromium. Names on the parts and helper labels stay solid, because they move. A visitor who asks for less transparency gets solid panels | 95% | | On a Pixel 8a the open map and an open window draw 60 frames a second, the same as solid panels. Words need 4.5 to 1 contrast over the brightest part, so the glow is held back |
| Loading | A full-screen terminal with real steps | The other option was a small line above the name while the rack waits. The owner wanted every part ready before the story starts. On a Pixel 8a the terminal is gone after 1.6 seconds. Lighthouse mobile gave 100 in seven of eight runs and 78 in one | 85% | The test with three people | The name is readable, but the facts wait behind the terminal |
| Systems in the story | Dental platform, Bid platform, AI assistant, Invoice checks | Safety software had the weakest result, and its part was the only one outside the open server. Its job stays in All my jobs with every bullet | 75% | The test with three people | The newest .NET job needs a click |
| Awards and Education | Every award at the badge and the trophy. Then the degree, teaching and community at the notebook | Education before Awards split the awards from the projects they grew out of. The notebook lies in front of the trophy, so the camera does not cross the desk again | 80% | The test with three people | The notebook is no longer beside the phone |
| Tools | A Built with row of up to five flat chips, at every system and project | Chips under the lead came before the story, and plain words were easy to miss | 85% | The test with three people | On an upright or sideways phone the chips stand without the label, and a small phone shows them only in the full lists |
| Featured projects | CareerOps, ReonSight AI and ExpenseXpert | Paceframe has the same stack as CareerOps and moves to All projects | 85% | The test with three people | Paceframe needs a click |
| Scene code | Our own, on WebGL2 | Measured on 2026-12-24 with only the parts we would use: the prototype script is 51 KB compressed, Three.js 132 KB. No library ships the parts. The device test below passed, and the rebuilt scene is 27 KB | 90% | | Graphics bugs are ours to fix |
| Device test | No graphics library | On 2026-12-24 the prototype drew the same picture in Chrome on a Pixel 8a and in the Firefox, WebKit and Chromium engines on a Mac. On the phone nine of ten frames took 16.9 ms and the longest 50.6. The rebuilt story draws less: in twelve swiped passes nine of ten frames took at most 17 ms and the longest 34. With the glass added, nine of ten frames still took 17 ms. In three passes one frame took 50.4 ms and no other more than 34. The owner checked the preview in Safari and it looked right | 95% | | |
| Motion library | None | Every story move comes from the scroll through one curve. GSAP is 45 KB, Motion 35, Anime.js 22 | 90% | | No ready timeline tool |
| Site builder | Astro | The options were Astro, React with pre-rendered pages, and hand-written HTML. Astro serves finished HTML with no script by default, and replaces React, the router and EmailJS | 85% | S0 built and measured | A new tool for the owner |
| Scene files | TypeScript, one file per part, shared values in one file | The prototype is one dense file, and the repo is public. The first stop is rebuilt this way | 90% | | A rewrite, not a copy |
| Styles | Plain CSS with named values, Tailwind removed | The other option was to keep Tailwind. The prototype needs 4.5 KB of styles | 80% | S0 built | No utility classes |
| Tests | Playwright | The other option was checking by hand. It can step the scroll, compare pictures and check links in three browser engines. The motion test runs since S1 | 90% | | It does not replace a real iPhone |
| Documents | Two specs and no spec per slice | The other option was one spec for each slice. Three separate reviews found that slice specs would repeat these two files | 80% | S1 built from these two files alone | The second file is long, and is read stop by stop |

## Risks

| Risk | What we do | Slice |
|---|---|---|
| Safari or a real phone draws it wrong | Run the prototype on both before any scene code is written. If it fails, add OGL, a 15 KB graphics library, for the setup code | S1 |
| Short pauses while scrolling on a phone | Most of them came from tags and buttons that repainted the page under them. They have layers of their own now, and parts outside the window are not drawn. The phone check repeats for each slice | S1 to S5 |
| Some moves in the prototype reach 4% instead of 3% on the speed limit | Each is slowed down when its stop is rebuilt. The most in S1 is 2.9% | S2 to S5 |
| The terminal holds a visitor on a slow phone, or lowers the Lighthouse score | Measure both on the built site. If a phone regularly needs more than 3 seconds, the desk parts and pictures load after the opening | S1, S4 |
| Ten of the 16 texts between Start and Contact stand still too briefly in the prototype. The project, award and education texts hold for about 0.2 of a screen | They get the time the Motion table gives. That adds 3 screens to the 36.5 of the prototype | S2 to S5 |
| The story is too long for a busy reader | Facts on the first screen, map, the three full lists, plain page, about 44 screens. The test with three people decides | Before release |
| The prototype is the only record of the tuned shapes | With the owner's agreement, the local branch `prototype/portfolio` stays unpushed until every stop is rebuilt and approved, then it is deleted | S1 to S5 |
| A detail page cannot show a problem, the options, a decision and a result | It stays a window, and the link is left out | S6 |
| A product picture shows private data | Pictures use demo data only, and the owner checks each one | S4 |
| The dot screen cannot be read on a small phone | Its words are in the page text | S1 |
| Old links break in the move | Test each old address on the preview before the switch | S7 |

## Acceptance criteria

For every slice:

1. With JavaScript off, every text that the site's content file holds for the slice's stops is in the built page. A Playwright test compares the two. In S0 the content file is checked once against the stops file.
2. A Playwright test finds no page text overlapping other text, the map, the screen or a pointer tag at 320x568, 390x844, 844x390, 820x1180, 1024x768, 1440x836, 2560x1440 and 3440x1440, at each stop.
3. With the keyboard only, every link, window and map entry that exists so far can be reached, at every stop, and the focus is always visible.
4. Lighthouse mobile on the built site gives 70 or more for performance and 95 or more for accessibility and search.
5. The owner approves it on the preview link.

Before the owner sees a slice, it is reviewed once from five views: UX engineer, content writer, hiring manager, technical recruiter, and a visitor with no technical background. Each finding is fixed or rejected with a reason.

Per slice:

| Slice | Done when |
|---|---|
| S0 | The plain page holds every stop, every window and the three full lists. Each old address leads to its stop. The person data passes the checker at validator.schema.org. The first visit downloads at most 150 KB, compressed with Brotli, fonts included |
| S1 | The prototype has run on an iPhone in Safari, an Android phone and desktop Safari and Firefox, and the result is written into Decisions. A Playwright script steps from Start to the end of Dental platform by 1% of a screen, forwards and backwards, with loops and settling frozen. A test hook sets the story position directly and returns the middle of each visible part in pixels. No part breaks the speed limit, each text stands still as long as the Motion table says, and the same position gives the same picture in both directions. On the owner's phone, the page's own frame log shows nine of ten frames within 17 ms and none over 50 ms during one full scroll after the opening. The address ends in the current stop, and the back button leaves the site. The first visit, scene code included, downloads at most 200 KB with Brotli. Code and styles are at most 65 KB of that |
| S2 to S5 | The same script and the same phone check pass through the slice's stops. Every window of the slice opens and closes by mouse, touch and keyboard. The first visit downloads at most 200 KB until S3 and at most 300 KB from S4, with the project pictures included. After S5 the story is about 44 screens long |
| S6 | Each page shows a problem, the options, a decision and a result, with a diagram where it helps, and the owner has approved its text |
| S7 | Every old address works on the new host, and `erfanul007.github.io` links still lead to the site. The share picture shows in a LinkedIn and a chat preview. Cloudflare Web Analytics counts a visit, and Google Tag Manager is gone |

Before release, three people who have not seen it get two minutes each. One of them hires or recruits. It passes when all three find the resume within five seconds of being asked and at least two can name two pieces of work.
