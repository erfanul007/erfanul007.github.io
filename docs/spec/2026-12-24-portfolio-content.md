# Portfolio redesign: the stops

Status: the owner approved this spec on 2026-12-24. Site text is everything in a quoted block, every window and the three full lists. Every line of it needs the owner's approval before it ships. The words on the screen, the pointers and the parts are part of the drawing. The rules these stops follow are in [the master spec](2026-12-24-portfolio-redesign.md). Once S0 is built, the site's content file owns the words and this file keeps only what happens.

## How it is written

- For a reader who does not write software. The everyday word comes first, and the technical name follows where a hiring manager looks for it.
- A system has a label with the name of its business, the company and the years, a title, one lead sentence and three proof rows: Problem, What I did, Result.
- A result without a measurement says what changed.
- One name for one thing. The map, the text, the screen and the pointers use the same words. The pointers are "helpers". Software that acts for a user is an "AI agent".
- Numbers are written out: 100,000+. The resume's own bullets keep their form.
- The text makes sense on the plain page, where there is no light to follow.

## Where to find what

What a hiring manager or recruiter looks for, and the clicks it takes on a laptop. On a phone the map button adds one.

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
| Languages, permit | Contact | 1 |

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

While a system or a project is on, its heading on the map is lit too. A system's mark turns green once it is checked.

## Start

**Part.** The whole rack, complete and running, in its row of the server room and then in front of the visitor.

**What happens.** The terminal loads the site and sends the question. The orange light runs along the cable, the cable goes tight and draws the rack out of its row. Then the scroll hint starts.

> **Md Erfanul Islam Bhuiyan**
> Backend & AI Engineer
> I build the part of software people rely on but never see.
>
> Based in: Berlin, Germany
> Available: Now, anywhere in Germany
> Permit: Opportunity Card (Chancenkarte)
> Experience: Around 5 years, mostly enterprise SaaS, in .NET and Python
>
> Email me · Resume · GitHub · LinkedIn

**Terminal.** start erfanul.com. The name and role. Then one line for each step with its count: fonts, light and materials, server room and evening window, server parts, desk parts, screens and project pictures. Last: send the question. At the bottom: Tap or press any key to skip, and the share that is done.

**Screen.** ERFANUL / BACKEND & AI ENGINEER, the career line, AVAILABLE NOW. When the visitor starts to scroll: A QUESTION COMES IN, WHO IS ASKING?

**Pointers.** Orange: Scroll to open.

**On the parts.** ERFANUL on the foot of the rack.

## Experience

**Part.** The server, a machine two units tall.

**What happens.** The screen leaves its seat and hangs in the corner on its lead. The lead pulls the server out on its rails. Four helpers undo the four screws of the lid, and the lead lifts the lid off. The parts inside move a little apart, and four of them get a label with a line to them. The orange light draws its route from part to part. Then the parts settle back.

> *Experience*
> **One question goes in, and passes five systems**
> I worked on each of them. Oldest first.
>
> All my jobs

**Labels on the open server.** Dental platform, Enosis, 2022 to 2024. Bid platform, InfinitiBit, 2024 to 2025. AI assistant, InfinitiBit, 2025 to 2026. Invoice checks, InfinitiBit, 2026. Safety software has no label, because its part is outside the server.

**Screen.** FOLLOW THE LIGHT, five boxes with the numbers 1 to 5, 2022 TO 2026. During the moves: PULLING OUT / THE SERVER, LIFTING OFF / THE LID.

**Pointers.** Undoing screw 1 to 4.

**On the parts.** ERFANUL on the lid.

## Dental platform

**Part.** The network card, where everything from outside enters the server.

**What happens.** The lead picks up the network card and lifts off its small cooler. Eight groups of users stand at the card's ports. Two helpers take turns and move them across the sign-in chip, one group after another. The orange pointer checks the card. The cooler and the card go back.

> *Dental platform / Enosis Solutions, 2022 to 2024*
> **One sign-in for 100,000+ users**
> For one of North America's largest platforms for dental practices.
>
> Problem: Changing the sign-in for everyone on one day is a big risk.
> What I did: Built the single sign-on (SSO) with Microsoft Entra, behind feature flags.
> Result: It went out to 100,000+ users in stages, one practice group at a time.

**Screen.** WHO ARE YOU? Groups passing a gate. 2022-24 ENOSIS. During the moves: PICKING UP / THE NETWORK CARD, LIFTING OFF / ITS COOLER, and the way back.

**Pointers.** Moving group 1 to 8. Orange: Erfanul, then Checked.

**On the parts.** ENTRA on the card's chip.

**Windows.**

| Point | Title | Problem | Decision | Result |
|---|---|---|---|---|
| The rollout | One group of practices at a time | A new sign-in for everyone on the same day is a big risk. | Keep it behind feature flags, and switch it on for one group of dental practices at a time. | Everyone else kept the old sign-in until their turn. |
| Patient records | Deciding who sees which record | In production, some users could open sensitive patient data they had no right to see. | One central policy-based access layer (PBAC) across the APIs. | The policy now decides who sees which records. |
| Migration | From VB.NET 3.5 to .NET 6 | The platform ran on VB.NET 3.5. | Moved it to C# on .NET 6 and split services into layers with onion architecture. | It was prepared for Azure cloud services. |

**Link.** Read how it worked, to `/work/dental-platform`, if the page exists.

## Bid platform

**Part.** The processor and the memory beside it.

**What happens.** The lead lifts the big cooler off the processor. Under it are four cores. Documents wait in a queue on the memory. Each of four helpers takes one document to its core, and finished ones leave at the back. Then one core fails and turns red. The others wait, and no new document starts. The core recovers and the queue moves again. The orange pointer checks the processor. The cooler goes back.

> *Bid platform / InfinitiBit, 2024 to 2025*
> **AI reads the bid documents in the background**
> For a leading German energy company.
>
> Problem: Every bid is a pile of documents that someone has to read.
> What I did: Built the background processing that runs the AI analysis. I was the platform's largest contributor, with 150+ merged pull requests.
> Result: Documents are read in the background, with progress shown.

> *Bid platform / the circuit breaker*
> **When a service fails, the calls stop**
> If an AI service fails, a circuit breaker stops new calls to it, like the one in a fuse box. Calls start again when the service is back.

**Screen.** WHO DOES THE WORK? A queue and four cores, each BUSY or WAITING. 2024-25 INFINITIBIT. During the moves: LIFTING OFF / THE COOLER, and the way back.

**Pointers.** Reading document 1 to 4. While the core is down: Failed on one, Waiting on the others. Orange: Erfanul, then Checked.

**On the parts.** ERFANUL on the processor.

**Windows.**

| Point | Title | Problem | Decision | Result |
|---|---|---|---|---|
| Circuit breaker | Stopping calls to a failing service | The analysis depends on AI services that can fail. | A circuit breaker stops new calls while a service is failing. | One failing service gets no more calls until it is back. |
| Approval | Approval and e-signature | Every bid needed approval and a signature. | Workflow rules, locked document versions and Adobe Acrobat Sign. | Approval and signing are automated, with approval reports. |

## AI assistant

**Part.** The graphics card, the part of a server that runs AI models.

**What happens.** The lead picks up the graphics card and opens it layer by layer: cover, fans, cooling fins, copper plate. The bare board shows three named chips, and one helper stands at each. Above the main chip a small web of facts appears. One helper follows its links, and only the linked facts light up. The orange pointer checks the card. It closes layer by layer and goes back. Four helpers tighten the lid's screws and the lead pushes the server back into the rack.

> *AI assistant / InfinitiBit, 2025 to 2026*
> **An answer in under 2 minutes, down from 10**
> A private AI assistant that runs on the client's own computers.
>
> Problem: An answer took 10 minutes.
> What I did: Sent each task's steps to the same running model, so it reuses what it has already read. Led six engineers across this and a tax platform.
> Result: Under 2 minutes, and the data stays with the client.

> *AI assistant / GraphRAG*
> **It follows the links between facts**
> Like a detective's board, one fact leads to the next. Only the few that matter go to the AI.
>
> Read my article on local AI models

**Screen.** WHAT IS THE ANSWER? Two bars: 10 MIN, then 2 MIN with DONE. 2025-26 INFINITIBIT. During the moves: PICKING UP, OPENING, CLOSING and PUTTING BACK / THE GRAPHICS CARD. Then CLOSING / THE LID and PUSHING IN / THE SERVER.

**Pointers.** Taking the question, Running AI agents, Looking up facts. Later: Following links. Orange: Erfanul, then Checked. At the lid: Tightening screw 1 to 4.

**On the parts.** GPU 01, GRAPH RAG and LOCAL on the cover. FASTAPI, CREWAI and NEO4J on three chips.

**Windows.**

| Point | Title | Problem | Decision | Result |
|---|---|---|---|---|
| Local cluster | Keeping the assistant private | The client's data had to stay with the client. | Run the models on the client's own GPU cluster. | Data stayed in house. I led the backend and reviewed 45+ pull requests across this and a tax platform. |
| Answer quality | Checking the answers | A long conversation outgrows what a model can read at once, and a wrong answer can sound right. | Sum up the history as it grows, and let a second AI model judge the answers (LLM-as-a-judge). | Prompts and context were tested for answer quality. |
| 3TB of files | Filling the knowledge graph | The knowledge sat in 3TB of PDFs, Office files and images. | An ingestion tool that turns them into text with metadata. | The text feeds the knowledge graph and model training. |

**Link.** Read how it worked, to `/work/ai-assistant`, if the page exists.

## Safety software

**Part.** The network switch on the front of the rack, and the cords that leave it.

**What happens.** The camera moves to the rack's front. One event, drawn as a letter, enters the switch. A copy leaves on one cord to email, and another copy leaves on a second cord to notifications. The sender does it once. The orange pointer checks the switch.

> *Safety software / SDS Manager (Netpower), 2026*
> **Say it once, and the right services hear it**
> For a Norwegian company that builds quality and safety software.
>
> Problem: Separate services had to react to the same event.
> What I did: Built a shared .NET package that sends events through RabbitMQ.
> Result: Services send email and notification events through one shared package.

**Screen.** WHO NEEDS TO KNOW? One event, two listeners. 2026 SDS MANAGER.

**Pointers.** Sending one event, Sending the email, Sending the notification. Orange: Erfanul, then Checked.

**Windows.**

| Point | Title | Problem | Decision | Result |
|---|---|---|---|---|
| Scheduled jobs | One scheduler for several services | Several services needed jobs that run on a calendar. | A shared job system with its own scheduler, and tracing for every run. I led it. | The services share one way to plan and follow their background work. |
| Email templates | Emails that admins edit themselves | Notification emails need branding and more than one language. | A template manager with branding, languages and placeholders. | Admins change the emails themselves. |

## Invoice checks

**Part.** Four of the server's drives, in its front.

**What happens.** The lead pulls four drives out of the server's front, one for each customer. An invoice lands on each drive. Helpers read it, find the law and write the reason. Invoices keep landing, two on each drive. One of the eight turns red and the others green. The screen shows a verdict and a line for its reason. Every invoice goes into its own customer's drive and into no other. The orange pointer checks the drives and the lead pushes them in.

> *Invoice checks / InfinitiBit, Aug to Oct 2026*
> **Every invoice checked against the law**
> An AI product that checks invoices against German and EU tax law for VAT.
>
> Problem: A yes or no does not help if nobody can see which law it rests on.
> What I did: Designed the backend that names the exact law for each verdict.
> Result: The proof of concept became a first product (MVP) that can serve many customers from one system (multi-tenant).

> *Invoice checks / privacy*
> **One locked drawer for each customer**
> Every customer has a separate space in the database. The database itself blocks one customer from reading another's data.

**Screen.** IS THIS INVOICE OK? Invoices, each OK or NO. 2026 INFINITIBIT. During the moves: PULLING OUT and PUSHING IN / THE DRIVES.

**Pointers.** Reading, Finding the law, Writing the reason, Giving the verdict. Orange: Erfanul, then Checked.

**On the parts.** CUSTOMER 1 to 4 on the drives.

**Windows.**

| Point | Title | Problem | Decision | Result |
|---|---|---|---|---|
| Law changes | A person approves every law change | Tax law changes, and a wrong rule would spoil every check. | Tools to create, monitor and sync the rules for each customer, with versions that can be rolled back. | No law change goes live before a person approves it. |
| Restarts | Built to survive a restart | One click may start thousands of checks, and a server can restart in the middle. | Temporal and a transactional outbox keep track of every step. | Designed for 10,000 checks from one click. This is a target, not a measured result. |

**Link.** Read how it worked, to `/work/invoice-checks`, if the page exists.

## Skills

**Part.** The patch panel, where every cord of the rack is plugged in and labelled.

**What happens.** The screen returns to its seat. The camera moves to the patch panel. The seven rows of the list light up one after another. With each row, one helper plugs in that row's two cords and they glow.

> *Skills*
> **What I use, and where I used it**
>
> C#, .NET: Dental and bid platforms, safety software, CareerOps
> Python, FastAPI: AI assistant, invoice checks, ReonSight AI
> React, TypeScript: AI assistant, invoice checks, CareerOps
> RabbitMQ, Temporal: Invoice checks. RabbitMQ also at the bid platform and safety software
> LLMs, GraphRAG: AI assistant. LLMs also at invoice checks
> PostgreSQL, Neo4j: AI assistant. PostgreSQL also at invoice checks and CareerOps
> Azure, AWS: Azure at the dental platform, AWS at the bid platform
>
> All skills

**Screen.** ALL FIVE / CHECKED.

**Pointers.** One helper, named "Plugging in" and the tools of the lit row. Nothing is taken out here, so there is no check.

**On the parts.** A label for each row on the panel's strip. Logos, if the owner picks them and the brand rules allow: .NET, Python, React, RabbitMQ, PostgreSQL.

## The way home

This is a move between two stops. It has no text and is not on the map.

**Part.** The orange cable, from the patch panel to the laptop.

**What happens.** The light leaves through the patch panel. The camera follows it along the cable, down the rack and through the wall between the two rooms. The wall is cut open and hatched like a drawing in section, so the cable inside it shows. Behind it is a warm room. The light arrives at the laptop and the lid opens.

**Screen.** ANSWER SENT.

## Projects

**Part.** The laptop on the owner's desk.

**What happens.** The laptop's terminal lists the five systems, each with "checked", then "answer received".

> *Projects*
> **The answer arrives at my desk**
> The five systems were work for companies. These are my own projects, some of them built with a team.
>
> All projects

**On the parts.** The notebook lies open. On the left page a circle runs through three points, with OA = OB = OC. On the right page are four German words: HALLO, GENAU, DOCH, FEIERABEND.

## CareerOps

**Part.** The laptop, with the real product in a browser. The browser has two tabs, CareerOps and ReonSight AI.

**What happens.** The orange pointer clicks the CareerOps tab. Two AI agents work in the page, one scoring a job and one saving jobs.

> *Project, live*
> **CareerOps**
> Tracks a job search from the first find to the offer.
>
> Problem: Jobs, resumes and follow-ups live in different places.
> What I did: Built all of it with .NET, PostgreSQL and React, plus an MCP server so AI agents can work in it.
> Result: Live, with 1,100+ automated tests.
>
> Open CareerOps · All projects

**Pointers.** Orange: Erfanul. White: Agent: scoring, Agent: saving jobs.

| Point | Title | Problem | Decision | Result |
|---|---|---|---|---|
| How agents help | AI agents that work inside the app | AI agents should do the searching, while the decisions stay with me. | Agents connect through an MCP server. The system decides what each one may read, and every change they make carries their name. | They find and score jobs and tailor resumes. New jobs wait in a review queue, where I keep or drop them. |

**Link.** Read how it works, to `/work/careerops`, if the page exists.

## ReonSight AI

**Part.** The laptop, with the second tab.

**What happens.** The orange pointer clicks the ReonSight AI tab and the page changes.

> *Project, Big Berlin Hack, November 2026*
> **ReonSight AI**
> Helps energy installers turn a home visit into a finished checklist.
>
> Problem: A home visit leaves photos, video and talk to sort out.
> What I did: Built the backend and the voice questions, in a team of three.
> Result: Each answer points to its photo, video second or sentence.
>
> See the code · All projects

**Pointers.** Orange: Erfanul.

| Point | Title | Problem | Decision | Result |
|---|---|---|---|---|
| The sources | No answer without evidence | A wrong answer about a house is expensive when it is found late. | Each answer cites its photo, video second or sentence. Gaps and contradictions are shown instead of guessed. | Critical risks, such as a suspected asbestos roof, block the handover until a professional has checked them. |

## ExpenseXpert

**Part.** The phone beside the laptop.

**What happens.** The light moves to the phone. The phone lifts off the table and turns to the visitor. It shows who owes whom after a trip. The orange pointer presses the first repayment, and the phone lies down again.

> *Project, Android and iOS*
> **ExpenseXpert**
> Splits trip costs and keeps personal wallets.
>
> Problem: Splitting costs is hard when not everyone shares everything.
> What I did: Rebuilt my university app for Android and iOS from one Kotlin codebase.
> Result: 650+ automated tests, and load-tested with groups of 50,000 transactions.
>
> Open ExpenseXpert · All projects

**Pointers.** Orange: Settling up.

| Point | Title | Problem | Decision | Result |
|---|---|---|---|---|
| Long trips | Tested with 50,000 transactions | My university app slowed down on trips with many expenses. | Lists load page by page, and the database adds up the totals. | Load-tested on Android with groups of 50,000 transactions. |

## Awards

**Part.** The hackathon badge, hanging beside the trophy.

**What happens.** The camera moves in on the badge and the light stops at its clip. The trophy behind it stays dim.

> *Awards*
> **Won the Stackgini challenge with LitmusAI**
> An AI agent that checks what software vendors claim.
>
> 2026: "Agents with Taste" challenge at the Agentic Hackathon Berlin, in a team of three.
> 2025: Employee of the Month at InfinitiBit in July, for the bid platform.
>
> Watch the LitmusAI demo

Each year links to its proof.

**On the parts.** AGENTIC BERLIN, LITMUS AI and 1ST on the badge.

| Point | Title | Problem | Decision | Result |
|---|---|---|---|---|
| Verdict rules | A verdict you can check | A green, yellow or red verdict on a vendor is only useful if someone can check it. | I wrote the rules: which signs count, how much each one weighs, what blocks a product and what counts as evidence. | Every reason links to a source. Stackgini's CTO judged it on live products the agent had never seen. |

## Education

**Part.** The university trophy.

**What happens.** The camera steps back a little, the trophy lights up and the light moves to its rim.

> *Education*
> **BSc in Computer Science & Engineering**
> Daffodil International University, Dhaka, 2018 to 2022.
>
> Grade: 3.73 of 4.00, about 1.4 in the German system.
> Contests: Won my university's programming contest in 2021. Competed in the ICPC Dhaka Regional, a contest for university teams, in 2019 and 2020. Peak rank Expert on Codeforces (1623).
> Teaching: Trainer at DIU ACM from 2019 to 2021. Vice president of the programming club's ACM wing in 2020.

"Won my university's programming contest" and "Codeforces" link to their proof.

**On the parts.** DIU INTRA / CHAMPION 2021 on the trophy's plate.

| Point | Title | Led | Taught | Problems |
|---|---|---|---|---|
| Programming club | Competing first, then teaching it | Vice president of the ACM wing in 2020. Organised contests, classes and programming camps. | Trainer at DIU ACM from May 2019 to December 2021. Ran algorithm classes and wrote practice material. | Wrote problems for university and regional contests, and solved 2,500+ on online judges. |

## Contact

**Part.** The laptop, with the trophy and the badge beside it.

**What happens.** The camera steps back to the whole desk. The laptop shows the terminal of the start again and types "say hello". The orange pointer waits at the email button.

> *Contact*
> **Hiring for a backend or AI role?**
> I am in Berlin and can start now, anywhere in Germany.
>
> Speaks: English C1 (IELTS 7), German A1 to A2
> Permit: Opportunity Card (Chancenkarte)
>
> Email me · Copy address · Resume · GitHub · LinkedIn

**Laptop.** say hello. Backend & AI Engineer. Berlin, available now.

## All my jobs

The full list, opened from Experience or the screen. Newest first. Each entry shows title, dates, company and one line about the work, and opens in place to its place and bullets.

| Dates | Title | Company | The one line |
|---|---|---|---|
| Since Nov 2026 | Open to work | Berlin | Moved to Berlin, looking for a full-time role and building my own apps |
| Aug to Oct 2026 | Senior Backend Developer | InfinitiBit | Invoice checks, an AI product for VAT |
| Apr to Jul 2026 | Senior Software Engineer (Backend) | SDS Manager (Netpower) | Safety software: messaging, background jobs and document intelligence |
| Nov 2025 to Mar 2026 | Senior Backend Developer | InfinitiBit | AI assistant, and a platform for transfer-pricing tax |
| Nov 2024 to Nov 2025 | Backend Developer (.NET) | InfinitiBit | Bid platform |
| Apr to Jul 2024 | Senior Software Engineer | Enosis Solutions | Hiring platform, from Node.js to .NET 8 |
| Jan 2022 to Mar 2024 | Software Engineer | Enosis Solutions | Dental platform |

The bullets are the ones of the published resume, unchanged. Open to work has no bullets. The Senior role at Enosis carries the three bullets of the current site:

- Migrated a hiring platform from Node.js to .NET 8, restructuring it as a modular monolith that is easier to scale and extend.
- Delivered task management and other major UI features for a leading Angular-based project management product.
- Reviewed pull requests and mentored teammates.

## All skills

| Group | Skills |
|---|---|
| Languages | C#, Python, TypeScript, SQL, Kotlin, Go, Java, Rust, C/C++ |
| Backend | .NET, FastAPI, REST APIs, Node.js, Django, RabbitMQ, MassTransit, Quartz.NET, Celery, xUnit, pytest |
| Design | Clean Architecture, DDD, CQRS, microservices, event-driven systems |
| Access and security | Single sign-on (SSO), OAuth2/OIDC, Microsoft Entra, role-based access (RBAC), policy-based access (PBAC) |
| AI | Agent workflows, prompt and context engineering, LLM evaluation (LLM-as-a-judge), embeddings, RAG, GraphRAG, vector search, local LLMs, CrewAI, LangGraph, GraphBit, MCP servers, LiteLLM, Bifrost, Microsoft.Extensions.AI, Claude Code |
| Data | PostgreSQL, SQL Server, EF Core, Neo4j, Redis, pgvector, Qdrant, Snowflake |
| Cloud | Azure (Functions, Service Bus), AWS (S3, SES, CloudWatch), Microsoft Foundry, Microsoft Graph, SharePoint, Adobe Acrobat Sign |
| Running it | Temporal, OpenTelemetry, Grafana, Prometheus, Loki, Tempo, Docker, Linux, GitHub Actions, GitLab CI/CD, Git |
| Frontend | React, Angular, TailwindCSS |

## All projects

| Name | State | What it does |
|---|---|---|
| CareerOps | Live | Tracks a job search, with AI agents. .NET, PostgreSQL, React |
| ReonSight AI | Hackathon, team of three | Turns a home visit into a finished checklist. Python, FastAPI, LangGraph |
| ExpenseXpert | Shipped, Android and iOS | Splits trip costs. Kotlin Multiplatform |
| LitmusAI | Hackathon, won its challenge, team of three | Checks what software vendors claim. Python, LangGraph, Next.js |
| Paceframe | Live | Goals, check-ins and weighted quarterly reviews. .NET, PostgreSQL, React |
| InferPotato | In progress | Runs AI models offline on low-end phones |
| Rust AI Agent Hub | Code | A command-line chat with configurable AI agents. Rust |
| Go Clean Template | Code | A starting point for Go backends. Go, PostgreSQL, Redis |
| CPorBit | Code, team project | Suggests practice problems to competitive programmers. Python, Django, React |

## Small words

Text that belongs to no stop.

| Where | Text |
|---|---|
| Home page title | Md Erfanul Islam Bhuiyan, Backend & AI Engineer |
| Home page description | Backend & AI Engineer in Berlin with around 5 years of experience, mostly enterprise SaaS, in .NET and Python. |
| Header buttons | Map, on a phone. Resume. Plain page, or Story when the plain page is on |
| Job entry in All my jobs | Details |
| Copy address, once clicked | Copied |
| Page that does not exist | This page does not exist. The address may be old or mistyped. Go to the start |
| Slow device | This device draws the story slowly. Read the plain page |

## Where the build differs from the prototype

The prototype is the reference for look and motion. The build changes these points.

| In the prototype | In the build |
|---|---|
| The drives say TENANT | CUSTOMER 1 to 4 |
| Some helpers are named after a thing, such as Worker 1 and Email | A job with a verb, as listed at each stop |
| All my jobs shows one line for each job | Each entry opens to its bullets |
| Contact has no copy button | Copy address |
| Some titles, rows and windows have older words | The words of this file |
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
