# Portfolio redesign: the stops

Status: the owner approved this spec on 2026-12-24. The words of the site are in [`src/content.ts`](../../src/content.ts): every stop, window and full list. Every line of it needs the owner's approval before it ships. This file says what happens at each stop. The words on the screen, the pointers and the parts are part of the drawing. The rules these stops follow are in [the master spec](2026-12-24-portfolio-redesign.md).

## How it is written

- For a reader who does not write software. The everyday word comes first, and the technical name follows where a hiring manager looks for it.
- A system has a label with the name of its business, the company and the years, a title, one lead sentence and three proof rows: Problem, What I did, Result.
- A window has the rows Problem, Solution, Result, unless other rows fit its content better.
- The start is a short bio, and the numbers stand at their stop. A fact is on the page once, apart from the job bullets.
- Titles say what the block is about. The story is told by the scene, the screen and the pointers.
- A result without a measurement says what changed.
- One name for one thing. The map, the text, the screen and the pointers use the same words. The pointers are "helpers". Software that acts for a user is an "AI agent".
- Numbers are written out: 100,000+. The resume's own bullets keep their form.
- The text makes sense on the plain page, where there is no light to follow.

## Where to find what

What a hiring manager or recruiter looks for, and the clicks it takes on a laptop. The map button adds one.

| Looking for | Where | Clicks |
|---|---|---|
| Role, place, availability, permit, years, main stack | Start | 0 |
| Resume, email, GitHub, LinkedIn | Start and Contact. The resume is also in the header | 0 |
| Company and years of a system | Label of each system | 0 |
| Titles and exact dates | All my jobs | 1 |
| Places and all bullets | An entry in All my jobs | 2 |
| The newest work | Map, then Invoice checks | 1 |
| .NET at scale | Dental platform and its windows | 1 or 2 |
| System design | Bid platform, Safety software and their windows | 1 or 2 |
| AI in production | AI assistant, Invoice checks and their windows | 1 or 2 |
| Security and privacy | Dental platform, Invoice checks | 1 |
| Leading and mentoring | AI assistant. All my jobs | 1 |
| Skills | Map, then Skills. All skills | 1 or 2 |
| Own products and code | Projects. All projects | 1 or 2 |
| Awards | Awards | 1 |
| Degree, grade, contests, teaching | Education | 1 |
| Languages | Contact | 1 |

## The map

| On the map | Address |
|---|---|
| Start, not listed | none |
| Experience | `#experience` |
| under it: Dental platform, Bid platform, AI assistant, Safety software, Invoice checks | `#dental`, `#bid`, `#assistant`, `#safety`, `#invoices` |
| Skills | `#skills` |
| Projects | `#projects` |
| under it: CareerOps, ReonSight AI, ExpenseXpert | `#careerops`, `#reonsight`, `#expensexpert` |
| Awards | `#awards` |
| Education | `#education` |
| Contact | `#contact` |

While a system or a project is on, its heading on the map is lit too. A line beside the names is orange as far as the story is, and grey ahead.

## Start

**Part.** The whole rack, complete and running, in its row of the server room and then in front of the visitor.

**What happens.** The terminal loads the site and sends the question. The orange light runs along the cable, the cable goes tight and draws the rack out of its row. Then the scroll hint starts.

**Terminal.** start erfanul.com. The name and role. Then one line for each step with its count: fonts, light and materials, server room and evening window, server parts, desk parts, screens and project pictures. Last: send the question. At the bottom: Tap or press any key to skip, and the share that is done.

**Screen.** ERFANUL / SOFTWARE ENGINEER, AVAILABLE NOW. When the visitor starts to scroll: WHAT HAVE YOU BUILT? / YOUR QUESTION.

**Pointers.** Orange: Scroll to open.

**On the parts.** ERFANUL on the foot of the rack.

## Experience

**Part.** The server, a machine two units tall.

**What happens.** The screen leaves its seat and hangs in the corner on its lead. The lead pulls the server out on its rails. Four helpers undo the four screws of the lid, and the lead lifts the lid off. The parts inside move a little apart, and four of them get a label with a line to them. The orange light draws its route from part to part. An upright window has room for the names alone, each on its part. Then the parts settle back.

**Labels on the open server.** Dental platform, Enosis, 2022 to 2024. Bid platform, InfinitiBit, 2024 to 2025. AI assistant, InfinitiBit, 2025 to 2026. Invoice checks, InfinitiBit, 2026. Safety software has no label, because its part is outside the server.

**Screen.** MY WORK IN 5 SYSTEMS, five boxes with the numbers 1 to 5, FOLLOW THE LIGHT. During the moves: PULLING OUT / THE SERVER, LIFTING OFF / THE LID.

**Pointers.** Undoing screw 1 to 4.

**On the parts.** ERFANUL on the lid.

## Dental platform

**Part.** The network card, where everything from outside enters the server.

**What happens.** The lead picks up the network card and lifts off its small cooler. Eight groups of users stand at the card's ports. Four helpers take turns and move them across the sign-in chip, one group after another. The orange pointer checks the card. The cooler and the card go back.

**Screen.** WHO MAY COME IN? Groups passing a gate. 1 OF 5 - DENTAL. While the card and its cooler come out: 1 OF 5 - DENTAL / TAKING OUT ITS PART. While they go back: 1 OF 5 - DONE / PUTTING IT BACK. Each has one progress bar.

**Pointers.** Moving group 1 to 8. Orange: Erfanul, then Checked.

**On the parts.** ENTRA on the card's chip.

**Link.** Read how it worked, to `/work/dental-platform`, if the page exists.

## Bid platform

**Part.** The processor and the memory beside it.

**What happens.** The lead lifts the big cooler off the processor. Under it are four cores. Documents wait in a queue on the memory. Each of four helpers takes one document at a time to its core, and finished ones leave at the back. Then one core fails and turns red. The others wait, and no new document starts. The core recovers and the queue moves again. The orange pointer checks the processor. The cooler goes back.

**Screen.** WHO READS THE BIDS? A queue of documents and four readers, each BUSY or WAITING. 2 OF 5 - BIDS. While the cooler comes off: 2 OF 5 - BIDS / OPENING ITS PART. While it goes back: 2 OF 5 - DONE / CLOSING IT AGAIN.

**Pointers.** Reading document 1 to 4. While the core is down: Failed on one, Waiting on the others. Orange: Erfanul, then Checked.

**On the parts.** ERFANUL on the processor.

## AI assistant

**Part.** The graphics card, the part of a server that runs AI models.

**What happens.** The lead picks up the graphics card and opens it layer by layer: cover, fans, cooling fins, copper plate. The bare board shows three named chips, and one helper stands at each. Above the main chip a small web of facts appears. One helper follows its links, and only the linked facts light up. The orange pointer checks the card. It closes layer by layer and goes back. Four helpers tighten the lid's screws and the lead pushes the server back into the rack.

**Screen.** HOW LONG TO ANSWER? A long bar with 10 MIN, then a short one with UNDER 2 MIN. 3 OF 5 - ASSISTANT. While the card comes out and opens: 3 OF 5 - ASSISTANT / TAKING OUT ITS PART. While it closes and goes back: 3 OF 5 - DONE / PUTTING IT BACK. Then CLOSING / THE LID and PUSHING IN / THE SERVER.

**Pointers.** Taking the question, Running AI agents, Looking up facts. Later: Following links. Orange: Erfanul, then Checked. At the lid: Tightening screw 1 to 4.

**On the parts.** GPU 01, GRAPH RAG and LOCAL on the cover. FASTAPI, CREWAI and NEO4J on three chips.

**Link.** Read how it worked, to `/work/ai-assistant`, if the page exists.

## Safety software

**Part.** The network switch on the front of the rack, and the cords that leave it.

**What happens.** The camera moves to the rack's front. One event, drawn as a letter, enters the switch. A copy leaves on one cord to email, and another copy leaves on a second cord to notifications. The sender does it once. The orange pointer checks the switch.

**Screen.** WHO NEEDS TO KNOW? One letter goes in, and copies go to EMAIL and NOTICE. 4 OF 5 - SAFETY.

**Pointers.** Sending one event, Sending the email, Sending the notification. A helper without a letter: Waiting. Orange: Erfanul, then Checked.

## Invoice checks

**Part.** Four of the server's drives, in its front.

**What happens.** The lead pulls four drives out of the server's front, one for each customer. An invoice lands on each drive. Helpers read it, find the law and write the reason. Invoices keep landing, two on each drive. One of the eight turns red and the others green. The screen shows a verdict and a line for its reason. Every invoice goes into its own customer's drive and into no other. The orange pointer checks the drives and the lead pushes them in.

**Screen.** IS THIS INVOICE OK? Invoices, each OK or NO. 5 OF 5 - INVOICES. While the drives come out: 5 OF 5 - INVOICES / PULLING OUT DRIVES. While they go back: 5 OF 5 - DONE / PUSHING THEM IN.

**Pointers.** Reading, Finding the law, Writing the reason, Giving the verdict. Orange: Erfanul, then Checked.

**On the parts.** CUSTOMER 1 to 4 on the drives.

**Link.** Read how it worked, to `/work/invoice-checks`, if the page exists.

## Skills

**Part.** The patch panel, where every cord of the rack is plugged in and labelled.

**What happens.** The screen returns to its seat. The camera moves to the patch panel. The seven rows of the list light up one after another. With each row, one helper plugs in that row's two cords and they glow. At the end all rows and cords light up together, and the light leaves.

**Screen.** ALL FIVE / CHECKED.

**Pointers.** One helper, named "Plugging in" and the tools of the lit row. Nothing is taken out here, so there is no check.

**On the parts.** A label for each row on the panel's strip: .NET, PYTHON, REACT, RABBITMQ, LLMS, POSTGRESQL, AZURE. No logos.

## The way home

This is a move between two stops. It has no text and is not on the map.

**Part.** The orange cable, from the patch panel to the laptop.

**What happens.** The light leaves through the patch panel. The camera follows it along the cable, down the rack and through the wall between the two rooms. The wall is cut open and hatched like a drawing in section, so the cable inside it shows. Its layers are plaster, concrete, insulation and brick. The camera looks level, moves in on the cable before the wall, stays close to the light inside it, and moves out with a slight turn at the desk. So the wall is never seen as a tall slab that slides past. Both rooms stand still behind the wall. Behind it is a warm room. The light arrives at the laptop and the lid opens.

**Screen.** ANSWER SENT.

## Projects

**Part.** The laptop on the owner's desk.

**What happens.** The laptop's terminal lists the five systems, each with "checked", then "answer received".

**On the parts.** The notebook lies open. On the left page a circle runs through three points, with OA = OB = OC. On the right page are four German words: HALLO, GENAU, DOCH, FEIERABEND.

## CareerOps

**Part.** The laptop, with the real product in a browser. The browser has three tabs: erfanul.com with the terminal of the stop before, CareerOps and ReonSight AI.

**What happens.** The orange pointer clicks the CareerOps tab. Two AI agents work in the page, one scoring a job and one saving jobs.

**Pointers.** Orange: Erfanul. White: Agent: scoring, Agent: saving jobs.

**Link.** Read how it works, to `/work/careerops`, if the page exists.

## ReonSight AI

**Part.** The laptop, with the third tab.

**What happens.** The orange pointer clicks the ReonSight AI tab and the page changes.

**Pointers.** Orange: Erfanul.

## ExpenseXpert

**Part.** The phone beside the laptop.

**What happens.** The light moves to the phone. The phone lifts off the table and turns to the visitor. It shows who owes whom after a trip. The orange pointer presses the first repayment, and the phone lies down again.

**Pointers.** Orange: Settling up.

## Awards

**Part.** The hackathon badge, hanging beside the trophy.

**What happens.** The camera moves in on the badge and the light stops at its clip. The trophy behind it stays dim.

**On the parts.** AGENTIC BERLIN, LITMUS AI and 1ST on the badge.

## Education

**Part.** The university trophy.

**What happens.** The camera steps back a little, the trophy lights up and the light moves to its rim.

**On the parts.** DIU INTRA / CHAMPION 2021 on the trophy's plate.

## Contact

**Part.** The laptop, with the trophy and the badge beside it.

**What happens.** The camera steps back to the whole desk. The orange pointer clicks the first tab, and the terminal of the start types "say hello" and the two lines below it. Meanwhile the pointer goes to the email button and waits there.

**Laptop.** say hello. Software Engineer. Berlin, available now.

## Where the build differs from the prototype

The prototype is the reference for look and motion. The build changes these points.

| In the prototype | In the build |
|---|---|
| The drives say TENANT | CUSTOMER 1 to 4 |
| Some helpers are named after a thing, such as Worker 1 and Email | A job with a verb, as listed at each stop |
| All my jobs shows one line for each job | Each entry opens to its bullets |
| Contact has no copy button | Copy address |
| Some titles, rows and windows have older words | The words of `src/content.ts` |
| The AI assistant has a window on its three parts | A window on answer quality |
| The full lists are headed EXPERIENCE, SKILLS and PROJECTS | ALL MY JOBS, ALL SKILLS and ALL PROJECTS |
| Safety software has no check | The orange pointer checks the switch |
| The ReonSight AI tab shows `localhost:8000` | The project's name |
| Texts and buttons of other stops are hidden from the keyboard and a screen reader | They can be reached, and the page scrolls to their stop |
| The terminal's part names are dimmed to 4.4:1 | The full Soft colour |
| Slow part building can hold the terminal for more than 6 seconds | The limit counts all steps |
| Awards and Education have no links to their proof | They link to it |
| Ten texts stand still too briefly, most of all at the desk | Each holds as long as the Motion table in the master spec says |
| The trophy's shape is a guess | It follows a photo of the real one |

## Links

Email, GitHub, LinkedIn and the resume file are the ones of the current site. Each of the others is checked to open on the day it is added.

| For | Address |
|---|---|
| CareerOps | `careerops.erfanul.com` |
| Paceframe | `paceframe.erfanul.com` |
| ExpenseXpert | `expensexpert.erfanul.com` |
| ReonSight AI | `github.com/erfanul007/ReonSightAI` |
| Rust AI Agent Hub | `github.com/erfanul007/rust-ai-agent-hub` |
| Go Clean Template | `github.com/erfanul007/go-clean-template` |
| CPorBit | `github.com/smhimran/CPorBit` |
| Local AI article | `linkedin.com/pulse/local-llms-hard-part-starts-after-deployment-md-erfanul-islam-bhuiyan-s4wvc` |
| Stackgini award | `lnkd.in/p/dWbW7q3q`, demo at `youtu.be/UBt5ZFu-RE4` |
| Employee of the Month | `lnkd.in/p/dkmVfPed` |
| 2021 contest | `toph.co/c/diu-intra-university-2021/standings` |
| Codeforces | `codeforces.com/profile/erfanul007` |

## Detail pages

A page exists only if it can show a problem, the options, the decision and the result. Otherwise the stop keeps its windows and the link is left out. Each page is at most 700 words with one diagram, and its text is written with the owner in S6.

| Address | The decision it explains |
|---|---|
| `/work/dental-platform` | How to change the sign-in of 100,000+ users without one risky day |
| `/work/ai-assistant` | How sending a task to the same running model cut the wait from 10 minutes to under 2 |
| `/work/invoice-checks` | How to keep each customer's data apart, and keep a person in charge of the law |
| `/work/careerops` | How AI agents get to work in an app without seeing more than they should |
