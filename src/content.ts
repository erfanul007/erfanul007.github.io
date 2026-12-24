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

const detail = (name: string, title: string, problem: string, decision: string, result: string): Window => ({
  name,
  title,
  rows: [['Problem', problem], ['Decision', decision], ['Result', result]],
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
  lead: 'I build the part of software people rely on but never see.',
  rows: [
    ['Based in', 'Berlin, Germany'],
    ['Available', 'Now, anywhere in Germany'],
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
    title: 'One question goes in, and passes five systems',
    lead: 'I worked on each of them. Oldest first.',
  },
  {
    id: 'dental',
    name: 'Dental platform',
    parent: 'experience',
    label: 'Dental platform / Enosis Solutions, 2022 to 2024',
    title: 'One sign-in for 100,000+ users',
    lead: "For one of North America's largest platforms for dental practices.",
    rows: proof(
      'Changing the sign-in for everyone on one day is a big risk.',
      'Built the single sign-on (SSO) with Microsoft Entra, behind feature flags.',
      'It went out to 100,000+ users in stages, one practice group at a time.',
    ),
    windows: [
      detail(
        'The rollout',
        'One group of practices at a time',
        'A new sign-in for everyone on the same day is a big risk.',
        'Keep it behind feature flags, and switch it on for one group of dental practices at a time.',
        'Everyone else kept the old sign-in until their turn.',
      ),
      detail(
        'Patient records',
        'Deciding who sees which record',
        'In production, some users could open sensitive patient data they had no right to see.',
        'One central policy-based access layer (PBAC) across the APIs.',
        'The policy now decides who sees which records.',
      ),
      detail(
        'Migration',
        'From VB.NET 3.5 to .NET 6',
        'The platform ran on VB.NET 3.5.',
        'Moved it to C# on .NET 6 and split services into layers with onion architecture.',
        'It was prepared for Azure cloud services.',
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
      'Every bid is a pile of documents that someone has to read.',
      "Built the background processing that runs the AI analysis. I was the platform's largest contributor, with 150+ merged pull requests.",
      'Documents are read in the background, with progress shown.',
    ),
    more: [
      {
        label: 'Bid platform / the circuit breaker',
        title: 'When a service fails, the calls stop',
        lead: 'If an AI service fails, a circuit breaker stops new calls to it, like the one in a fuse box. Calls start again when the service is back.',
      },
    ],
    windows: [
      detail(
        'Circuit breaker',
        'Stopping calls to a failing service',
        'The analysis depends on AI services that can fail.',
        'A circuit breaker stops new calls while a service is failing.',
        'One failing service gets no more calls until it is back.',
      ),
      detail(
        'Approval',
        'Approval and e-signature',
        'Every bid needed approval and a signature.',
        'Workflow rules, locked document versions and Adobe Acrobat Sign.',
        'Approval and signing are automated, with approval reports.',
      ),
    ],
  },
  {
    id: 'assistant',
    name: 'AI assistant',
    parent: 'experience',
    label: 'AI assistant / InfinitiBit, 2025 to 2026',
    title: 'An answer in under 2 minutes, down from 10',
    lead: "A private AI assistant that runs on the client's own computers.",
    rows: proof(
      'An answer took 10 minutes.',
      "Sent each task's steps to the same running model, so it reuses what it has already read. Led six engineers across this and a tax platform.",
      'Under 2 minutes, and the data stays with the client.',
    ),
    more: [
      {
        label: 'AI assistant / GraphRAG',
        title: 'It follows the links between facts',
        lead: "Like a detective's board, one fact leads to the next. Only the few that matter go to the AI.",
        link: {
          text: 'Read my article on local AI models',
          href: 'https://www.linkedin.com/pulse/local-llms-hard-part-starts-after-deployment-md-erfanul-islam-bhuiyan-s4wvc',
        },
      },
    ],
    windows: [
      detail(
        'Local cluster',
        'Keeping the assistant private',
        "The client's data had to stay with the client.",
        "Run the models on the client's own GPU cluster.",
        'Data stayed in house. I led the backend and reviewed 45+ pull requests across this and a tax platform.',
      ),
      detail(
        'Answer quality',
        'Checking the answers',
        'A long conversation outgrows what a model can read at once, and a wrong answer can sound right.',
        'Sum up the history as it grows, and let a second AI model judge the answers (LLM-as-a-judge).',
        'Prompts and context were tested for answer quality.',
      ),
      detail(
        '3TB of files',
        'Filling the knowledge graph',
        'The knowledge sat in 3TB of PDFs, Office files and images.',
        'An ingestion tool that turns them into text with metadata.',
        'The text feeds the knowledge graph and model training.',
      ),
    ],
  },
  {
    id: 'safety',
    name: 'Safety software',
    parent: 'experience',
    label: 'Safety software / SDS Manager (Netpower), 2026',
    title: 'Say it once, and the right services hear it',
    lead: 'For a Norwegian company that builds quality and safety software.',
    rows: proof(
      'Separate services had to react to the same event.',
      'Built a shared .NET package that sends events through RabbitMQ.',
      'Services send email and notification events through one shared package.',
    ),
    windows: [
      detail(
        'Scheduled jobs',
        'One scheduler for several services',
        'Several services needed jobs that run on a calendar.',
        'A shared job system with its own scheduler, and tracing for every run. I led it.',
        'The services share one way to plan and follow their background work.',
      ),
      detail(
        'Email templates',
        'Emails that admins edit themselves',
        'Notification emails need branding and more than one language.',
        'A template manager with branding, languages and placeholders.',
        'Admins change the emails themselves.',
      ),
    ],
  },
  {
    id: 'invoices',
    name: 'Invoice checks',
    parent: 'experience',
    label: 'Invoice checks / InfinitiBit, Aug to Oct 2026',
    title: 'Every invoice checked against the law',
    lead: 'An AI product that checks invoices against German and EU tax law for VAT.',
    rows: proof(
      'A yes or no does not help if nobody can see which law it rests on.',
      'Designed the backend that names the exact law for each verdict.',
      'The proof of concept became a first product (MVP) that can serve many customers from one system (multi-tenant).',
    ),
    more: [
      {
        label: 'Invoice checks / privacy',
        title: 'One locked drawer for each customer',
        lead: "Every customer has a separate space in the database. The database itself blocks one customer from reading another's data.",
      },
    ],
    windows: [
      detail(
        'Law changes',
        'A person approves every law change',
        'Tax law changes, and a wrong rule would spoil every check.',
        'Tools to create, monitor and sync the rules for each customer, with versions that can be rolled back.',
        'No law change goes live before a person approves it.',
      ),
      detail(
        'Restarts',
        'Built to survive a restart',
        'One click may start thousands of checks, and a server can restart in the middle.',
        'Temporal and a transactional outbox keep track of every step.',
        'Designed for 10,000 checks from one click. This is a target, not a measured result.',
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
      ['RabbitMQ, Temporal', 'Invoice checks. RabbitMQ also at the bid platform and safety software'],
      ['LLMs, GraphRAG', 'AI assistant. LLMs also at invoice checks'],
      ['PostgreSQL, Neo4j', 'AI assistant. PostgreSQL also at invoice checks and CareerOps'],
      ['Azure, AWS', 'Azure at the dental platform, AWS at the bid platform'],
    ],
  },
  {
    id: 'projects',
    name: 'Projects',
    label: 'Projects',
    title: 'The answer arrives at my desk',
    lead: 'The five systems were work for companies. These are my own projects, some of them built with a team.',
  },
  {
    id: 'careerops',
    name: 'CareerOps',
    parent: 'projects',
    label: 'Project, live',
    title: 'CareerOps',
    lead: 'Tracks a job search from the first find to the offer.',
    rows: proof(
      'Jobs, resumes and follow-ups live in different places.',
      'Built all of it with .NET, PostgreSQL and React, plus an MCP server so AI agents can work in it.',
      'Live, with 1,100+ automated tests.',
    ),
    links: [{ text: 'Open CareerOps', href: careerops }, allProjects],
    windows: [
      detail(
        'How agents help',
        'AI agents that work inside the app',
        'AI agents should do the searching, while the decisions stay with me.',
        'Agents connect through an MCP server. The system decides what each one may read, and every change they make carries their name.',
        'They find and score jobs and tailor resumes. New jobs wait in a review queue, where I keep or drop them.',
      ),
    ],
  },
  {
    id: 'reonsight',
    name: 'ReonSight AI',
    parent: 'projects',
    label: 'Project, Big Berlin Hack, November 2026',
    title: 'ReonSight AI',
    lead: 'Helps energy installers turn a home visit into a finished checklist.',
    rows: proof(
      'A home visit leaves photos, video and talk to sort out.',
      'Built the backend and the voice questions, in a team of three.',
      'Each answer points to its photo, video second or sentence.',
    ),
    links: [{ text: 'See the code', href: reonsight }, allProjects],
    windows: [
      detail(
        'The sources',
        'No answer without evidence',
        'A wrong answer about a house is expensive when it is found late.',
        'Each answer cites its photo, video second or sentence. Gaps and contradictions are shown instead of guessed.',
        'Critical risks, such as a suspected asbestos roof, block the handover until a professional has checked them.',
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
      'Rebuilt my university app for Android and iOS from one Kotlin codebase.',
      '650+ automated tests, and load-tested with groups of 50,000 transactions.',
    ),
    links: [{ text: 'Open ExpenseXpert', href: expensexpert }, allProjects],
    windows: [
      detail(
        'Long trips',
        'Tested with 50,000 transactions',
        'My university app slowed down on trips with many expenses.',
        'Lists load page by page, and the database adds up the totals.',
        'Load-tested on Android with groups of 50,000 transactions.',
      ),
    ],
  },
  {
    id: 'awards',
    name: 'Awards',
    label: 'Awards',
    title: 'Won the Stackgini challenge with LitmusAI',
    lead: 'An AI agent that checks what software vendors claim.',
    rows: [
      [
        { text: '2026', href: 'https://lnkd.in/p/dWbW7q3q' },
        '"Agents with Taste" challenge at the Agentic Hackathon Berlin, in a team of three.',
      ],
      [
        { text: '2025', href: 'https://lnkd.in/p/dkmVfPed' },
        'Employee of the Month at InfinitiBit in July, for the bid platform.',
      ],
    ],
    links: [{ text: 'Watch the LitmusAI demo', href: litmusDemo }],
    windows: [
      detail(
        'Verdict rules',
        'A verdict you can check',
        'A green, yellow or red verdict on a vendor is only useful if someone can check it.',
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
        title: 'Competing first, then teaching it',
        rows: [
          ['Led', 'Vice president of the ACM wing in 2020. Organised contests, classes and programming camps.'],
          [
            'Taught',
            'Trainer at DIU ACM from May 2019 to December 2021. Ran algorithm classes and wrote practice material.',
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
    lead: 'I am in Berlin and can start now, anywhere in Germany.',
    rows: [
      ['Speaks', 'English C1 (IELTS 7), German A1 to A2'],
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
      about: 'Moved to Berlin, looking for a full-time role and building my own apps',
    },
    {
      dates: 'Aug to Oct 2026',
      title: 'Senior Backend Developer',
      company: 'InfinitiBit',
      about: 'Invoice checks, an AI product for VAT',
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
      about: 'Safety software: messaging, background jobs and document intelligence',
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
      about: 'AI assistant, and a platform for transfer-pricing tax',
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
      about: 'Bid platform',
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
      about: 'Dental platform',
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
    ['Languages', 'C#, Python, TypeScript, SQL, Kotlin, Go, Java, Rust, C/C++'],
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
      about: 'Turns a home visit into a finished checklist. Python, FastAPI, LangGraph',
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
    { name: 'InferPotato', state: 'In progress', about: 'Runs AI models offline on low-end phones' },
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
