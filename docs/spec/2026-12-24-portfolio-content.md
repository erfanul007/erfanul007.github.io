# Portfolio redesign: content

Status: draft, waiting for the owner. Every line below needs approval before it ships. The look and the motion are in [the master spec](2026-12-24-portfolio-redesign.md).

## How it is written

- For a reader who does not write software. The everyday word comes first, and the technical name follows where a hiring manager looks for it.
- Each work stage has a role for its part (the front door, the workshop) and answers three things: Problem, What I did, Result.
- A result without a measurement says what changed. A design target is called a target.
- Clients and their products are described and never named.
- One name for one thing. The map, the text, the screen and the pointers use the same words.

## Where to find what

The first column is what a hiring manager looks for. Everything is on the first screen, one click away, or both.

| Looking for | Story | One click |
|---|---|---|
| Role, place, availability, right to work, years | First screen | Contact |
| Resume, email, GitHub, LinkedIn | First screen | Contact |
| Roles and dates | Years on the map, career line on the screen | All roles panel |
| .NET at scale | Single sign-on | Patient records and Migration panels, healthcare page |
| System design | Bid platform, messaging | Circuit breaker, Approval and Scheduled jobs panels |
| AI in production | AI assistant, invoice checks | Their two pages |
| Security and privacy | Single sign-on, one locked drawer | Patient records and Local cluster panels |
| Leading and mentoring | AI assistant | All roles panel |
| Own products | Four project blades | Live sites, CareerOps page |
| Tools | Tools | Full list panel |
| Awards | Awards | Links to the proof |
| Education, languages, articles | Background | Links |

## The map

Stops in story order. The years make the map a timeline.

| Map | Opens |
|---|---|
| Start | First screen |
| Experience | Work intro |
| All roles | Panel with every role |
| 2022 Single sign-on | Network card |
| 2024 Bid platform | Processor and memory |
| 2025 AI assistant | Graphics card |
| 2026 Messaging | Switch |
| 2026 Invoice checks | Drives |
| Projects | Blades |
| Tools | Patch panel |
| Awards | Awards |
| Background | Background |
| Contact | Contact |

## The story

### Start

> **Md Erfanul Islam Bhuiyan**
> Backend & AI Engineer
> I build the part of software people rely on but never see.
>
> Based in: Berlin, Germany
> Available: Now, anywhere in Germany
> Right to work: Opportunity Card (Chancenkarte)
> Experience: Around 5 years, mostly enterprise SaaS
>
> Email me · Resume · GitHub · LinkedIn

### Experience

> *Inside the server*
> **One question goes in. Follow the orange light.**
> Each stop is a system I worked on, in order. The screen does the heavy lifting and small helpers handle the details.

Labels on the open server: Single sign-on, the front door. Bid platform, the workshop. AI assistant, the expert. Invoice checks, the auditor.

### Single sign-on: network card

> *Enosis Solutions, 2022 to 2024*
> **The front door: one sign-in for 100k+ users**
> For one of North America's largest platforms for dental practices.
>
> Problem: 100k+ users had to move to a new sign-in.
> What I did: Built the Microsoft Entra sign-in and switched it on one group at a time.
> Result: The change went out in stages instead of all at once.

> *Single sign-on / the rollout*
> **One practice group at a time**
> Each group of dental practices moved over in turn, not everyone on the same day.

### Bid platform: processor and memory

> *InfinitiBit, 2024 to 2025*
> **The workshop: a queue and its workers**
> For a leading German energy company.
>
> Problem: Every bid is a pile of documents that someone has to read.
> What I did: Built the part that lets AI read them in the background and shows the progress.
> Result: I was the platform's largest contributor, with 150+ merged pull requests.

> *Bid platform / the safety switch*
> **When something breaks, the work waits**
> If a service fails, a safety switch called a circuit breaker stops new work. It continues when the service is back.

### AI assistant: graphics card

> *InfinitiBit, 2025 to 2026*
> **The expert: an answer in under 2 minutes, down from 10**
> A private AI assistant that runs on the client's own computers.
>
> Problem: An answer took 10 minutes, because the AI kept rereading everything.
> What I did: Led six engineers across this and a tax platform. Kept each task on one machine, so it reuses what it has already read.
> Result: Under 2 minutes, and the data stays with the client.

> *AI assistant / the parts*
> **One job for each part**
> FastAPI takes the question, CrewAI runs the AI helpers and Neo4j remembers how facts connect.

> *AI assistant / GraphRAG*
> **It follows the links between facts**
> Like a detective's board, one fact leads to the next. Only the few that matter go to the AI.

### Messaging: switch

> *SDS Manager (Netpower), 2026*
> **The messenger: say it once, everyone hears it**
> For a Norwegian company that builds quality and safety software.
>
> Problem: Separate services had to react to the same event.
> What I did: Built a shared .NET package that sends events through RabbitMQ.
> Result: Email and notifications run on the same messages.

### Invoice checks: drives

> *InfinitiBit, Aug to Oct 2026*
> **The auditor: every invoice checked against the law**
> An AI product that checks invoices against German and EU tax law.
>
> Problem: A verdict is only useful with the reason behind it.
> What I did: Designed the backend that names the exact law for each verdict.
> Result: The proof of concept grew into a first version that can serve many customers.

> *Invoice checks / privacy*
> **One locked drawer for each customer**
> Every customer has a separate space in the database. The database itself blocks one customer from reading another's data.

### Projects: blades

> *Project, live*
> **CareerOps**
> Tracks a job search from the first find to the offer.
>
> Problem: Jobs, resumes and follow-ups live in different places.
> What I did: Built all of it with .NET, PostgreSQL and React, plus a way for AI agents to work in it.
> Result: Live, with 1,100+ automated tests.
>
> Open CareerOps · Read how it works

> *Project, live*
> **Paceframe**
> Goals and performance reviews for small organisations.
>
> Problem: Goals, check-ins and reviews need one shared place.
> What I did: Designed the system and built the .NET backend and the React frontend.
> Result: Live, with weighted quarterly reviews and approvals.
>
> Open Paceframe

> *Project, Android and iOS*
> **ExpenseXpert**
> Splits trip costs and keeps personal wallets.
>
> Problem: Splitting costs is hard when not everyone shares everything.
> What I did: Rebuilt my university app for both phones from one codebase.
> Result: 650+ automated tests, and load-tested with groups of 50,000 payments.
>
> Open ExpenseXpert

> *Big Berlin Hack, November 2026*
> **ReonSight AI**
> Helps energy installers turn a home visit into a finished checklist.
>
> Problem: A visit leaves photos, video and talk to sort out.
> What I did: Built the backend for the copilot and voice questions, in a team of three.
> Result: Each answer points to its photo, video second or sentence.
>
> See the code

### Tools: patch panel

> *Tools*
> **What I use, and where I used it**
>
> C#, .NET: Single sign-on, bids, messaging, CareerOps, Paceframe
> Python, FastAPI: AI assistant, invoice checks, ReonSight AI
> RabbitMQ, Temporal: Bids, messaging, invoice checks
> LLMs, GraphRAG: AI assistant, invoice checks
> PostgreSQL, Neo4j: AI assistant, invoice checks, CareerOps, Paceframe
> Azure, AWS, Docker: Single sign-on, bids, AI assistant, CareerOps

A "Full list" point opens the skills of the published resume in its own groups.

### Awards

> *Awards*
> **First place, twice**
>
> 2026: Won the Stackgini challenge at a Berlin AI hackathon, in a team of three.
> 2025: Employee of the Month at InfinitiBit, for the bid platform.
> 2021: Won my university's programming contest.
> Peak: Codeforces Expert, 1623. 2,500+ problems solved. ICPC Dhaka Regional 2019 and 2020.

Each line links to its proof. The 2026 line also links to the demo video.

### Background

> *Background*
> **Where it started, and what else I do**
>
> Degree: BSc in Computer Science & Engineering, Daffodil International University. 3.73 of 4.00, about 1.4 in German grades.
> Taught: Programming trainer and vice president of the university programming club, 2019 to 2021.
> Languages: English C1. German A1 to A2, learning.
> Writing: Local LLMs: The Hard Part Starts After Deployment. Why I Fell in Love With Clean Architecture.
> In progress: InferPotato, which runs AI models offline on low-end phones.
> More code: Rust AI Agent Hub, Go Clean Template, CPorBit.

### Contact

> *Contact*
> **Hiring for a backend or AI role?**
> I am in Berlin and can start now, anywhere in Germany.
>
> Email me · Copy address · Resume · LinkedIn

## Words on the screen

Capitals, 20 letters a line at most. The first line asks what the stage answers.

| Stop | Top | Picture | Bottom |
|---|---|---|---|
| Loading | GETTING THE PARTS READY | Bar | CONTROLLER |
| Start | ERFANUL, BACKEND & AI ENGINEER | Career line | AVAILABLE NOW |
| Experience | FOLLOW THE LIGHT | Career line | 2022 TO 2026 |
| Single sign-on | WHO ARE YOU? | Groups passing a gate | 2022-24 ENOSIS |
| Bid platform | WHO DOES THE WORK? | A queue and four workers, WAIT or BUSY | 2024-25 INFINITIBIT |
| AI assistant | WHAT IS THE ANSWER? | 10 MIN, then 2 MIN, DONE | 2025-26 INFINITIBIT |
| Messaging | WHO NEEDS TO KNOW? | One message, two listeners | 2026 SDS MANAGER |
| Invoice checks | IS THIS INVOICE OK? | Invoices, each OK or NO | 2026 INFINITIBIT |
| CareerOps | WHICH JOB IS NEXT? | A ranked list | CAREEROPS |
| Paceframe | ARE WE ON TRACK? | Goals filling up | PACEFRAME |
| ExpenseXpert | WHO PAYS WHOM? | Payments between people | EXPENSEXPERT |
| ReonSight AI | WHERE DID WE SEE IT? | A photo and its answer | REONSIGHT AI |
| Tools | WHAT WITH? | Ports joined in pairs | TOOLS |
| Awards | 1ST PLACE, 2026 AND 2021 | | AWARDS |
| Background | WHERE FROM? | | BACKGROUND |
| Contact | SAY HELLO, BERLIN | | AVAILABLE NOW |

Heavy moves: BRINGING OUT and PUTTING BACK the rack. PULLING OUT and PUSHING IN the server, the drives and each project. LIFTING OFF and PUTTING BACK the lid and the coolers. PICKING UP and PUTTING BACK the network card and the graphics card. OPENING and CLOSING the graphics card.

The line above the name while loading: Getting 50 parts ready. Bringing out the rack. Fitting the parts. Switching it on. Ready.

## Words on the pointers

| Stop | White pointers | Orange pointer |
|---|---|---|
| Start | Plugging cable 1 to 4 | Erfanul, then Scroll to open |
| Lid | Undoing screw 1 to 4, later Tightening screw 1 to 4 | |
| Single sign-on | Moving group 1 to 8 | Erfanul, then Checked |
| Bid platform | Worker 1 to 4. When the service fails: Failed, Waiting | Erfanul, then Checked |
| AI assistant | Taking the question, Running agents, Looking up facts, Following links | Erfanul, then Checked |
| Messaging | Sending one event, Sending the email, Sending the notification | Erfanul, then Checked |
| Invoice checks | Reading, Finding the law, Writing the reason, Checking | Erfanul, then Checked |
| CareerOps | Tracking jobs, Scoring them, Writing resumes | |
| Paceframe | Setting goals, Checking in, Reviewing | |
| ExpenseXpert | Adding a cost, Splitting it, Settling up | |
| ReonSight AI | Reading photos, Filling the list, Flagging risks | |
| Tools | Plugging in, then the tools of the lit row | |
| Contact | | Talk to me |

## Words on the parts

ERFANUL on the lid, the processor and the foot of the rack. ENTRA on the network card's chip. GPU 01, GRAPH RAG and LOCAL on the graphics card's cover. FASTAPI, CREWAI and NEO4J on three of its chips. CUSTOMER 1 to 4 on the drives. CAREEROPS, PACEFRAME, EXPENSEXPERT and REONSIGHT AI on the blades.

Logos on the patch panel's label strip, each beside its name: .NET, Python, PostgreSQL, RabbitMQ, Docker and React, where the brand rules allow it.

## Panels

Each has a title, Problem, Decision and Result. A panel opens from a point on the part of its stop.

| Stop | Point | Title | Problem | Decision | Result |
|---|---|---|---|---|---|
| Single sign-on | Patient records | Deciding who sees which record | In production, people could reach sensitive patient data they had no right to see. | One central access layer across the APIs, driven by policies. | The policies now decide who sees which records. |
| Single sign-on | Migration | From VB.NET 3.5 to .NET 6 | The platform ran on VB.NET 3.5. | Move it to C# on .NET 6 and split services into clear layers. | It was prepared for Azure cloud services. |
| Bid platform | Circuit breaker | Holding the queue when a service fails | The analysis depends on AI services that can fail. | Stop new calls while a service is failing. | Work waits and continues when the service is back. |
| Bid platform | Approval | Approval and e-signature | Every bid needed approval and a signature. | Workflow rules, locked document versions and Adobe Acrobat Sign. | Approval and signing are automated, with reports. |
| AI assistant | Local cluster | Keeping the chat private | The client's data had to stay with the client. | Run the models on the client's own GPU cluster. | Data stayed in house. |
| AI assistant | 3 TB of files | Filling the knowledge graph | The knowledge sat in 3 TB of PDFs, Office files and images. | An ingestion tool that turns them into text with metadata. | The text feeds the knowledge graph and model training. |
| Messaging | Scheduled jobs | One clock for every service | Each service needed jobs that run on a calendar. | A shared job system with its own scheduler, and tracing for every run. I led it. | The services share one way to plan and follow their background work. |
| Messaging | Email templates | Emails that admins edit themselves | Notification emails need branding and more than one language. | A template manager with branding, languages and placeholders. | Admins change the emails themselves. |
| Invoice checks | Law changes | A person approves every law change | Tax law changes, and a wrong rule would spoil every check. | Tools to create, monitor and sync the rules for each customer, with versions that can be rolled back. | No law change goes live before a person approves it. |
| Invoice checks | 10,000 checks | Built to survive a restart | One click can start thousands of checks, and servers restart. | Temporal and a transactional outbox keep track of every step. | Designed for 10,000 checks from one click. This is a target, not a measured result. |

**All roles.** Newest first. The first entry says: in Berlin since November 2026, available now. Six roles follow with title, company, place and dates. Their bullets are the public ones of the owner's career profile, with client and product names replaced by descriptions. Enosis is shown as two roles.

**Full list.** The skill groups of the published resume.

## Detail pages

A page exists only if it can show a problem, the options, the decision and the result. If the owner's contract or memory cannot carry that, it stays a panel. Each page is at most 700 words with one diagram, and its text is written with the owner in S6.

| Address | The decision it explains |
|---|---|
| `/work/ai-assistant` | How keeping a task on one machine cut the wait from 10 minutes to under 2 |
| `/work/invoice-checks` | How to keep each customer's data apart, and keep a person in charge of the law |
| `/work/healthcare-platform` | How to change the sign-in of 100k+ users without one risky day |
| `/work/careerops` | How AI agents get to work in an app without seeing more than they should |

## Not carried over

From the current site: skill percentages, the changing job titles, the photo, the contact form, Green Division, the X and LeetCode links, the HackerRank and Azure learning entries, and contest placings below first.
