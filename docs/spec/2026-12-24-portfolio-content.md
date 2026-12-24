# Portfolio redesign: content

Status: draft, waiting for the owner. Every line below needs approval before it ships. The look and the motion are in [the master spec](2026-12-24-portfolio-redesign.md).

## How it is written

- For a reader who does not write software. The everyday word comes first, and the technical name follows where a hiring manager looks for it.
- Each work stage answers three things: Problem, What I did, Result.
- A result without a measurement says what changed. A design target is called a target.
- Clients are described and never named.
- Role texts in the experience panel use the bullets of the published resume, word for word.

## Where to find what

The first column is what a hiring manager looks for. Everything is on the first screen, one click away, or both.

| Looking for | Story | One click |
|---|---|---|
| Role, place, availability, years | First screen | Contact |
| Resume, email, GitHub, LinkedIn | First screen | Contact |
| Roles and dates | Career line on the screen | Experience panel |
| .NET at scale | Sign-in | Patient records and Migration panels, healthcare page |
| System design | Bids, messages | Circuit breaker, Approval and Scheduled jobs panels |
| AI in production | AI assistant, invoice checks | Their two pages |
| Security and privacy | Sign-in, one locked drawer | Patient records and Local cluster panels |
| Leading and mentoring | AI assistant | Experience panel |
| Tools | Tools stage | Full list panel |
| Own products | Four project blades | Live sites, CareerOps page |
| Education, languages, articles | Background | Links |
| Awards | Awards | Links |

## The story

### First screen

> **Md Erfanul Islam Bhuiyan**
> Backend & AI Engineer
> I build the part of software people rely on but never see.
>
> Based in: Berlin, Germany
> Available: Now, anywhere in Germany
> Experience: Around 5 years, mostly enterprise SaaS
>
> Email me · Resume · GitHub · LinkedIn

### Work

> *Inside the server*
> **One question goes in. Follow the orange light.**
> Each stop is a system I worked on, in order. The screen does the heavy lifting and small helpers handle the details.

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

Screen: WHO ARE YOU? Pointers: Moving group 1 to 8.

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

Pointers: Worker 1 to 4, Waiting, Failed.

### AI assistant: graphics card

> *InfinitiBit, 2025 to 2026*
> **An answer in under 2 minutes, down from 10**
> A private AI assistant that runs on the client's own computers.
>
> Problem: An answer took 10 minutes, because the AI kept rereading everything.
> What I did: Led the backend and kept each task on the same machine, so it could reuse what it had already read.
> Result: Under 2 minutes, and the data stays with the client.

> *AI assistant / the parts*
> **One job for each part**
> FastAPI takes the question, CrewAI runs the AI helpers and Neo4j remembers how facts connect.

> *AI assistant / GraphRAG*
> **It follows the links between facts**
> Like a detective's board, one fact leads to the next. Only the few that matter go to the AI.

Pointers: Taking the question, Running agents, Looking up facts, Following links.

### Messages: switch

> *SDS Manager (Netpower), 2026*
> **The messenger: say it once, everyone hears it**
> For a Norwegian company that builds quality and safety software.
>
> Problem: Separate services had to react to the same event.
> What I did: Built a shared .NET package that sends events through RabbitMQ.
> Result: Email and notifications run on the same messages.

Screen: WHO NEEDS TO KNOW? Pointers: Sends one event, Email, Notifications.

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

Screen: IS THIS INVOICE OK? Pointers: Reading, Finding the law, Writing the reason, Checking. The drives are marked CUSTOMER 1 to 4 instead of TENANT, which only engineers know.

### Tools: patch panel

> *Tools*
> **What I use, and where I used it**
>
> C#, .NET: Single sign-on, bids, messages, CareerOps, Paceframe
> Python, FastAPI: AI assistant, invoice checks, ReonSight AI
> RabbitMQ, Temporal: Bids, messages, invoice checks
> LLMs, GraphRAG: AI assistant, invoice checks
> PostgreSQL, Neo4j: AI assistant, invoice checks, CareerOps, Paceframe
> Azure, AWS, Docker: Single sign-on, bids, AI assistant, CareerOps

A "Full list" point opens the skills of the published resume in its own groups. There are no levels or percentages.

### Projects: blades

> *Project, live*
> **CareerOps**
> Tracks a job search from the first find to the offer.
>
> Problem: Jobs, resumes and follow-ups live in different places.
> What I did: Built all of it with .NET, PostgreSQL and React, plus a way for AI agents to work in it.
> Result: Live, with 1,100+ automated tests.

> *Project, live*
> **Paceframe**
> Goals and performance reviews for small organisations.
>
> Problem: Goals, check-ins and reviews need one shared place.
> What I did: Designed the system and built the .NET backend and the React frontend.
> Result: Live, with weighted quarterly reviews and approvals.

> *Project, Android and iOS*
> **ExpenseXpert**
> Splits trip costs and keeps personal wallets.
>
> Problem: Splitting costs is hard when not everyone shares everything.
> What I did: Rebuilt my university app for both phones from one codebase.
> Result: 650+ automated tests, and load-tested with groups of 50,000 payments.

> *Big Berlin Hack, November 2026*
> **ReonSight AI**
> Helps energy installers turn a home visit into a finished checklist.
>
> Problem: A visit leaves photos, video and talk to sort out.
> What I did: Built the backend for the copilot and voice questions, in a team of three.
> Result: Each answer points to its photo, video second or sentence.

Pointers, three for each project: Tracks jobs, Scores them, Writes resumes. Sets goals, Checks in, Reviews. Adds a cost, Splits it, Settles up. Looks at photos, Fills the list, Flags risks.

### Awards: the whole rack

> *Awards*
> **First place, twice**
>
> 2026: Won the Stackgini challenge at a Berlin AI hackathon, in a team of three.
> 2025: Employee of the Month at InfinitiBit.
> 2021: Won my university's programming contest.
> Peak: Codeforces Expert, 1623. 2,500+ problems solved.

Links: each award to its proof.

### Background: the whole rack

> *Background*
> **Where it started, and what else I do**
>
> Degree: BSc in Computer Science & Engineering, Daffodil International University. 3.73 of 4.00, about 1.4 in German grades.
> Languages: English C1. German A1 to A2, learning.
> Writing: Local LLMs: The Hard Part Starts After Deployment. Why I Fell in Love With Clean Architecture.
> More code: Rust AI Agent Hub, Go Clean Template, CPorBit.

### Contact

> *Contact*
> **Hiring for a backend or AI role?**
> I am in Berlin and can start now, anywhere in Germany.
>
> Email me · Copy address · Resume · LinkedIn

Orange pointer: Talk to me.

## Panels

Each has a title, Problem, Decision and Result.

| Point | Title | Problem | Decision | Result |
|---|---|---|---|---|
| Patient records | Deciding who sees which record | In production, people could reach sensitive patient data they had no right to see. | One central access layer across the APIs, driven by policies. | The policies now decide who sees which records. |
| Migration | From VB.NET 3.5 to .NET 6 | The platform ran on VB.NET 3.5. | Move it to C# on .NET 6 and split services into clear layers. | It was prepared for Azure cloud services. |
| Circuit breaker | Holding the queue when a service fails | The analysis depends on AI services that can fail. | Stop new calls while a service is failing. | Work waits and continues when the service is back. |
| Approval | Approval and e-signature | Every bid needed approval and a signature. | Workflow rules, locked document versions and Adobe Acrobat Sign. | Approval and signing are automated, with reports. |
| Local cluster | Keeping the chat private | The client's data had to stay with the client. | Run the models on the client's own GPU cluster. | Data stayed in house. |
| 3 TB of files | Filling the knowledge graph | The knowledge sat in 3 TB of PDFs, Office files and images. | An ingestion tool that turns them into text with metadata. | The text feeds the knowledge graph and model training. |
| Scheduled jobs | One clock for every service | Each service needed jobs that run on a calendar. | A shared job system with its own scheduler, and tracing for every run. I led it. | The services share one way to plan and follow their background work. |
| Email templates | Emails that admins edit themselves | Notification emails need branding and more than one language. | A template manager with branding, languages and placeholders. | Admins change the emails themselves. |
| Law changes | A person approves every law change | Tax law changes, and a wrong rule would spoil every check. | Tools to create, monitor and sync the rules for each customer, with versions that can be rolled back. | No law change goes live before a person approves it. |
| 10,000 checks | Built to survive a restart | One click can start thousands of checks, and servers restart. | Temporal and a transactional outbox keep track of every step. | Designed for 10,000 checks from one click. This is a target, not a measured result. |

**Experience panel.** Six roles, newest first, with dates, company and resume bullets. Enosis is shown as two roles.

## Detail pages

A page exists only if it can show a problem, the options, the decision and the result. If the owner's contract or memory cannot carry that, it stays a panel. Each page is at most 700 words with one diagram, and its text is written with the owner in S6.

| Page | The decision it explains |
|---|---|
| AI assistant | How keeping a task on one machine cut the wait from 10 minutes to under 2 |
| Invoice checks | How to keep each customer's data apart, and keep a person in charge of the law |
| Healthcare platform | How to change the sign-in of 100k+ users without one risky day |
| CareerOps | How AI agents get to work in an app without seeing more than they should |
