// Every word of the site. The pages only lay it out.

export type Link = { text: string; href: string };
/** Plain text, or text with links in it. */
export type Text = string | (string | Link)[];
export type Row = [label: string | Link, text: Text];
export type Window = { name: string; title: string; rows: Row[] };

export type Stop = {
  id: string;
  /** Name on the map. */
  name: string;
  /** Id of the heading it sits under on the map. */
  parent?: string;
  label: string;
  title: string;
  lead?: string;
  rows?: Row[];
  /** Further text blocks of the same stop. */
  more?: { label: string; title: string; lead: string; link?: Link }[];
  links?: Link[];
  windows?: Window[];
};

const email = 'eib.erfan@gmail.com';
const resume = { text: 'Resume', href: '/Md-Erfanul-Islam-Bhuiyan-Resume.pdf' };
const github = { text: 'GitHub', href: 'https://github.com/erfanul007' };
const linkedin = { text: 'LinkedIn', href: 'https://linkedin.com/in/erfanul007' };
const emailMe = { text: 'Email me', href: `mailto:${email}` };
const allProjects = { text: 'All projects', href: '#all-projects' };
const careerops = 'https://careerops.erfanul.com';
const reonsight = 'https://github.com/erfanul007/ReonSightAI';
const expensexpert = 'https://expensexpert.erfanul.com';
const litmusDemo = 'https://youtu.be/UBt5ZFu-RE4';

const detail = (name: string, title: string, problem: string, solution: string, result: string): Window => ({
  name,
  title,
  rows: [['Problem', problem], ['Solution', solution], ['Result', result]],
});
const proof = (problem: string, did: string, result: string): Row[] => [
  ['Problem', problem],
  ['What I did', did],
  ['Result', result],
];

export const site = {
  url: 'https://erfanul.com',
  name: 'Md Erfanul Islam Bhuiyan',
  shortName: 'Erfanul Islam',
  role: 'Backend & AI Engineer',
  title: 'Md Erfanul Islam Bhuiyan, Backend & AI Engineer',
  description:
    'Backend & AI Engineer in Berlin with around 5 years of experience, mostly enterprise SaaS, in .NET and Python.',
  email,
  resume,
  profiles: [github.href, linkedin.href, 'https://leetcode.com/u/erfanul007', 'https://x.com/erfanul007'],
};

export const start = {
  lead: "I build backend systems for business software, and AI that shows where its answers come from. My work so far includes the sign-in for 100,000+ users, and cutting an AI assistant's answer time from 10 minutes to under 2.",
  rows: [
    ['Based in', 'Berlin, Germany'],
    ['Available', 'For interviews right away, for roles anywhere in Germany'],
    ['Permit', 'Opportunity Card (Chancenkarte)'],
    ['Experience', 'Around 5 years, mostly enterprise SaaS, in .NET and Python'],
  ] as Row[],
  links: [emailMe, resume, github, linkedin],
};

export const notFound = {
  title: 'This page does not exist',
  lead: 'The address may be old or mistyped.',
  link: { text: 'Go to the start', href: '/' },
};

export const stops: Stop[] = [
  {
    id: 'experience',
    name: 'Experience',
    label: 'Experience',
    title: 'Five systems I worked on',
    lead: 'Oldest first. I did this work from Dhaka, and moved to Berlin in November 2026.',
  },
  {
    id: 'dental',
    name: 'Dental platform',
    parent: 'experience',
    label: 'Dental platform / Enosis Solutions, 2022 to 2024',
    title: 'One sign-in for 100,000+ users',
    lead: "For one of North America's largest platforms for dental practices.",
    rows: proof(
      'Switching every user to a new sign-in on the same day is risky.',
      'Built the single sign-on (SSO) with Microsoft Entra and put it behind feature flags.',
      'It was switched on for 100,000+ users in stages, one practice group at a time.',
    ),
    windows: [
      detail(
        'Patient records',
        'Deciding who sees which record',
        'In production, some users could open sensitive patient data they had no right to see.',
        'Built one central access layer across the APIs (policy-based access control, PBAC).',
        'That fixed the unauthorised access. One set of policies decides who can open which record.',
      ),
      detail(
        'Migration',
        'From VB.NET 3.5 to .NET 6',
        'The platform ran on VB.NET with .NET 3.5, which came out in 2007.',
        'Worked on the move to C# and .NET 6, and split services into layers (onion architecture).',
        'The move prepared the platform for Azure cloud services.',
      ),
      detail(
        'Email service',
        "Mail from each practice's own account",
        "Mail had to go out from the practices' own accounts, with their own templates.",
        'Built a separate serverless service on Azure Functions and Service Bus.',
        'Email can scale without scaling the rest of the platform.',
      ),
    ],
  },
  {
    id: 'bid',
    name: 'Bid platform',
    parent: 'experience',
    label: 'Bid platform / InfinitiBit, 2024 to 2025',
    title: 'AI reads the bid documents in the background',
    lead: 'For a leading German energy company.',
    rows: proof(
      'Each bid comes with request, technical and pricing documents that have to be analysed.',
      "Built the background jobs that run the AI analysis. I was the platform's largest contributor, with 150+ merged pull requests.",
      'Each analysis shows its progress while it runs.',
    ),
    more: [
      {
        label: 'Bid platform / the circuit breaker',
        title: 'What happens when an AI service fails',
        lead: 'I added a circuit breaker, named after the one in a fuse box. After repeated failures it stops new calls to the service, and after a pause it tries again.',
      },
    ],
    windows: [
      detail(
        'Approval',
        'Getting a bid signed',
        'A bid has to be approved and signed.',
        'Built workflow rules, locked document versions and e-signature through Adobe Acrobat Sign.',
        'The platform runs the approval and signing steps, and produces approval reports.',
      ),
      detail(
        'Integrations',
        'Connecting the modules and outside services',
        'The modules had to work with each other and with services outside the platform.',
        'Connected the modules with events over RabbitMQ (MassTransit), and integrated SharePoint, AWS S3, SES and CloudWatch.',
        'A module sends an event without having to know who handles it.',
      ),
    ],
  },
  {
    id: 'assistant',
    name: 'AI assistant',
    parent: 'experience',
    label: 'AI assistant / InfinitiBit, 2025 to 2026',
    title: 'An answer in under 2 minutes, down from 10',
    lead: "A private AI assistant that runs on the client's own servers.",
    rows: proof(
      'An answer took 10 minutes. The steps of one task could land on different copies of the model, and a copy that had not seen the task had to read everything from the start.',
      'Sent every step of a task to the same copy, so it could reuse what it had already read (its cache). Led six engineers across the assistant and a tax platform, and planned the work of two of them.',
      'Answers came back in under 2 minutes, mainly because of that change.',
    ),
    more: [
      {
        label: 'AI assistant / GraphRAG',
        title: 'How the assistant finds its facts',
        lead: 'The documents are turned into a graph of linked facts (GraphRAG). The assistant follows the links to find what is related to the question, and answers from that.',
        link: {
          text: 'Read my article on local AI models',
          href: 'https://www.linkedin.com/pulse/local-llms-hard-part-starts-after-deployment-md-erfanul-islam-bhuiyan-s4wvc',
        },
      },
    ],
    windows: [
      {
        name: 'Local cluster',
        title: 'Keeping the assistant private',
        rows: [
          ['Problem', "The client's data should not leave its own network."],
          ['Solution', "Ran the models on the client's own GPU cluster."],
          ['Result', 'The data stayed with the client.'],
          ['My part', 'Led the backend and the technical talks with the client.'],
        ],
      },
      detail(
        'Answer quality',
        'Checking the answers',
        "A long conversation is more than a model can read at once, and the model's answers need checking.",
        'Summarised the history as it grew, and had an AI model score the answers (LLM-as-a-judge).',
        'I could compare prompts by the quality of the answers they led to.',
      ),
      detail(
        '3 TB of files',
        'Filling the knowledge graph',
        'The source material was 3 TB of PDFs, Office files and images.',
        'Built a tool that turns them into text with metadata.',
        'The text feeds the knowledge graph and model training.',
      ),
      {
        name: 'Tax platform',
        title: 'The other product I worked on then',
        rows: [
          ['What it is', 'A platform for transfer-pricing tax.'],
          [
            'What I did',
            'Designed the backend, and built the single sign-on, role-based access, document storage and the import of working papers.',
          ],
          ['Reviews', '45+ pull requests across both products.'],
        ],
      },
    ],
  },
  {
    id: 'safety',
    name: 'Safety software',
    parent: 'experience',
    label: 'Safety software / SDS Manager (Netpower), 2026',
    title: 'One shared way to send events between services',
    lead: 'For a Norwegian company that builds quality and safety software.',
    rows: proof(
      'Several services had to tell each other when something happened.',
      'Built a shared .NET package that sends events through RabbitMQ.',
      'Email and notification events use it.',
    ),
    windows: [
      detail(
        'Document intelligence',
        'Preparing documents for AI',
        'A long document is hard for an AI model to work with as one piece.',
        'Built a .NET 10 service that cuts it into sections and describes each one in two ways, by its words (sparse vectors) and by its meaning (dense embeddings).',
        'A section can be matched either way.',
      ),
      detail(
        'Scheduled jobs',
        'One scheduler for several services',
        'Several services needed background jobs that repeat on a calendar.',
        'Led the development of one shared job system with its own scheduler and tracing.',
        'Each service schedules and traces its jobs through the shared system.',
      ),
      detail(
        'Email templates',
        'Branded emails in several languages',
        'Notification emails needed branding and more than one language.',
        'Built a template manager that handles both, with placeholders.',
        'Admins edit the emails themselves.',
      ),
    ],
  },
  {
    id: 'invoices',
    name: 'Invoice checks',
    parent: 'experience',
    label: 'Invoice checks / InfinitiBit, Aug to Oct 2026',
    title: 'Invoices checked against German and EU tax law',
    lead: 'An AI product for VAT.',
    rows: proof(
      'The product gives a verdict on each invoice, and people need to see which law it is based on.',
      'Designed the Python backend, and took the proof of concept to a first product (MVP).',
      'Every verdict names the exact law behind it.',
    ),
    more: [
      {
        label: 'Invoice checks / privacy',
        title: "Each customer's data is kept apart",
        lead: "One system can serve many customers (multi-tenant). Each gets its own PostgreSQL schema and role, so the database itself blocks one customer from reading another's data.",
      },
    ],
    windows: [
      detail(
        'Law changes',
        'Keeping up with tax law',
        'Tax law changes, and a wrong rule would affect every check after it.',
        'Built tools to create, monitor and sync the rules for each customer, with versions that can be rolled back.',
        'A person approves every law change before it goes live.',
      ),
      detail(
        'Restarts',
        'Checks that survive a restart',
        'One click may start thousands of checks, and a server can restart in the middle.',
        'Led the adoption of Temporal, which keeps track of every step, and used a transactional outbox so no message is lost when a server stops.',
        'Checks carry on after a restart. Designed for 10,000 checks from one click, which is a target and has not been measured.',
      ),
      detail(
        'Tracing and cost',
        'Following each check and what it costs',
        'A check runs through the API, workers and AI models, and every AI call costs money.',
        'Added tracing with OpenTelemetry and Grafana. Set up an AI gateway (Bifrost) with the DevOps team, with a key for each app.',
        'Failures can be traced in one place, and AI costs can be controlled for each app.',
      ),
    ],
  },
  {
    id: 'skills',
    name: 'Skills',
    label: 'Skills',
    title: 'What I use, and where I used it',
    rows: [
      ['C#, .NET', 'Dental and bid platforms, safety software, CareerOps'],
      ['Python, FastAPI', 'AI assistant, invoice checks, ReonSight AI'],
      ['React, TypeScript', 'AI assistant, invoice checks, CareerOps'],
      ['RabbitMQ, Temporal', 'Invoice checks. RabbitMQ also in the bid platform and safety software'],
      ['LLMs, GraphRAG', 'AI assistant, with Neo4j. LLMs also in invoice checks'],
      ['PostgreSQL, SQL Server', 'PostgreSQL in the AI assistant, invoice checks and CareerOps. SQL Server in the dental and bid platforms'],
      ['Azure, AWS', 'Azure in the dental platform, AWS in the bid platform'],
    ],
  },
  {
    id: 'projects',
    name: 'Projects',
    label: 'Projects',
    title: 'My own projects',
    lead: 'Some I built alone, and some with a team.',
  },
  {
    id: 'careerops',
    name: 'CareerOps',
    parent: 'projects',
    label: 'Project, live',
    title: 'CareerOps',
    lead: 'Tracks a job search from the first find to the offer.',
    rows: proof(
      'Jobs, resumes and follow-ups end up in different places.',
      'Built all of it with .NET, PostgreSQL and React, and added an MCP server so AI agents can work in it.',
      'Live, with 1,100+ automated tests.',
    ),
    links: [{ text: 'Open CareerOps', href: careerops }, allProjects],
    windows: [
      detail(
        'AI agents',
        'What they can do in the app',
        'I want AI agents to do the searching while I make the decisions.',
        'Agents connect through an MCP server. The system decides what each one may read, and every change they make carries their name.',
        'They find and score jobs and tailor resumes. I decide where to apply.',
      ),
    ],
  },
  {
    id: 'reonsight',
    name: 'ReonSight AI',
    parent: 'projects',
    label: 'Project, Big Berlin Hack, November 2026',
    title: 'ReonSight AI',
    lead: "Fills an energy installer's checklist from a home visit.",
    rows: proof(
      'A home visit leaves photos, video and a long conversation to sort out.',
      'In a team of three, I built the backend that answers questions about the visit by text or voice, and wrote the agent prompts.',
      'Each answer points to the photo, the second of video or the sentence it came from.',
    ),
    links: [{ text: 'See the code', href: reonsight }, allProjects],
    windows: [
      detail(
        'Open risks',
        'What stops a handover',
        'Some risks in a house, such as an asbestos roof, are expensive to find late.',
        'The app marks missing and conflicting answers, and flags risks for the installer.',
        'Critical findings block the handover until a professional has checked them.',
      ),
    ],
  },
  {
    id: 'expensexpert',
    name: 'ExpenseXpert',
    parent: 'projects',
    label: 'Project, Android and iOS',
    title: 'ExpenseXpert',
    lead: 'Splits trip costs and keeps personal wallets.',
    rows: proof(
      'Splitting costs is hard when not everyone shares everything.',
      'Rebuilt my university app for Android and iOS in one Kotlin codebase.',
      'Shipped on Android and iOS, with 650+ automated tests.',
    ),
    links: [{ text: 'Open ExpenseXpert', href: expensexpert }, allProjects],
    windows: [
      detail(
        'Long trips',
        'Keeping big groups fast',
        'My university app slowed down on trips with many expenses.',
        'Lists load page by page, and the database adds up the totals.',
        'Load-tested on Android with groups of 50,000 transactions.',
      ),
      detail(
        'How it is built',
        'Written by AI agents, approved by me',
        'The app handles money, so every total has to be right to the cent.',
        'Claude Code agents write each change from a written spec, tests first. Other agents review it, and I approve every merge.',
        'The 650+ automated tests run on every commit.',
      ),
    ],
  },
  {
    id: 'awards',
    name: 'Awards',
    label: 'Awards',
    title: 'Won an AI hackathon challenge with LitmusAI',
    lead: 'An AI agent that checks what software vendors claim.',
    rows: [
      [
        '2026',
        [
          { text: 'Stackgini\'s "Agents with Taste" challenge', href: 'https://lnkd.in/p/dWbW7q3q' },
          ' at the Agentic Hackathon Berlin, in a team of three.',
        ],
      ],
      [
        '2025',
        [
          { text: 'Employee of the Month', href: 'https://lnkd.in/p/dkmVfPed' },
          ' at InfinitiBit in July, for the bid platform.',
        ],
      ],
    ],
    links: [{ text: 'Watch the LitmusAI demo', href: litmusDemo }],
    windows: [
      detail(
        'Verdict rules',
        'How a vendor gets its verdict',
        'A green, yellow or red verdict is only useful if someone can check it.',
        'I wrote the rules: which signs count, how much each one weighs, what blocks a product and what counts as evidence.',
        "Every reason links to a source. Stackgini's CTO judged it on live products the agent had never seen.",
      ),
    ],
  },
  {
    id: 'education',
    name: 'Education',
    label: 'Education',
    title: 'BSc in Computer Science & Engineering',
    lead: 'Daffodil International University, Dhaka, 2018 to 2022.',
    rows: [
      ['Grade', '3.73 of 4.00, about 1.4 in the German system.'],
      [
        'Contests',
        [
          {
            text: "Won my university's programming contest",
            href: 'https://toph.co/c/diu-intra-university-2021/standings',
          },
          ' in 2021. Competed in the ICPC Dhaka Regional, a contest for university teams, in 2019 and 2020. Peak rank Expert on ',
          { text: 'Codeforces', href: 'https://codeforces.com/profile/erfanul007' },
          ' (1623).',
        ],
      ],
      [
        'Teaching',
        "Trainer at DIU ACM from 2019 to 2021. Vice president of the programming club's ACM wing in 2020.",
      ],
    ],
    windows: [
      {
        name: 'Programming club',
        title: 'Contests, classes and problem setting',
        rows: [
          ['Led', 'Organised contests, classes and programming camps.'],
          [
            'Taught',
            'Ran algorithm classes and wrote practice material.',
          ],
          ['Problems', 'Wrote problems for university and regional contests, and solved 2,500+ on online judges.'],
        ],
      },
    ],
  },
  {
    id: 'contact',
    name: 'Contact',
    label: 'Contact',
    title: 'Hiring for a backend or AI role?',
    lead: 'I live in Berlin, can interview right away and would move anywhere in Germany.',
    rows: [
      ['Speaks', 'English C1 (IELTS 7), German A1 to A2, still learning'],
      ['Permit', 'Opportunity Card (Chancenkarte)'],
    ],
    links: [emailMe, resume, github, linkedin],
  },
];

export const mapName = 'Map';
export const copyButton = { text: 'Copy address', done: 'Copied' };

export type Job = { dates: string; title: string; company: string; about: string; place?: string; bullets?: string[] };

// Bullets are the ones of the published resume, unchanged.
export const jobs = {
  id: 'all-jobs',
  name: 'All my jobs',
  details: 'Details',
  items: [
    {
      dates: 'Since Nov 2026',
      title: 'Open to work',
      company: 'Berlin',
      about: 'Moved to Berlin. Looking for a full-time role and building my own apps',
    },
    {
      dates: 'Aug to Oct 2026',
      title: 'Senior Backend Developer',
      company: 'InfinitiBit',
      about: 'Invoice checks, an AI product for VAT, at a German startup',
      place: 'Dhaka, Bangladesh',
      bullets: [
        'Architected the Python/FastAPI and PostgreSQL backend of an AI VAT-validation product that checks invoices against German and EU tax law and cites the legal provision behind every verdict.',
        'Evolved the proof of concept into a multi-tenant SaaS MVP with SSO, role-based access, credit billing and audit logs, isolating each customer’s data by PostgreSQL schema and database role on every query.',
        'Engineered fault-tolerant Temporal workflows with a transactional outbox over a shared RabbitMQ event contract, sized to run 10,000 validations from one click and recover after restarts.',
        'Instrumented the API, workers and LLM calls end to end with OpenTelemetry and Grafana. Set up Bifrost with the DevOps team as an AI gateway with per-app virtual keys to control token costs across LLM providers.',
        'Delivered tooling to create, monitor and sync each customer’s tax-law knowledge graph, with versioning for easy rollback and human approval before any law change goes live. Worked on the product’s React frontend.',
        'Introduced an AI-assisted delivery workflow with Claude Code and reusable agent skills. Reviewed 35+ pull requests and mentored two junior developers.',
      ],
    },
    {
      dates: 'Apr to Jul 2026',
      title: 'Senior Software Engineer (Backend)',
      company: 'SDS Manager (Netpower)',
      about: 'Safety software for a Norwegian company, with messaging, background jobs and document intelligence',
      place: 'Dhaka, Bangladesh',
      bullets: [
        'Created a .NET 10 document-intelligence service with smart chunking, sparse vectors and dense embeddings.',
        'Led development of a shared background-job system for quality-management microservices, with custom recurrence scheduling and OpenTelemetry tracing.',
        'Packaged RabbitMQ messaging into a reusable library for notification and email events between microservices, and set up CI/CD pipelines for multiple service repositories.',
        'Developed an email template manager with branding, multi-language support and placeholders, so admins edit notification emails themselves.',
      ],
    },
    {
      dates: 'Nov 2025 to Mar 2026',
      title: 'Senior Backend Developer',
      company: 'InfinitiBit',
      about: 'AI assistant and a transfer-pricing tax platform, for a client of InfinitiBit',
      place: 'Dhaka, Bangladesh',
      bullets: [
        'Owned technical client communication for a multi-agent GraphRAG assistant and a tax platform, turning requirements into SSO, access control and ingestion, and worked on both React frontends.',
        'Led backend development of the private assistant on a local GPU cluster, cutting response time from 10 minutes to under 2 by routing each agent loop to the same model instance to reuse its cache.',
        'Engineered prompts and context with cumulative history summarisation for long conversations, and evaluated answer quality using LLM-as-a-judge.',
        'Created a document ingestion tool that converted 3 TB of PDFs, Office files and images into text with metadata for the knowledge graph and model training.',
        'Reviewed 45+ pull requests across both products and planned work for two developers.',
      ],
    },
    {
      dates: 'Nov 2024 to Nov 2025',
      title: 'Backend Developer (.NET)',
      company: 'InfinitiBit',
      about: 'Bid platform for a German energy company',
      place: 'Dhaka, Bangladesh',
      bullets: [
        'Built core modules of a .NET 8 bid-management platform for a leading German energy company as its largest contributor, with 150+ merged pull requests.',
        'Orchestrated AI analysis of bid documents (RFQ, technical, pricing) with background jobs, progress tracking and a circuit breaker.',
        'Connected modules through event-driven messaging on MassTransit and RabbitMQ, and integrated SharePoint, AWS S3, SES and CloudWatch into the platform.',
        'Designed the architecture and AWS cost model of a power-utility platform sized for 7,500 sensor messages/sec.',
      ],
    },
    {
      dates: 'Apr to Jul 2024',
      title: 'Senior Software Engineer',
      company: 'Enosis Solutions',
      about: 'Hiring platform, from Node.js to .NET 8',
      place: 'Dhaka, Bangladesh',
      bullets: [
        'Migrated a hiring platform from Node.js to .NET 8, restructuring it as a modular monolith that is easier to scale and extend.',
        'Delivered task management and other major UI features for a leading Angular-based project management product.',
        'Reviewed pull requests and mentored teammates.',
      ],
    },
    {
      dates: 'Jan 2022 to Mar 2024',
      title: 'Software Engineer',
      company: 'Enosis Solutions',
      about: 'Dental platform for a US client',
      place: 'Dhaka, Bangladesh',
      bullets: [
        'Migrated a US-based B2B SaaS, one of North America’s largest dental practice management platforms, from VB.NET 3.5 to C# .NET 6, preparing it for Azure cloud services.',
        'Fixed unauthorised access to sensitive patient data in production with a central policy-based access control (PBAC) layer across APIs, restricting who sees which records.',
        'Implemented Microsoft Entra SSO (OAuth2/OIDC) for 100k+ users through a feature-flagged progressive rollout.',
        'Built a serverless, independently scaling email service on Azure Functions and Service Bus that sends mail from practices’ own accounts and templates.',
      ],
    },
  ] as Job[],
};

export const skills = {
  id: 'all-skills',
  name: 'All skills',
  rows: [
    ['Languages at work', 'C#, Python, TypeScript, SQL'],
    ['Languages in my own time', 'Kotlin, Go, Rust, Java. C/C++ in programming contests'],
    [
      'Backend',
      '.NET, FastAPI, REST APIs, Node.js, Django, RabbitMQ, MassTransit, Quartz.NET, Celery, xUnit, pytest',
    ],
    ['Design', 'Clean Architecture, DDD, CQRS, microservices, event-driven systems'],
    [
      'Access and security',
      'Single sign-on (SSO), OAuth2/OIDC, Microsoft Entra, role-based access (RBAC), policy-based access (PBAC)',
    ],
    [
      'AI',
      'Agent workflows, prompt and context engineering, LLM evaluation (LLM-as-a-judge), embeddings, RAG, GraphRAG, vector search, local LLMs, CrewAI, LangGraph, GraphBit, MCP servers, LiteLLM, Bifrost, Microsoft.Extensions.AI, Claude Code',
    ],
    ['Data', 'PostgreSQL, SQL Server, EF Core, Neo4j, Redis, pgvector, Qdrant, Snowflake'],
    [
      'Cloud',
      'Azure (Functions, Service Bus), AWS (S3, SES, CloudWatch), Microsoft Foundry, Microsoft Graph, SharePoint, Adobe Acrobat Sign',
    ],
    [
      'Running it',
      'Temporal, OpenTelemetry, Grafana, Prometheus, Loki, Tempo, Docker, Linux, GitHub Actions, GitLab CI/CD, Git',
    ],
    ['Frontend', 'React, Angular, TailwindCSS'],
  ] as Row[],
};

export type Project = { name: string; href?: string; state: string; about: string };

export const projects = {
  id: 'all-projects',
  name: 'All projects',
  items: [
    {
      name: 'CareerOps',
      href: careerops,
      state: 'Live',
      about: 'Tracks a job search, with AI agents. .NET, PostgreSQL, React',
    },
    {
      name: 'ReonSight AI',
      href: reonsight,
      state: 'Hackathon, team of three',
      about: "Fills an energy installer's checklist from a home visit. Python, FastAPI, LangGraph",
    },
    {
      name: 'ExpenseXpert',
      href: expensexpert,
      state: 'Shipped, Android and iOS',
      about: 'Splits trip costs. Kotlin Multiplatform',
    },
    {
      name: 'LitmusAI',
      href: litmusDemo,
      state: 'Hackathon, won its challenge, team of three',
      about: 'Checks what software vendors claim. Python, LangGraph, Next.js',
    },
    {
      name: 'Paceframe',
      href: 'https://paceframe.erfanul.com',
      state: 'Live',
      about: 'Goals, check-ins and weighted quarterly reviews. .NET, PostgreSQL, React',
    },
    { name: 'InferPotato', state: 'In progress', about: 'Meant to run AI models offline on low-end phones. Kotlin Multiplatform' },
    {
      name: 'Rust AI Agent Hub',
      href: 'https://github.com/erfanul007/rust-ai-agent-hub',
      state: 'Code',
      about: 'A command-line chat with configurable AI agents. Rust',
    },
    {
      name: 'Go Clean Template',
      href: 'https://github.com/erfanul007/go-clean-template',
      state: 'Code',
      about: 'A starting point for Go backends. Go, PostgreSQL, Redis',
    },
    {
      name: 'CPorBit',
      href: 'https://github.com/smhimran/CPorBit',
      state: 'Code, team project',
      about: 'Suggests practice problems to competitive programmers. Python, Django, React',
    },
  ] as Project[],
};
