# Portfolio redesign: the stops

Status: draft, waiting for the owner. Site text is everything in a quoted block, every panel, All roles and the Full list. Every line of it needs the owner's approval before it ships. The words on the screen, the pointers and the parts are part of the drawing. The rules these stops follow are in [the master spec](2026-12-24-portfolio-redesign.md). Once S0 is built, the site's content file owns the words and this file keeps only what happens.

## How it is written

- For a reader who does not write software. The everyday word comes first, and the technical name follows where a hiring manager looks for it.
- A work stop has a label with title, company and dates, a title, one lead sentence and three proof rows: Problem, What I did, Result.
- A result without a measurement says what changed.
- One name for one thing. The map, the text, the screen and the pointers use the same words. The pointers are "helpers". Software that acts for a user is an "AI agent".
- Numbers are written out: 100,000+.

## Where to find what

What a hiring manager or recruiter looks for, and the most clicks it takes.

| Looking for | Where | Clicks |
|---|---|---|
| Role, place, availability, permit, years, main stack | Start | 0 |
| Resume, email, GitHub, LinkedIn | Start and Contact | 0 |
| Titles, companies, dates | Label of each work stop. All roles panel | 0 or 1 |
| The newest work | Map, then Invoice checks | 1 |
| .NET at scale | Single sign-on and its two panels | 1 or 2 |
| System design | Bid platform, Messaging and their panels | 1 or 2 |
| AI in production | AI assistant, Invoice checks and their panels | 1 or 2 |
| Security and privacy | Single sign-on, Invoice checks | 1 |
| Leading and mentoring | AI assistant. All roles panel | 1 |
| Tools | Map, then Tools. Full list panel | 1 or 2 |
| Own products and code | Projects | 1 |
| Awards, degree, languages, writing | Awards and background | 1 |

## The map

Start. Experience, with the All roles button. 2022-24 Single sign-on. 2024-25 Bid platform. 2025-26 AI assistant. 2026 Messaging. 2026 Invoice checks. Projects. Tools. Awards and background. Contact.

The years are the years of the role, the same as on the screen's bottom line. The All roles button sits under Experience.

Addresses: `#experience`, `#single-sign-on`, `#bid-platform`, `#ai-assistant`, `#messaging`, `#invoice-checks`, `#projects`, `#tools`, `#awards`, `#contact`. Start has none.

## Start

**Part.** The whole rack, in its row of the server room and then in front of the visitor.

**What happens.** The opening plays as the master spec describes. Then the scroll hint starts.

> **Md Erfanul Islam Bhuiyan**
> Backend & AI Engineer
> I build the part of software people rely on but never see.
>
> Based in: Berlin, Germany
> Available: Now, anywhere in Germany, on an Opportunity Card (Chancenkarte)
> Experience: Around 5 years, mostly enterprise SaaS, in .NET and Python
>
> Email me · Resume · GitHub · LinkedIn

**Line above the name.** Getting the parts ready. Bringing out the rack. Fitting the parts. Switching it on. Ready.

**Screen.** While loading: GETTING THE / PARTS READY, a bar, STARTING UP. Then: ERFANUL / BACKEND & AI ENGINEER, the career line, AVAILABLE NOW.

**Pointers.** Plugging cable 1 to 4. Orange: Erfanul, then Scroll to open.

**On the parts.** ERFANUL on the foot of the rack.

## Experience

**Part.** The server, a machine two units tall.

**What happens.** The screen leaves its seat and hangs in the corner on its cable. The cable pulls the server out on its rails. Four helpers undo the four screws of the lid, and the cable lifts the lid off. The parts inside move a little apart, and each one that has a stop gets a label with a line to it. The orange light draws its route from part to part. Then the parts settle back.

> *Inside the server*
> **One question goes in. Follow the orange light.**
> Each stop is a system I worked on, oldest first.

**Labels on the open server.** Each is a link to its stop. Single sign-on, 2022-24. Bid platform, 2024-25. AI assistant, 2025-26. Invoice checks, 2026.

**Screen.** FOLLOW THE LIGHT, the career line, 2022 TO 2026. During the moves: PULLING OUT / THE SERVER, LIFTING OFF / THE LID.

**Pointers.** Undoing screw 1 to 4.

**On the parts.** ERFANUL on the lid.

## Single sign-on

**Part.** The network card, where everything from outside enters the server.

**What happens.** The cable picks up the network card and lifts off its small cooler. Eight groups of users stand at the card's ports. Two helpers take turns and move them across the sign-in chip, one group after another. The orange pointer checks the card. The cooler and the card go back.

> *Software Engineer, Enosis Solutions, 2022 to 2024*
> **One sign-in for 100,000+ users**
> For one of North America's largest platforms for dental practices.
>
> Problem: 100,000+ users had to move to a new sign-in.
> What I did: Built the Microsoft Entra sign-in (OAuth2/OIDC) and switched it on one practice group at a time, behind feature flags.
> Result: The change went out in stages instead of all at once.

> *Single sign-on / the rollout*
> **One practice group at a time**
> Each group of dental practices moved over in turn.

**Screen.** WHO ARE YOU? Groups passing a gate. 2022-24 ENOSIS. During the moves: PICKING UP / THE NETWORK CARD, LIFTING OFF / ITS COOLER, and the way back.

**Pointers.** Moving group 1 to 8. Orange: Erfanul, then Checked.

**On the parts.** ENTRA on the card's chip.

**Panels.**

| Point | Title | Problem | Decision | Result |
|---|---|---|---|---|
| Patient records | Deciding who sees which record | In production, people could reach sensitive patient data they had no right to see. | One central access layer across the APIs, driven by policies (PBAC). | The policies now decide who sees which records. |
| Migration | From VB.NET 3.5 to .NET 6 | The platform ran on VB.NET 3.5. | Move it to C# on .NET 6. | It was prepared for Azure cloud services. |

**Link.** Read how it worked, to `/work/single-sign-on`, if the page exists.

## Bid platform

**Part.** The processor and the memory beside it.

**What happens.** The cable lifts the big cooler off the processor. Under it are four cores. Documents wait in a queue on the memory. Each of four helpers takes one document to its core, and finished ones leave at the back. Then one core fails and turns red. The others wait, and no new document starts. The core recovers and the queue moves again. The orange pointer checks the processor. The cooler goes back.

> *Backend Developer (.NET), InfinitiBit, 2024 to 2025*
> **AI reads the bid documents in the background**
> For a leading German energy company.
>
> Problem: Every bid is a pile of documents that someone has to read.
> What I did: Built the core modules as the largest contributor, with 150+ merged pull requests, and the part that runs the AI reading in the background.
> Result: Documents are read in the background with progress shown.

> *Bid platform / the circuit breaker*
> **When something breaks, the work waits**
> If an AI service fails, a circuit breaker stops new work, like the one in a fuse box. The work continues when the service is back.

**Screen.** WHO DOES THE WORK? A queue and four cores, each BUSY or WAITING. 2024-25 INFINITIBIT. During the moves: LIFTING OFF / THE COOLER, and the way back.

**Pointers.** Reading document 1 to 4. While the core is down: Failed on one, Waiting on the others. Orange: Erfanul, then Checked.

**On the parts.** ERFANUL on the processor.

**Panels.**

| Point | Title | Problem | Decision | Result |
|---|---|---|---|---|
| Approval | Approval and e-signature | Every bid needed approval and a signature. | Workflow rules, locked document versions and Adobe Acrobat Sign. | Approval and signing are automated, with reports. |
| 7,500 a second | A design for live sensor data | In the same role, a power utility platform needed its sensor data in real time. | Designed the architecture and its AWS cost model. | Sized for about 7,500 sensor messages a second. This is a design target, not a measured figure. |

## AI assistant

**Part.** The graphics card, the part of a server that runs AI models.

**What happens.** The cable picks up the graphics card and opens it layer by layer: cover, fans, cooling fins, copper plate. The bare board shows three named chips, and one helper stands at each. Above the main chip a small web of facts appears. One helper follows its links, and only the linked facts light up. The orange pointer checks the card. It closes layer by layer and goes back. Four helpers tighten the lid's screws and the cable pushes the server back into the rack.

> *Senior Backend Developer, InfinitiBit, 2025 to 2026*
> **An answer in under 2 minutes, down from 10**
> A private AI assistant on the client's own GPU cluster, so the data stays with the client.
>
> Problem: An answer took 10 minutes.
> What I did: Led six engineers across this and a transfer-pricing tax platform. Sent each task's steps to the same running model, so it reuses what it has already read.
> Result: Under 2 minutes.

> *AI assistant / the parts*
> **One job for each part**
> FastAPI takes the question, CrewAI runs the AI agents and Neo4j remembers how facts connect.

> *AI assistant / GraphRAG*
> **It follows the links between facts**
> Like a detective's board, one fact leads to the next. Only the few that matter go to the AI.

**Screen.** WHAT IS THE ANSWER? Two bars: 10 MIN, then UNDER 2 MIN. 2025-26 INFINITIBIT. During the moves: PICKING UP, OPENING, CLOSING and PUTTING BACK / THE GRAPHICS CARD. Then PUTTING BACK / THE LID and PUSHING IN / THE SERVER.

**Pointers.** Taking the question, Running AI agents, Looking up facts. Later: Following links. Orange: Erfanul, then Checked. At the lid: Tightening screw 1 to 4.

**On the parts.** GPU 01, GRAPH RAG and LOCAL on the cover. FASTAPI, CREWAI and NEO4J on three chips.

**Panels.**

| Point | Title | Problem | Decision | Result |
|---|---|---|---|---|
| 3 TB of files | Filling the knowledge graph | The knowledge sat in 3 TB of PDFs, Office files and images. | An ingestion tool that turns them into text with metadata. | The text feeds the knowledge graph and model training. |
| Checking the answers | Long chats and a second opinion | Long conversations outgrow what a model can read at once, and nobody can read every answer. | Summarise the history as it grows. Let a second model judge the answers (LLM-as-a-judge). | Answer quality was evaluated this way during the project. |

**Link.** Read how it worked, to `/work/ai-assistant`, if the page exists.

## Messaging

**Part.** The network switch on the front of the rack, and the cords that leave it.

**What happens.** The camera moves to the rack's front. One event, drawn as a letter, enters the switch. A copy leaves on one cord to email, and another copy leaves on a second cord to notifications. The sender does it once. The orange pointer checks the switch.

> *Senior Software Engineer (Backend), SDS Manager (Netpower), Apr to Jul 2026*
> **Say it once, and every service hears it**
> At a Norwegian software company that builds quality and safety systems.
>
> Problem: Separate services had to react to the same event.
> What I did: Built a shared .NET package that sends events through RabbitMQ.
> Result: Notification and email events travel between the services through one shared library.

**Screen.** WHO NEEDS TO KNOW? One event, two listeners. 2026 SDS MANAGER.

**Pointers.** Sending one event, Sending the email, Sending the notification. Orange: Erfanul, then Checked.

**Panels.**

| Point | Title | Problem | Decision | Result |
|---|---|---|---|---|
| Scheduled jobs | One clock for every service | Each service needed jobs that run on a calendar. | A shared job system with its own scheduler, and tracing for every run. I led it. | The services share one way to plan and follow their background work. |
| Email templates | Emails that admins edit themselves | Notification emails need branding and more than one language. | A template manager with branding, languages and placeholders. | Admins change the emails themselves. |

## Invoice checks

**Part.** Four of the server's drives, in its front.

**What happens.** The cable pulls four drives out of the server's front, one for each customer. An invoice lands on each drive. Helpers read it, find the law and write the reason. Three invoices turn green and one turns red, each with its reason. Every invoice goes into its own customer's drive and into no other. The orange pointer checks the drives and the cable pushes them in.

> *Senior Backend Developer, InfinitiBit, Aug to Oct 2026*
> **Every invoice checked against the law**
> An AI product that checks invoices against German and EU tax law.
>
> Problem: A verdict is only useful with the reason behind it.
> What I did: Designed the backend that names the exact law for each verdict.
> Result: The proof of concept grew into a first version that serves many customers from one system (multi-tenant SaaS).

> *Invoice checks / privacy*
> **One locked drawer for each customer**
> Every customer has its own PostgreSQL schema and database role. The database itself blocks one customer from reading another's data.

**Screen.** IS THIS INVOICE OK? Invoices, each OK or NO. 2026 INFINITIBIT. During the moves: PULLING OUT and PUSHING IN / THE DRIVES.

**Pointers.** Reading, Finding the law, Writing the reason, Giving the verdict. Orange: Erfanul, then Checked.

**On the parts.** CUSTOMER 1 to 4 on the drives.

**Panels.**

| Point | Title | Problem | Decision | Result |
|---|---|---|---|---|
| Law changes | A person approves every law change | Tax law changes, and a wrong rule would spoil every check. | Tools to create, monitor and sync the rules for each customer, with versions that can be rolled back. | No law change goes live before a person approves it. |
| 10,000 checks | Built to survive a restart | One click can start thousands of checks, and servers restart. | Temporal and a transactional outbox keep track of every step. | Designed for 10,000 checks from one click. This is a target, not a measured result. |

**Link.** Read how it worked, to `/work/invoice-checks`, if the page exists.

## Projects

**Part.** Four blades, the slim servers at the bottom of the rack. Each carries a project's name.

**What happens.** The cable pulls one blade out at a time. Its open side shows the board, and three helpers stand on it, each named after one thing the product does. The orange pointer checks the blade and the cable pushes it in. After the fourth blade the camera steps back for the short list.

> *Project, live*
> **CareerOps**
> Tracks a job search from the first find to the offer, scores each job and tailors the resume for it.
>
> Problem: Jobs, resumes and follow-ups live in different places.
> What I did: Built all of it with .NET, PostgreSQL and React, plus an MCP server so AI agents can work in it.
> Result: Live, with 1,100+ automated tests.
>
> Open CareerOps · Read how it works, if the page exists

> *Project, live*
> **Paceframe**
> Goals, check-ins and performance reviews for small organisations.
>
> Problem: Goals, check-ins and reviews need one shared place.
> What I did: Designed the system and built the .NET backend and the React frontend.
> Result: Live, with weighted quarterly reviews and approvals.
>
> Open Paceframe

> *Project, Android and iOS*
> **ExpenseXpert**
> Splits trip costs, suggests who pays whom and keeps personal wallets.
>
> Problem: Splitting costs is hard when not everyone shares everything.
> What I did: Rebuilt my university app for both phones from one Kotlin codebase.
> Result: 650+ automated tests, and load-tested with groups of 50,000 payments.
>
> Open ExpenseXpert

> *Big Berlin Hack, November 2026*
> **ReonSight AI**
> Helps energy installers turn a home visit into a finished checklist, and flags what is risky or missing.
>
> Problem: A visit leaves photos, video and talk to sort out.
> What I did: Built the backend for the copilot and its voice questions, in a team of three.
> Result: Each answer points to its photo, video second or sentence.
>
> See the code

> *More projects*
> **Smaller, and one in progress**
>
> InferPotato: runs AI models offline on low-end phones. In progress.
> Rust AI Agent Hub: a command-line chat with configurable AI agents.
> Go Clean Template: a starting point for Go backends.
> CPorBit: suggests practice problems to competitive programmers. A team project, where I designed the system and the suggestion algorithm.

**Screen.** One question for each blade: WHICH JOB IS NEXT? ARE WE ON TRACK? WHO PAYS WHOM? WHERE DID WE SEE IT? The bottom line is the project's name. During the moves: PULLING OUT and PUSHING IN, with the project's name.

**Pointers.** CareerOps: Tracking jobs, Scoring jobs, Tailoring resumes. Paceframe: Setting goals, Checking in, Reviewing. ExpenseXpert: Adding a cost, Splitting it, Settling up. ReonSight AI: Reading photos, Filling the checklist, Flagging risks. Orange at each blade: Erfanul, then Checked.

**On the parts.** CAREEROPS, PACEFRAME, EXPENSEXPERT and REONSIGHT AI on the blades.

## Tools

**Part.** The patch panel, where every cord of the rack is plugged in and labelled.

**What happens.** The camera moves up to the patch panel. The rows of the list light up one after another. With each row, one helper plugs in that tool's cords and they glow. The panel does not move.

> *Tools*
> **What I use, and where I used it**
>
> C#, .NET: Single sign-on, bid platform, messaging, CareerOps, Paceframe
> Python, FastAPI: AI assistant, invoice checks, ReonSight AI
> React, TypeScript: AI assistant, invoice checks, CareerOps, Paceframe
> RabbitMQ: Bid platform, messaging, invoice checks
> PostgreSQL: AI assistant, invoice checks, CareerOps, Paceframe
> AI agents, knowledge graphs: AI assistant, invoice checks
> Azure, AWS: Azure for the dental platform, AWS for the bid platform

**Screen.** WHAT I USE. Ports joined in pairs. TOOLS.

**Pointers.** One helper, named "Plugging in" and the tools of the lit row, such as "Plugging in RabbitMQ". Nothing is taken out here, so there is no check.

**On the parts.** A label for each row on the panel's strip. Logos, if the owner picks them and the brand rules allow: .NET, Python, React, RabbitMQ, PostgreSQL.

**Panel.** Full list: the skill groups of the published resume, unchanged.

## Awards and background

**Part.** The whole rack, closed.

**What happens.** The camera steps back until the whole rack is in view. Two texts follow each other. Nothing is carried.

> *Awards*
> **First place, twice**
>
> 2026: Won the Stackgini "Agents with Taste" challenge at Agentic Hackathon Berlin with LitmusAI, in a team of three.
> 2025: Employee of the Month at InfinitiBit, for the bid platform.
> 2021: Champion of the DIU Intra-University Programming Contest.
> Codeforces: Peak rank Expert, rating 1623. 2,500+ problems solved across online judges.
> ICPC: Competed in the Dhaka Regional 2019 and 2020.

Each line links to its proof. The 2026 line also links to the demo video.

> *Background*
> **Degree, languages and writing**
>
> Degree: BSc in Computer Science & Engineering, Daffodil International University, 2018 to 2022. 3.73 of 4.00, about 1.4 in German grades.
> Taught: Programming trainer at the university, 2019 to 2021. Vice President (ACM Wing) of its Computer and Programming Club, 2020.
> Languages: English C1 (IELTS 7). German A1 to A2, learning.
> Writing: Local LLMs: The Hard Part Starts After Deployment. Why I Fell in Love With Clean Architecture.

**Screen.** 1ST PLACE / 2026 AND 2021, then AWARDS. For the second text: BSC 2022 / ENGLISH C1, then BACKGROUND.

## Contact

**Part.** The whole rack, on its way back.

**What happens.** The screen returns to its seat in the rack. The text and its buttons stay while the cable is let go, the rack turns and slides back into its row. The orange pointer waits at the email button.

> *Contact*
> **Hiring for a backend or AI role?**
> I am in Berlin and can start now, anywhere in Germany.
>
> Email me · Copy address · Resume · GitHub · LinkedIn

**Screen.** SAY HELLO, then AVAILABLE NOW. During the move: PUTTING BACK / THE RACK.

**Pointers.** Orange: Say hello.

## All roles

A panel, opened from the map or the screen. Newest first.

Seven entries. Each role has title, company, place and dates.

1. In Berlin since November 2026, available now.
2. Senior Backend Developer, InfinitiBit, Aug to Oct 2026.
3. Senior Software Engineer (Backend), SDS Manager (Netpower), Apr to Jul 2026.
4. Senior Backend Developer, InfinitiBit, Nov 2025 to Mar 2026.
5. Backend Developer (.NET), InfinitiBit, Nov 2024 to Nov 2025.
6. Senior Software Engineer, Enosis Solutions, Apr to Jul 2024.
7. Software Engineer, Enosis Solutions, Jan 2022 to Mar 2024.

Entries 2 to 5 and 7 carry the bullets of the published resume, unchanged. Entry 6 carries the three bullets of the current site:

- Migrated a hiring platform from Node.js to .NET 8, restructuring it as a modular monolith that is easier to scale and extend.
- Delivered task management and other major UI features for a leading Angular-based project management product.
- Reviewed pull requests and mentored teammates.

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
| Stackgini award | `lnkd.in/p/dWbW7q3q`, demo at `youtu.be/UBt5ZFu-RE4` |
| Employee of the Month | `lnkd.in/p/dkmVfPed` |
| 2021 contest | `toph.co/c/diu-intra-university-2021/standings` |
| Codeforces | `codeforces.com/profile/erfanul007` |
| Articles | The two LinkedIn articles named under Background |

## Detail pages

A page exists only if it can show a problem, the options, the decision and the result. Otherwise the stop keeps its panels and the link is left out. Each page is at most 700 words with one diagram, and its text is written with the owner in S5.

| Address | The decision it explains |
|---|---|
| `/work/single-sign-on` | How to change the sign-in of 100,000+ users without one risky day |
| `/work/ai-assistant` | How sending a task to the same running model cut the wait from 10 minutes to under 2 |
| `/work/invoice-checks` | How to keep each customer's data apart, and keep a person in charge of the law |
| `/work/careerops` | How AI agents get to work in an app without seeing more than they should |
