// Every text of the page. The pages only lay it out. The few words inside the scene are in src/scene.

export type Link = { text: string; href: string };
/** Plain text, or text with links in it. */
export type Text = string | (string | Link)[];
/** The tools something is built with, shown as chips. */
export type Tools = { tools: string[] };
export type Row = [label: string | Link, content: Text | Tools];
/** A short text that opens from a part of the scene. */
export type Detail = { name: string; title: string; rows: Row[] };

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
  windows?: Detail[];
};

const email = 'eib.erfan@gmail.com';
const resume = { text: 'Resume', href: '/Md-Erfanul-Islam-Bhuiyan-Resume.pdf' };
const github = { text: 'GitHub', href: 'https://github.com/erfanul007' };
const linkedin = { text: 'LinkedIn', href: 'https://linkedin.com/in/erfanul007' };
const emailMe = { text: 'Email me', href: `mailto:${email}` };
const allJobs = { text: 'All my jobs', href: '#all-jobs' };
const allSkills = { text: 'All skills', href: '#all-skills' };
const allProjects = { text: 'All projects', href: '#all-projects' };
const careerops = 'https://careerops.erfanul.com';
const designPaths = { careerops: '/work/careerops/', invoices: '/work/invoice-checks/' };
const systemDesign = (href: string) => ({ text: 'System design', href });
const reonsight = 'https://github.com/erfanul007/ReonSightAI';
const expensexpert = 'https://expensexpert.erfanul.com';
const litmusDemo = 'https://youtu.be/UBt5ZFu-RE4';

const detail = (name: string, title: string, problem: string, solution: string, result: string): Detail => ({
  name,
  title,
  rows: [['Problem', problem], ['Solution', solution], ['Result', result]],
});
export const builtWith = 'Built with';
const proof = (problem: string, did: string, result: string, names: string[]): Row[] => [
  ['Problem', problem],
  ['What I did', did],
  ['Result', result],
  [builtWith, { tools: names }],
];

/** The same tools stand at a stop and in the full lists. */
const tools = {
  dental: ['C#', '.NET 6', 'Microsoft Entra', 'SQL Server', 'Azure'],
  bid: ['.NET 8', 'SQL Server', 'RabbitMQ', 'Quartz.NET', 'AWS'],
  assistant: ['Python', 'FastAPI', 'CrewAI', 'Neo4j', 'PostgreSQL'],
  invoices: ['Python', 'FastAPI', 'PostgreSQL', 'Temporal', 'RabbitMQ'],
  careerops: ['.NET 10', 'PostgreSQL', 'GraphQL', 'MCP', 'React'],
  reonsight: ['Python', 'FastAPI', 'LangGraph', 'Gemini', 'React'],
  expensexpert: ['Kotlin Multiplatform', 'Compose', 'Room', 'SQLite'],
  litmus: ['Python', 'LangGraph', 'Tavily', 'Next.js'],
};

export const site = {
  url: 'https://erfanul.com',
  name: 'Md Erfanul Islam Bhuiyan',
  shortName: 'Erfanul Islam',
  role: 'Software Engineer',
  focus: 'AI Systems & Backend',
  title: 'Md Erfanul Islam Bhuiyan, Software Engineer',
  description:
    'Software engineer in Berlin with around 5 years of experience. Designs and builds AI systems and backends in .NET and Python.',
  email,
  resume,
  profiles: [github.href, linkedin.href, 'https://leetcode.com/u/erfanul007', 'https://x.com/erfanul007'],
};

export const start = {
  lead: "I design systems and build them, from the first vague request to the release. These days there's often an AI model inside, and I make sure people can depend on what it does.",
  rows: [
    ['Based in', 'Berlin, Germany'],
    // The dot screen and the last page on the laptop say so too.
    ['Available', 'Immediately, anywhere in Germany'],
    ['Permit', 'Opportunity Card (Chancenkarte)'],
    ['Experience', 'Around 5 years, mainly .NET and Python'],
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
    title: 'Production systems I helped build',
    lead: 'Oldest first. I did this work from Dhaka, and moved to Berlin in November 2026. All my jobs has the rest.',
    links: [allJobs],
  },
  {
    id: 'dental',
    name: 'Dental platform',
    parent: 'experience',
    label: 'Dental platform / Enosis, Jan 2022 to Mar 2024',
    title: 'One sign-in for 100,000+ users',
    lead: "For one of North America's largest platforms for dental practices.",
    rows: proof(
      'Moving every user to a new sign-in on the same day is risky.',
      'Built the single sign-on (SSO) with Microsoft Entra, behind feature flags.',
      'An incremental rollout, one practice group at a time.',
      tools.dental,
    ),
    windows: [
      detail(
        'Access control',
        'Deciding who sees which patient record',
        'Some users could open patient records they had no right to see.',
        'Built central policy-based access control (PBAC) across the APIs, under HIPAA requirements.',
        'That closed the gap, and access is decided in one place.',
      ),
      detail(
        'Legacy migration',
        'From VB.NET to .NET 6',
        'The platform ran on .NET 3.5, which came out in 2007.',
        'Worked on the move to C# and .NET 6, and split services into layers (onion architecture). Also worked on moving secrets to Azure Key Vault and replacing the old authentication.',
        'The move prepared the platform for Azure.',
      ),
    ],
  },
  {
    id: 'bid',
    name: 'Bid platform',
    parent: 'experience',
    label: 'Bid platform / InfinitiBit, Nov 2024 to Nov 2025',
    title: 'AI reads the bid documents in the background',
    lead: 'For a leading German energy company.',
    rows: proof(
      'Each bid comes with request, technical and pricing documents to analyse.',
      "Integrated the AI service and built the background jobs around it. I was the platform's largest contributor.",
      'Each analysis shows its progress while it runs.',
      tools.bid,
    ),
    more: [
      {
        label: 'Bid platform / the circuit breaker',
        title: 'When the AI service fails',
        lead: 'I added a circuit breaker. When the service keeps failing, it pauses new calls for a while, then tries again.',
      },
    ],
    windows: [
      detail(
        'Approval',
        'Getting a bid signed',
        'A bid has to be approved and signed.',
        'Built an approval workflow with document version locking, and e-signature with Adobe Acrobat Sign.',
        'Bids are approved and signed through the platform, with approval reports.',
      ),
    ],
  },
  {
    id: 'assistant',
    name: 'AI assistant',
    parent: 'experience',
    label: 'AI assistant / InfinitiBit, Nov 2025 to Mar 2026',
    title: 'Faster answers from a private AI assistant',
    lead: "Self-hosted on the client's own GPU cluster.",
    rows: proof(
      'Answers were slow, mainly because the model kept rereading the same text.',
      'Led a team of six across the assistant and a tax platform. Added sticky-session routing, so each task stays on one model instance and reuses its cache.',
      'Response time went from 10 minutes to under 2.',
      tools.assistant,
    ),
    more: [
      {
        label: 'AI assistant / GraphRAG',
        title: 'How the assistant finds its facts',
        lead: 'Documents become a knowledge graph. The assistant follows the links that fit the question (GraphRAG).',
        link: {
          text: 'Read my article on local AI models',
          href: 'https://www.linkedin.com/pulse/local-llms-hard-part-starts-after-deployment-md-erfanul-islam-bhuiyan-s4wvc',
        },
      },
    ],
    windows: [
      detail(
        'Answer quality',
        'Evaluating the answers',
        "Conversations outgrew the model's context window, and its answers needed checking.",
        'Summarised the history as it grew, and had an AI model score the answers (LLM-as-a-judge).',
        'Long conversations stay within the limit, and answers get a quality score.',
      ),
      detail(
        'Data pipeline',
        'Filling the knowledge graph',
        'The source material was 3 TB of PDFs, Office files and images.',
        'Built a pipeline around Docling that turns them into text with metadata. It records every finished file, so after a restart it continues with the rest.',
        'The text feeds the knowledge graph and model training.',
      ),
      {
        name: 'Tax platform',
        title: 'The other product I worked on then',
        rows: [
          ['What it is', 'A platform for transfer-pricing tax.'],
          ['What I did', 'Designed the backend, and built single sign-on, role-based access, document storage and working-paper ingestion.'],
        ],
      },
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
      'People need to see which law a verdict is based on.',
      'Designed the Python backend, and took the proof of concept to a multi-tenant SaaS MVP with single sign-on, role-based access and billing.',
      'Every verdict cites the exact law behind it.',
      tools.invoices,
    ),
    more: [
      {
        label: 'Invoice checks / privacy',
        title: 'Tenant isolation in the database itself',
        lead: "Each customer gets its own PostgreSQL schema and role, so the database itself blocks access to another customer's data.",
        link: systemDesign(designPaths.invoices),
      },
    ],
    windows: [
      detail(
        'Law changes',
        'Keeping up with tax law',
        'Tax law changes, and a wrong rule would affect every check after it.',
        "Built tools to update each customer's rules, with versioning and rollback.",
        'Every change needs human approval before it goes live.',
      ),
      detail(
        'Fault tolerance',
        'Workflows that survive a restart',
        'One click may start thousands of checks, and a server can restart in the middle.',
        'Led the adoption of Temporal for fault-tolerant workflows, with a transactional outbox so no message is lost.',
        'Checks carry on after a restart. The design target is 10,000 checks from one click.',
      ),
      detail(
        'Tracing and cost',
        'Observability and AI cost control',
        'A check runs through several parts, and every AI call costs money.',
        'Added tracing with OpenTelemetry and Grafana. Set up an AI gateway (Bifrost) with the DevOps team.',
        'Failures can be traced in one place, and AI costs controlled for each app.',
      ),
    ],
  },
  {
    id: 'skills',
    name: 'Skills',
    label: 'Skills',
    title: 'What I use, and where I used it',
    rows: [
      ['C#, .NET', 'Dental and bid platforms, CareerOps'],
      ['Python, FastAPI', 'AI assistant, invoice checks, ReonSight AI'],
      ['React, TypeScript', 'AI assistant, invoice checks, CareerOps'],
      ['RabbitMQ, Temporal', 'Invoice checks. RabbitMQ also in the bid platform'],
      ['LLMs, GraphRAG', 'AI assistant, with Neo4j. LLMs also in invoice checks'],
      ['PostgreSQL, SQL Server', 'PostgreSQL in the AI assistant, invoice checks and CareerOps. SQL Server in the dental and bid platforms'],
      ['Azure, AWS', 'Azure in the dental platform, AWS in the bid platform'],
    ],
    links: [allSkills],
  },
  {
    id: 'projects',
    name: 'Projects',
    label: 'Projects',
    title: 'My own projects',
    lead: 'Here I also decide what to build. Some of these I made with a team. All projects has the rest.',
    links: [allProjects],
  },
  {
    id: 'careerops',
    name: 'CareerOps',
    parent: 'projects',
    label: 'Project, live',
    title: 'CareerOps',
    lead: 'A job tracker where AI agents do the searching.',
    rows: proof(
      'Finding, judging and applying to jobs is slow, repetitive work.',
      'Designed and built the whole product. AI agents connect through its MCP server, find jobs, score them against my criteria and draft the resume.',
      'Live, and I run my own job search on it. The agents prepare, and I decide where to apply.',
      tools.careerops,
    ),
    links: [{ text: 'Open CareerOps', href: careerops }, systemDesign(designPaths.careerops)],
    windows: [
      detail(
        'AI agents',
        'What they can do in the app',
        'Agents need access to my data, within limits.',
        "The system limits each agent to its user's data, and records which agent added or moved a job.",
        'Works with ChatGPT, Claude, Gemini, Claude Code, Codex and OpenCode.',
      ),
      detail(
        'How it is built',
        'Designed by me, built with AI agents',
        'AI agents write code fast, and mistakes come with it.',
        'I make the design decisions. The agents work test-first, and I review their code.',
        '1,100+ automated tests run before every commit.',
      ),
    ],
  },
  {
    id: 'reonsight',
    name: 'ReonSight AI',
    parent: 'projects',
    label: 'Project, Big Berlin Hack, Nov 2026',
    title: 'ReonSight AI',
    lead: "Fills an energy installer's checklist from a home visit.",
    rows: proof(
      'A home visit leaves photos, video and a long conversation to sort out.',
      'In a team of three, I built the backend for questions by text and voice, and wrote the agent prompts.',
      'Each answer points to the photo, the second of video or the sentence it came from.',
      tools.reonsight,
    ),
    links: [{ text: 'See the code', href: reonsight }, allProjects],
    windows: [
      detail(
        'Open risks',
        'What stops a handover',
        'Some risks in a house, such as an asbestos roof, are expensive to find late.',
        'The app flags risks, and marks missing and conflicting answers.',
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
      'Rebuilt my university app for Android and iOS with Kotlin Multiplatform.',
      'Shipped on both. Works offline, and load-tested on Android with groups of 50,000 transactions.',
      tools.expensexpert,
    ),
    links: [{ text: 'Open ExpenseXpert', href: expensexpert }, allProjects],
    windows: [
      detail(
        'How it is built',
        'Designed by me, built with AI agents',
        'The app handles money, so every total has to be right to the cent.',
        'I make the design decisions. Claude Code agents work spec-driven and test-first, and I approve every merge.',
        '650+ automated tests run on every commit.',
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
      [builtWith, { tools: tools.litmus }],
      [
        '2025',
        [
          { text: 'Employee of the Month', href: 'https://lnkd.in/p/dkmVfPed' },
          ' at InfinitiBit in July, for the bid platform.',
        ],
      ],
      ['2021', [{ text: "Won my university's programming contest", href: 'https://toph.co/c/diu-intra-university-2021/standings' }, '.']],
    ],
    links: [{ text: 'Watch the LitmusAI demo', href: litmusDemo }],
    windows: [
      detail(
        'Verdict rules',
        'How a vendor gets its verdict',
        'A green, yellow or red verdict is only useful if someone can check it.',
        'I wrote the rules for what counts as evidence and what blocks a product.',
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
          'Competed in the ICPC Dhaka Regional in 2019 and 2020. Peak rank Expert on ',
          { text: 'Codeforces', href: 'https://codeforces.com/profile/erfanul007' },
          ' (1623), with 2,500+ problems solved across all sites.',
        ],
      ],
      ['Teaching', 'Taught algorithms at DIU ACM from 2019 to 2021, and set problems for university and regional contests.'],
      ['Community', "Led the programming club's ACM wing in 2020, with contests, classes and camps."],
    ],
  },
  {
    id: 'contact',
    name: 'Contact',
    label: 'Contact',
    title: 'Get in touch',
    lead: "If you're hiring, or want to ask about something you read here, send me an email.",
    rows: [
      ['Email', [{ text: email, href: emailMe.href }]],
      ['Speaks', 'English C1 (IELTS 7), German A1 to A2, still learning'],
    ],
    links: [emailMe, resume, github, linkedin],
  },
];

/** The words of a system drawing: its parts, each with a name and notes, and the numbered steps through it. */
export type SystemWords = {
  alt: string;
  nodes: Record<string, string[]>;
  groups: Record<string, string>;
  steps: string[];
};
export const diagramButton = { pause: 'Pause', play: 'Play' };

type Decision = { title: string; rows: Row[] };
const decision = (title: string, problem: string, solution: string, value: string): Decision => ({
  title,
  rows: [['Problem', problem], ['Solution', solution], ['Value', value]],
});
type Section = {
  title: string;
  text?: string[];
  system?: SystemWords;
  rows?: Row[];
  decisions?: Decision[];
  /** Boxes from left to right. Boxes in one step stand together. */
  flow?: [name: string, note: string][][];
};

type SystemDesign = {
  id: 'careerops' | 'invoices';
  path: string;
  label: string;
  title: string;
  description: string;
  lead: string;
  sections: Section[];
  links: Link[];
};

const careeropsDesign: SystemDesign = {
  id: 'careerops',
  path: designPaths.careerops,
  label: 'CareerOps, system design',
  title: 'A job tracker for people and their AI agents',
  description: 'System design of CareerOps, a job tracker in .NET, PostgreSQL and React that people share with their AI agents: architecture, user profile, key decisions and trade-offs.',
  lead: "The app provides the workflow. Each user's profile tells the agents how to search, score and write for that person.",
  sections: [
    {
      title: 'Why I built it',
      text: [
        "A job search soon means dozens of openings, each with its own status, deadlines and documents. A spreadsheet holds them, but it doesn't say what to do next.",
        'I wanted an app that shows what needs attention today and works with the AI agent a person already uses. The agent does the searching and drafting, and the user decides.',
      ],
    },
    {
      title: 'High-level design',
      text: ['This is one job search, from the first sign-in to a profile that knows a bit more than before.'],
      system: {
        alt: 'Diagram of the system. The web app and the AI agent reach the .NET backend through an nginx reverse proxy, and the backend stores its data in PostgreSQL. The numbered steps are listed below.',
        nodes: {
          web: ['Web app', 'React'],
          agent: ['AI agent', 'Chosen by the user'],
          boards: ['Job boards', 'Outside the app'],
          proxy: ['nginx', 'Reverse proxy', 'Rate limits'],
          rest: ['REST API', 'Browser'],
          oauth: ['OAuth 2.1', 'Sign-in'],
          mcp: ['MCP server', 'Guides, data'],
          services: ['Shared services', 'Validation', 'Scoring', 'Approvals', 'User filter'],
          jobs: ['Jobs', 'Status, score'],
          resumes: ['Resumes', 'PDF'],
          profile: ['Profile', 'Facts, rules'],
        },
        groups: { backend: '.NET backend', database: 'PostgreSQL' },
        steps: [
          'The user signs in and approves an agent.',
          "The agent reads the guides and the user's profile.",
          'It searches job boards and rates what it finds.',
          'The backend calculates each score and saves the jobs.',
          'The user keeps or drops each job.',
          'The agent drafts a resume for a job the user wants.',
          'The user approves what the agent learned, and the next search uses it.',
        ],
      },
    },
    {
      title: 'How it adapts to each user',
      text: [
        "I think of the app as an interface and the user's profile as its implementation. The guides that tell an agent how to search, score and write are the same for everyone. The profile holds one user's facts, preferences, writing rules and scoring criteria. Every agent reads the same one, so a user can switch agents without starting over.",
      ],
      decisions: [
        decision(
          'Update approval',
          "Facts change often, but a preference is the user's call.",
          "An agent's fact is saved at once and marked for review. A preference waits for the user's yes. Both are shown as a diff, and the last change can be undone.",
          'The profile stays up to date, and the user only reads what changed.',
        ),
      ],
      flow: [
        [['Agent', 'Learns something new']],
        [['Fact', 'Saved, marked for review'], ['Preference', "Waits for the user's yes"]],
        [['User', 'Accepts or rejects']],
        [['Profile', 'Used in the next search']],
      ],
    },
    {
      title: 'Key decisions',
      decisions: [
        decision(
          'One backend for people and agents',
          'Rules written twice, once for the web app and once for agents, would soon differ.',
          'One ASP.NET Core service in Clean Architecture layers. Changes from both sides go through the same application services and validation.',
          'Each rule is written once.',
        ),
        decision(
          'No AI inside the app',
          "Calling a model from the app would mean AI keys to protect and a bill for each user's searches.",
          'The app is the system of record. The user brings an agent and its model.',
          'No model costs, and people keep the agent they know.',
        ),
        decision(
          'Three MCP tools instead of 51',
          'One tool per task came to 51 tools. An agent needed 17 to 19 calls for three test tasks.',
          'Three tools over one GraphQL schema. One explains, one reads and one makes changes.',
          'The same tasks took 13 calls.',
        ),
        decision(
          'Scoring in the backend',
          'Saving 12 scored jobs took about 60 calls, and an agent once added up a score wrong.',
          "The agent rates each job, and the backend calculates the score from the user's criteria. A whole batch is saved in one call.",
          'Every job is scored by the same rules, whichever agent found it.',
        ),
        decision(
          'OAuth sign-in for agents',
          "People had to copy a token into their agent, and ChatGPT and the Gemini app can't use one.",
          "The user approves an agent in the browser, and every request runs as that user. Integration tests act as a second user and try to reach the first user's data.",
          'Nothing to copy, and an agent can be disconnected at any time.',
        ),
        decision(
          'One entry point',
          'The web app, the API and the MCP server would each need their own protection.',
          "An nginx reverse proxy stands in front of all three. The API and the database can't be reached directly.",
          'Floods are refused in one place, before they reach the app.',
        ),
        decision(
          'A separate limit for each agent',
          'Keeping or dropping one job makes six API requests, so a strict limit would stop a person who works fast. An agent stuck in a loop has to be stopped.',
          'The browser and each agent have their own request limit.',
          'A stuck agent only pauses itself, and the user keeps working.',
        ),
        decision(
          'Repeated changes are saved once',
          'In live tests, one agent sent some changes twice within seconds.',
          'An exact copy from that agent gets the first result back and is not saved again.',
          'No duplicate jobs, notes or follow-ups to clean up.',
        ),
      ],
    },
    {
      title: 'Trade-offs',
      rows: [
        ['Own OAuth server', 'A hosted one would have given people a second login. Mine means more security code to maintain, so I kept it to a single sign-in flow.'],
        ['Open queries', 'Agents write their own read queries. That saves calls but lets them ask for too much, so queries have cost and size limits.'],
        ['Left out on purpose', "The app is invite-only. Email integration, a message broker and Kubernetes would add work without helping anyone's job search."],
      ],
    },
    {
      title: 'Result',
      text: ["I use CareerOps every day for my own job search, and some of my friends use it too. I've tested it with ChatGPT, Claude, Gemini, Claude Code, Codex and OpenCode."],
    },
  ],
  links: [{ text: 'Open CareerOps', href: careerops }, { text: 'Back to the portfolio', href: '/#careerops' }],
};

const invoicesDesign: SystemDesign = {
  id: 'invoices',
  path: designPaths.invoices,
  label: 'Invoice checks, system design',
  title: 'From proof of concept to multi-tenant MVP',
  description: 'System design of an AI product for invoice checks, from proof of concept to multi-tenant MVP: tenant isolation in PostgreSQL, durable workflows on Temporal, a transactional outbox and admission control by memory.',
  lead: 'The proof of concept could check an invoice. The MVP had to do it for several customers at once, keep their data apart and survive a restart.',
  sections: [
    {
      title: 'Where it started',
      text: [
        'The proof of concept had one database and no sign-in, and every run lived inside the API process. A check makes many AI calls and takes several minutes, so a restart lost the run.',
        'From August to October 2026 I designed the backend of the MVP at InfinitiBit and built it with the team. We worked on customer data first, then recovery, then load. How the checks reach a verdict stays with the company, so this page is about the engineering around them.',
      ],
    },
    {
      title: 'High-level design',
      text: ['This is one run of twelve invoices. One worker crashes on the way.'],
      system: {
        alt: "Diagram of the system. The API opens one customer's schema in PostgreSQL. Temporal holds a queue of invoices. Two workers with memory bars take invoices from it, call the AI models through a gateway and save the results. A relay sends events from the outbox to RabbitMQ. The numbered steps are listed below.",
        nodes: {
          web: ['Web app', 'React'],
          api: ['API', 'Sign-in', 'Permissions', 'Schema'],
          temporal: ['Temporal', 'Invoice queue'],
          workerA: ['Worker A', 'Memory'],
          workerB: ['Worker B', 'Memory'],
          gateway: ['AI gateway', 'Endpoint 1', 'Endpoint 2', 'Endpoint 3'],
          customerA: ['Customer A', 'Outbox', 'Run', 'Results'],
          customerB: ['Customer B', 'Outbox', 'Run', 'Results'],
          relay: ['Relay', 'Sends events'],
          broker: ['RabbitMQ', 'Confirms'],
        },
        groups: { workers: 'Workers', database: 'PostgreSQL' },
        steps: [
          "The API checks the sign-in and opens only this customer's schema.",
          'Temporal queues one task for each invoice.',
          'A worker takes an invoice only when it has the memory for it.',
          'If an AI endpoint is busy or down, the gateway uses another.',
          "Each result is saved as soon as it's ready.",
          'If a worker crashes, its invoice goes back to the queue.',
          'The run and its event are saved in one transaction, then the event is sent.',
        ],
      },
    },
    {
      title: 'Tenant isolation',
      decisions: [
        decision(
          'Schema per customer',
          "With shared tables, one forgotten filter shows a customer someone else's invoices.",
          "Each customer has a PostgreSQL schema and a database role that can't read the others. Every request and background job has to name its customer first, or it's refused.",
          "The database enforces the separation, so it doesn't depend on every query being right.",
        ),
      ],
    },
    {
      title: 'Reliability',
      decisions: [
        decision(
          'A job table first, Temporal later',
          'A restart stopped the run, and nothing picked it up again.',
          'I first moved the runs onto a job table we already had in PostgreSQL. When the target grew to thousands of invoices from one click, I moved them to Temporal, with one activity for each invoice.',
          'The first version needed no new system to operate. With Temporal, a crash only repeats the invoices that were in progress.',
        ),
        decision(
          'Idempotent activities',
          'Temporal can run an activity more than once, and every AI call costs money.',
          'The workflow carries only IDs. Each activity checks the database first and skips an invoice that already has a result.',
          "A customer isn't charged twice for the same invoice.",
        ),
        decision(
          'Transactional outbox',
          'A run could finish, and the event that tells other services could get lost.',
          'The event is written in the same transaction that finishes the run. A relay publishes it to RabbitMQ and retries until the broker confirms it.',
          'A finished run is always announced, even if the relay crashes.',
        ),
      ],
    },
    {
      title: 'Under load',
      decisions: [
        decision(
          'Admission control by memory',
          "Workers took a fixed number of invoices and ran out of memory. An invoice grows to about three times its starting size, and no fixed number suits both a developer's laptop and a server.",
          "Temporal's own tuner looks at the memory in use now. I kept it for all other work and wrote one custom rule for invoices, which reserves what each one will still need.",
          'Extra invoices wait in the queue, and the worker stays up.',
        ),
        decision(
          'A memory leak',
          "Finished invoices weren't released from memory. In a load test, the third one in a row crashed the worker.",
          'I traced it to pooled database connections that still referenced the finished run, and changed how they are opened.',
          'In the next test, 30 invoices in a row ran with steady memory.',
        ),
        decision(
          'AI gateway',
          'Every AI call went to one model deployment. When it was throttled or down, all checks stopped.',
          "A gateway balances the calls over several deployments and skips one that fails. The application only knows the model's name.",
          'We could add capacity in the configuration, without a code change.',
        ),
      ],
    },
    {
      title: 'Trade-offs',
      rows: [
        ['Schema per customer', 'Every migration runs once for each customer. One command runs them all, carries on past a failure and can be run again for the rest.'],
        ['Temporal', "It's one more system to operate. We accepted that because the company's other products need durable workflows too."],
        ['Memory reserve', 'A worker sometimes takes fewer invoices than would fit. I prefer a slower run to a crash.'],
      ],
    },
    {
      title: 'Working with the team',
      rows: [
        ['Design first', 'I wrote a design document before each larger change, with the options I rejected and why.'],
        ['Event contract', 'The events cross two teams. I wrote the contract for both as a document, instead of a shared library.'],
        ['Reviews', 'I reviewed 35+ pull requests and mentored two junior developers.'],
      ],
    },
    {
      title: 'Result',
      text: ['The MVP had single sign-on, separate customer data and credit billing, and real users worked with it. In a load test, 1,000 simulated invoices went through the queue without a failure. The design target is 10,000 from one click.'],
    },
  ],
  links: [{ text: 'Back to the portfolio', href: '/#invoices' }],
};

/** The pages behind the "System design" buttons. */
export const systemDesigns = [careeropsDesign, invoicesDesign];

/** The words around the story itself. */
export const story = {
  /** Names of the two ways to read the site, on the button in the header. */
  name: 'Story',
  plain: 'Plain page',
  command: 'start erfanul.com',
  skip: 'Tap or press any key to skip',
  invitation: 'Scroll to open',
  close: 'Close',
  slow: 'This device draws the story slowly.',
  slowLink: 'Read the plain page',
  rackPicture: 'Drawing of a server rack with a dot screen, a patch panel and servers',
  deskPicture: 'Drawing of a desk with a trophy, a badge, a notebook and a laptop',
};
export const mapName = 'Map';

export type Job = { dates: string; title: string; company: string; about: string; tools?: string[]; place?: string; bullets?: string[] };

// Bullets start with the ones of the published resume. The work that found no room there follows them.
export const jobs = {
  id: 'all-jobs',
  name: allJobs.text,
  details: 'Details',
  items: [
    {
      dates: 'Since Nov 2026',
      title: 'Open to work',
      company: 'Berlin',
      about: 'Looking for a full-time role and building my own apps',
    },
    {
      dates: 'Aug to Oct 2026',
      title: 'Senior Backend Developer',
      company: 'InfinitiBit',
      about: 'Invoice checks, an AI product of a German startup',
      tools: tools.invoices,
      place: 'Dhaka, Bangladesh',
      bullets: [
        'Designed the Python/FastAPI and PostgreSQL backend of an AI VAT-validation product that checks invoices against German and EU tax law and cites the legal provision behind every verdict.',
        'Took the proof of concept to a multi-tenant SaaS MVP used by pilot customers, with SSO, role-based access, credit billing and audit logs. Each customer has its own PostgreSQL schema and database role.',
        'Moved validation runs to durable Temporal workflows that resume after a restart. In a load test, 1,000 simulated invoices went through the queue without a failure.',
        'Stopped worker crashes under load by fixing a memory leak, cutting what a worker held after a finished invoice from about 1.3 GB to about 200 MB, and by admitting invoices only when memory is free.',
        'Set up an AI gateway (Bifrost) with the DevOps team, giving every developer and app its own key to track and control token costs. Traced the API, workers and LLM calls with OpenTelemetry and Grafana.',
        'Versioned each customer’s tax-law knowledge graph so a law change goes live only after human approval and can be rolled back.',
        'Introduced an AI-assisted delivery workflow with Claude Code and reusable agent skills. Reviewed 35+ pull requests and mentored two junior developers.',
        'Worked on the product’s React frontend.',
      ],
    },
    {
      dates: 'Apr to Jul 2026',
      title: 'Senior Software Engineer (Backend)',
      company: 'SDS Manager (Netpower)',
      about: 'Safety software for a Norwegian company',
      tools: ['.NET 10', 'RabbitMQ', 'Quartz.NET', 'OpenTelemetry'],
      place: 'Dhaka, Bangladesh',
      bullets: [
        'Created a .NET document-intelligence service that chunks documents and indexes them in pgvector for hybrid search with BM25 sparse vectors and dense embeddings.',
        'Led development of the background-job system shared by the quality-management microservices. It runs custom recurrence schedules and is traced with OpenTelemetry.',
        'Turned RabbitMQ messaging into a shared library for the microservices, and set up CI/CD for several of them.',
        'Developed an email template manager with branding, multi-language support and placeholders, so admins edit notification emails themselves.',
      ],
    },
    {
      dates: 'Nov 2025 to Mar 2026',
      title: 'Senior Backend Developer',
      company: 'InfinitiBit',
      about: 'AI assistant and a transfer-pricing tax platform',
      tools: tools.assistant,
      place: 'Dhaka, Bangladesh',
      bullets: [
        'Led a team of six on a transfer-pricing tax platform and a multi-agent GraphRAG assistant (Python, CrewAI), a private chat over the client’s documents. Set technical direction and mentored two engineers.',
        'Cut the assistant’s response time from 10 minutes to under 2 minutes on the client’s own GPU cluster by keeping each agent conversation on the model instance that already has its context cached.',
        'Scored answer quality with LLM-as-a-judge evaluation, and kept long conversations within the context window by summarising earlier turns.',
        'Converted 3 TB of PDFs, Office files and images into text with Docling (Python) for the knowledge graph.',
        'Handled technical communication with the client for both products, and contributed to both React frontends.',
        'Reviewed 45+ pull requests across both products.',
      ],
    },
    {
      dates: 'Nov 2024 to Nov 2025',
      title: 'Backend Developer (.NET)',
      company: 'InfinitiBit',
      about: 'Bid platform for a German energy company',
      tools: tools.bid,
      place: 'Dhaka, Bangladesh',
      bullets: [
        'Built core modules of a .NET bid-management platform for a large German energy company, and was the platform’s largest contributor with 150+ merged pull requests.',
        'Orchestrated AI analysis of bid documents (RFQ, technical, pricing) in background jobs, with progress tracking and a circuit breaker that pauses calls when the AI service keeps failing.',
        'Connected the modules through MassTransit and RabbitMQ events, opened bids automatically from CRM opportunities in Snowflake, and integrated SharePoint and AWS (S3, SES, CloudWatch).',
        'Automated bid approval and e-signature with workflow rules, document version locking and approval reports.',
        'Designed the architecture and AWS cost model of a power-utility platform sized for 7,500 sensor messages/sec.',
      ],
    },
    {
      dates: 'Apr to Jul 2024',
      title: 'Senior Software Engineer',
      company: 'Enosis Solutions',
      about: 'Hiring platform, from Node.js to .NET 8',
      tools: ['.NET 8', 'Node.js', 'Angular'],
      place: 'Dhaka, Bangladesh',
      bullets: [
        'Migrated a hiring platform from Node.js to .NET 8, restructuring it as a modular monolith.',
        'Delivered task management and other major UI features for a leading Angular-based project management product.',
        'Reviewed pull requests and mentored teammates.',
      ],
    },
    {
      dates: 'Jan 2022 to Mar 2024',
      title: 'Software Engineer',
      company: 'Enosis Solutions',
      about: 'Dental platform for a US client',
      tools: tools.dental,
      place: 'Dhaka, Bangladesh',
      bullets: [
        'Worked in a team of about 40 engineers migrating one of North America’s largest dental practice management platforms from VB.NET (.NET Framework 3.5) to C# (.NET 6), preparing it for Azure.',
        'Owned the Microsoft Entra SSO (OAuth2/OIDC) rollout for 100,000+ users, one practice group at a time.',
        'Tightened patient-data access under HIPAA by leading the central policy-based access control (PBAC) work.',
        'Built a serverless email service on Azure Functions that sends mail from each practice’s own account.',
      ],
    },
  ] as Job[],
};

export const skills = {
  id: 'all-skills',
  name: allSkills.text,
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
      'Azure (Functions, Service Bus), AWS (EC2, S3, SES, CloudWatch), Microsoft Foundry, Microsoft Graph, SharePoint, Adobe Acrobat Sign',
    ],
    [
      'Running it',
      'Temporal, OpenTelemetry, Grafana, Prometheus, Loki, Tempo, Docker, Linux, GitHub Actions, GitLab CI/CD, Git',
    ],
    ['Frontend', 'React, Angular, TailwindCSS'],
  ] as Row[],
};

export type Project = { name: string; href?: string; state: string; about: string; tools: string[] };

export const projects = {
  id: 'all-projects',
  name: allProjects.text,
  items: [
    {
      name: 'CareerOps',
      href: careerops,
      state: 'Live',
      about: 'A job tracker where AI agents do the searching',
      tools: tools.careerops,
    },
    {
      name: 'ReonSight AI',
      href: reonsight,
      state: 'Hackathon, team of three',
      about: "Fills an energy installer's checklist from a home visit",
      tools: tools.reonsight,
    },
    {
      name: 'ExpenseXpert',
      href: expensexpert,
      state: 'Shipped, Android and iOS',
      about: 'Splits trip costs',
      tools: tools.expensexpert,
    },
    {
      name: 'LitmusAI',
      href: litmusDemo,
      state: 'Hackathon, won its challenge, team of three',
      about: 'Checks what software vendors claim',
      tools: tools.litmus,
    },
    {
      name: 'Paceframe',
      href: 'https://paceframe.erfanul.com',
      state: 'Live',
      about: 'Goals, check-ins and weighted quarterly reviews',
      tools: ['.NET', 'PostgreSQL', 'React'],
    },
    {
      name: 'InferPotato',
      state: 'In progress',
      about: 'Meant to run AI models offline on low-end phones',
      tools: ['Kotlin Multiplatform'],
    },
    {
      name: 'Rust AI Agent Hub',
      href: 'https://github.com/erfanul007/rust-ai-agent-hub',
      state: 'Code',
      about: 'A command-line chat with configurable AI agents',
      tools: ['Rust'],
    },
    {
      name: 'Go Clean Template',
      href: 'https://github.com/erfanul007/go-clean-template',
      state: 'Code',
      about: 'A starting point for Go backends',
      tools: ['Go', 'PostgreSQL', 'Redis'],
    },
    {
      name: 'CPorBit',
      href: 'https://github.com/smhimran/CPorBit',
      state: 'Code, team project',
      about: 'Suggests practice problems to competitive programmers',
      tools: ['Python', 'Django', 'React'],
    },
  ] as Project[],
};
