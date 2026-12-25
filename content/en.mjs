/**
 * English CONTENT SOURCE for all four pages: home, NOVA, ORDO and LUNA.
 *
 * Each page is a list of blocks (`blocks`); `scripts/build.mjs` renders each
 * block by its `type`. Links are written with `to`: a page name (`nova`), a
 * page with a section (`home#status`) or a section on the current page
 * (`#contact`).
 * When you edit this file, edit `vi.mjs` too: the build stops if the two
 * versions differ in structure.
 */
export default {
  locale: { code: 'en', path: 'en/', label: 'English', short: 'EN', og: 'en_US' },

  ui: {
    skip: 'Skip navigation',
    mainNav: 'Main navigation',
    footerNav: 'Footer links',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    theme: 'Switch between light and dark',
    language: 'Choose language',
    homeLink: 'Binean, go to the home page',
    contact: 'Contact',
    preview: 'Design preview',
    planned: 'Coming next',
    scroll: 'Swipe sideways to see the whole screen.',
    people: 'People',
    applications: 'Applications',
  },

  nav: [
    { label: 'NOVA model', to: 'nova' },
    { label: 'ORDO', to: 'ordo' },
    { label: 'LUNA', to: 'luna' },
    { label: 'Status', to: 'home#status' },
  ],

  footer: {
    blurb: 'Binean develops NOVA, an architecture model for business software.',
    columns: [
      {
        title: 'NOVA model',
        links: [
          { label: 'Overview', to: 'nova' },
          { label: 'Nexus', to: 'nova#nexus' },
          { label: 'Orbit', to: 'nova#orbit' },
          { label: 'Vista', to: 'nova#vista' },
          { label: 'AIRA', to: 'nova#aira' },
        ],
      },
      {
        title: 'Projects',
        links: [
          { label: 'ORDO', to: 'ordo' },
          { label: 'LUNA', to: 'luna' },
          { label: 'Status', to: 'home#status' },
        ],
      },
    ],
    contactTitle: 'Contact',
    copyright: '© 2026 Binean.',
    privacy: 'This site uses no advertising cookies. Visits are measured in aggregate by the site’s network provider, without cookies. Your theme choice is saved in your browser.',
  },

  notFound: {
    title: 'Page not found',
    desc: 'The address you opened does not exist or has changed.',
    home: 'Go to the home page',
  },

  pages: {
    /* ------------------------------------------------------------ home -- */
    home: {
      seo: {
        title: 'Binean — NOVA, an architecture for business software',
        description: 'NOVA, Binean’s architecture model, splits business software into four independent families: platform, application backend, interface and AI extensions.',
        social: 'Four independent families: platform, application backend, interface and AI extensions.',
      },
      blocks: [
        {
          type: 'hero',
          eyebrow: 'Binean · The NOVA architecture model',
          title: 'An architecture for business software.',
          accent: 'Clear layers. Controlled steps.',
          lead: 'NOVA splits business software into four independent families: platform, application backend, interface and AI extensions. Each family is designed to change at its own pace, without pulling the whole system along.',
          actions: [
            { label: 'Explore the NOVA model', to: 'nova' },
            { label: 'See the two projects', to: '#projects' },
          ],
          note: 'NOVA is in development. The status of each part is listed near the bottom of this page.',
          figure: {
            kind: 'orbit',
            label: 'NOVA diagram: Binean at the center, with the four families Nexus, Orbit, Vista and AIRA orbiting around it.',
            nodes: [
              { key: 'N', role: 'Platform' },
              { key: 'O', role: 'Application backend' },
              { key: 'V', role: 'Interface' },
              { key: 'A', role: 'AI extensions' },
            ],
          },
        },
        {
          type: 'families',
          id: 'model',
          eyebrow: 'NOVA model',
          title: 'Four letters, four responsibilities.',
          lead: 'N, O, V and A are the four families of the model. Every business application is built from all four, and each family holds one responsibility.',
          items: [
            { key: 'N', role: 'Platform', desc: 'The core shared by every application: data and screen definitions, workflow coordination, sign-in and permissions.' },
            { key: 'O', role: 'Application backend', desc: 'A dedicated backend for each application: it serves business functions to the interface and connects to existing systems.' },
            { key: 'V', role: 'Independent frontend', desc: 'One workspace for every application, with the same way of using menus, tabs, forms and data tables.' },
            { key: 'A', role: 'AI extensions', desc: 'Brings AI agents into the work as members of the team, within their assigned scope.' },
          ],
          more: { label: 'Read about the NOVA model', to: 'nova' },
        },
        {
          type: 'features',
          id: 'principles',
          tone: 'alt',
          eyebrow: 'Design principles',
          title: 'Designed to stay under control.',
          lead: 'Three principles apply to every application built on NOVA.',
          items: [
            { icon: 'layers', title: 'Change one layer at a time', desc: 'The interface, backend and platform are separate, so each part can be changed and tested on its own.' },
            { icon: 'flow', title: 'A clear result at every step', desc: 'A workflow moves step by step, and each state is recorded. When a step cannot continue, the work goes to the right person.' },
            { icon: 'decide', title: 'People decide', desc: 'AI agents work within their assigned scope. People approve plans, answer questions and make the call when work is blocked.' },
          ],
        },
        {
          type: 'showcase',
          id: 'projects',
          eyebrow: 'Projects on NOVA',
          title: 'Two projects, one architecture.',
          lead: 'ORDO and LUNA share the same platform, the same workspace and the same approach to control.',
          product: {
            tag: 'In development',
            name: 'ORDO',
            kicker: 'Work management for teams of people, AI and machines',
            desc: 'ORDO runs your plan one task at a time. Machines take the automated steps, AI agents write and review, and people approve and decide. A task that needs you stops and waits for the right person.',
            link: { label: 'View ORDO', to: 'ordo' },
          },
          shots: [
            {
              shot: 'home',
              title: 'Work waiting for you',
              caption: 'Three kinds of work that need a person: decisions, approvals and answers. On the right are the AI members at work.',
              alt: 'Design preview of the ORDO home screen: a list of items waiting for the user to decide, approve and answer, the running topics and the AI members on duty.',
            },
          ],
          disclaimer: 'This image is a design preview of the interface with sample data, not a released product.',
          second: {
            tag: 'Demonstration available',
            name: 'LUNA',
            kicker: 'Insurance core modernization',
            desc: 'LUNA adds an application backend and a new workspace beside the running core system. The core system keeps the rules, the data and the authority to decide; you improve one service at a time.',
            link: { label: 'View LUNA', to: 'luna' },
          },
        },
        {
          type: 'status',
          id: 'status',
          tone: 'alt',
          eyebrow: 'Status',
          title: 'Where things stand, stated plainly.',
          lead: 'NOVA is in development. The table below shows the status of each part as of the latest update.',
          rows: [
            { name: 'The four NOVA families', desc: 'Platform, application backend, interface and AI extensions. The platform is the current focus.', state: 'In development', tone: 'progress' },
            { name: 'ORDO', desc: 'Work management for teams of people, AI and machines. Being built on NOVA; the images on this site are design previews of the target.', state: 'In development', tone: 'progress' },
            { name: 'LUNA', desc: 'Insurance core modernization. A demonstration runs on sample software; readiness for a specific system is confirmed through an assessment.', state: 'Demonstration available', tone: 'demo' },
          ],
          note: 'No product has been released commercially. Updated December 2026.',
        },
        {
          type: 'cta',
          id: 'contact',
          title: 'Talk to Binean.',
          lead: 'Would you like to learn more about the NOVA model, see the demonstration or discuss a specific problem? Send us an email.',
          action: { label: 'Email Binean', subject: 'Binean - A conversation about NOVA', body: 'I am interested in:\nMy organization and role:\nProblem or question:\n' },
          note: 'First conversations take place by email.',
        },
      ],
    },

    /* ------------------------------------------------------------ nova -- */
    nova: {
      seo: {
        title: 'NOVA — Binean’s architecture model',
        description: 'NOVA has four families: Nexus is the platform, Orbit the application backend, Vista the independent frontend, and AIRA brings AI agents into work.',
        social: 'Nexus, Orbit, Vista and AIRA: four families in one model.',
      },
      blocks: [
        {
          type: 'hero',
          eyebrow: 'NOVA model',
          title: 'Four families, one model.',
          accent: 'One responsibility each.',
          lead: 'NOVA is Binean’s architecture model. It defines what belongs to the platform, what belongs to the application, what belongs to the interface and where AI agents take part.',
          actions: [
            { label: 'See the four families', to: '#nexus' },
            { label: 'Frequently asked questions', to: '#faq' },
          ],
          figure: {
            kind: 'layers',
            label: 'Diagram of the NOVA layers: people work in Vista, with the Orbit application backend and the Nexus platform below; AIRA brings AI agents into the same workflow.',
            people: 'People',
            agents: 'AI agents',
            rows: [
              { key: 'V', role: 'Independent frontend', chips: ['One workspace'] },
              { key: 'O', role: 'Application backend', chips: ['ORDO', 'LUNA'] },
              { key: 'N', role: 'Platform', chips: ['Data and screens', 'Workflows', 'Sign-in'] },
            ],
            side: { key: 'A', role: 'AI extensions', chips: ['Agents'] },
          },
        },
        {
          type: 'family',
          id: 'nexus',
          key: 'N',
          role: 'Platform',
          title: 'The core that every application shares.',
          lead: 'Nexus holds what every application needs, so that no application has to build it again.',
          points: [
            { title: 'One way to define data and screens', desc: 'Data types, forms and tables are defined once and read the same way by the backend and the interface.' },
            { title: 'Multi-step workflows', desc: 'Work moves through each step with a clear state. A step that needs a person waits for the right one.' },
            { title: 'One sign-in', desc: 'Binean ID grants access to every application. Passwords go only to Binean ID, never to an application.' },
          ],
          state: 'In development · current focus',
          shot: {
            shot: 'signin',
            caption: 'Design preview of the Binean ID sign-in page.',
            alt: 'Design preview of the Binean ID sign-in page with username and password fields.',
          },
        },
        {
          type: 'family',
          id: 'orbit',
          key: 'O',
          tone: 'alt',
          role: 'Application backend',
          title: 'One backend per application, on a shared platform.',
          lead: 'Orbit is the position of the application backend: it serves business functions to the interface and works with the organization’s existing systems. Every project has its own backend in this position: ORDO and LUNA.',
          points: [
            { title: 'Connects to existing systems', desc: 'A new application can use the programs and data already in service. Compatibility is assessed for each system.' },
            { title: 'Returns data, results and screen definitions', desc: 'The backend states what needs to be shown. The interface renders it the same way every time.' },
            { title: 'A clear boundary with the source business logic', desc: 'Permissions and business rules stay with the system responsible for them.' },
          ],
          state: 'In development · already serves the LUNA demonstration',
        },
        {
          type: 'family',
          id: 'vista',
          key: 'V',
          role: 'Independent frontend',
          title: 'One workspace for every application.',
          lead: 'Vista is not tied to any one application. Users learn it once and find it again in every business function.',
          points: [
            { title: 'The same working frame', desc: 'The navigation bar, panes and tabs are the same in every application.' },
            { title: 'Screens built from definitions', desc: 'Forms and data tables are built from definitions sent by the backend, using one set of components.' },
            { title: 'Consistent formats', desc: 'Numbers, money and dates follow the same conventions on every screen.' },
          ],
          state: 'In development · shared by both projects',
          shot: {
            shot: 'thread',
            caption: 'Design preview of the Vista working frame in ORDO: navigation on the left, content in the middle, details on the right.',
            alt: 'Design preview of the three-pane Vista working frame with a topic list, a conversation thread and a detail panel.',
          },
        },
        {
          type: 'family',
          id: 'aira',
          key: 'A',
          tone: 'alt',
          role: 'AI extensions',
          title: 'AI agents are members of the team.',
          lead: 'AIRA brings AI agents into the same workflow as people, with clearly assigned positions and scope.',
          points: [
            { title: 'Work within an assigned scope', desc: 'Each AI member takes on work according to its position in the organization.' },
            { title: 'Runs on the organization’s infrastructure', desc: 'AIRA is designed to run close to the organization’s source code and data.' },
            { title: 'People keep the decisions', desc: 'People approve plans, answer questions and make the call when work is blocked.' },
          ],
          state: 'In development',
        },
        {
          type: 'steps',
          id: 'together',
          eyebrow: 'Working together',
          title: 'How a piece of work moves through NOVA.',
          lead: 'The four families are separate but serve one flow.',
          items: [
            { title: 'The user works in Vista', desc: 'Every business function opens in the same workspace.' },
            { title: 'The application backend processes it', desc: 'Orbit carries out the business function and calls existing systems when needed.' },
            { title: 'The platform coordinates', desc: 'Nexus moves the work through each step and records the result.' },
            { title: 'Work returns to the right person', desc: 'A step that needs a decision is assigned to a person or an AI agent within their scope.' },
          ],
        },
        {
          type: 'apps',
          id: 'apps',
          tone: 'alt',
          eyebrow: 'Projects on NOVA',
          title: 'The model is proven through two projects.',
          items: [
            { tag: 'In development', name: 'ORDO', kicker: 'Work management for teams of people, AI and machines', desc: 'Machines, AI agents and people work to one approved plan; people step in only when a decision is needed.', link: { label: 'View ORDO', to: 'ordo' } },
            { tag: 'Demonstration available', name: 'LUNA', kicker: 'Insurance core modernization', desc: 'A backend and a new workspace beside the running core system; improve one service at a time.', link: { label: 'View LUNA', to: 'luna' } },
          ],
        },
        {
          type: 'faq',
          id: 'faq',
          eyebrow: 'Questions and answers',
          title: 'Frequently asked questions.',
          items: [
            { q: 'Is NOVA a product or an architecture?', a: 'NOVA is an architecture model. The products are the projects built on it; the first two are ORDO and LUNA.' },
            { q: 'Is NOVA only for insurance?', a: 'No. LUNA, the insurance project, came first. The model is not tied to any industry; ORDO is a work-management project on the same model.' },
            { q: 'Do all four families have to be used together?', a: 'The four families are designed to be separate. The scope of adoption is set for each specific problem.' },
            { q: 'What can AI agents decide on their own?', a: 'AI agents work within their assigned scope. People approve plans, answer questions and make the call when work is blocked.' },
            { q: 'Can it be used today?', a: 'NOVA is in development and no product has been released commercially. The status of each part is listed on the home page.' },
          ],
        },
        {
          type: 'cta',
          id: 'contact',
          title: 'Talk about the NOVA model.',
          lead: 'Share your problem. Together we will look at where the model fits and where it does not yet.',
          action: { label: 'Email Binean', subject: 'Binean - A conversation about the NOVA model', body: 'I am interested in:\nMy organization and role:\nProblem or question:\n' },
          note: 'First conversations take place by email.',
        },
      ],
    },

    /* ------------------------------------------------------------ ordo -- */
    ordo: {
      seo: {
        title: 'ORDO — People, AI and machines work to one plan',
        description: 'ORDO runs your plan task by task: machines take the automated steps, AI agents write and review, people approve and decide. Work that needs you waits.',
        social: 'People, AI and machines work to one plan. You step in only to decide.',
      },
      blocks: [
        {
          type: 'hero',
          eyebrow: 'ORDO · Work management for teams of people, AI and machines',
          status: { label: 'In development', tone: 'progress' },
          title: 'People, AI and machines work to one plan.',
          accent: 'You step in only to decide.',
          lead: 'ORDO runs your plan one task at a time. Machines take the automated steps, AI agents write and review, and people approve and decide. A task that needs you stops and waits for the right person.',
          actions: [
            { label: 'Follow a task through ORDO', to: '#flow' },
            { label: 'Where ORDO stands', to: '#status' },
          ],
          note: 'ORDO is in development and has not been released. The images on this page are design previews with sample data.',
          figure: {
            kind: 'shot',
            shot: 'home',
            caption: 'The home screen: tasks waiting for you, work in progress and the members on duty.',
            alt: 'Design preview of the ORDO home screen: a list of items waiting for the user to decide, approve and answer, the work in progress and the AI members on duty.',
          },
        },
        {
          type: 'features',
          id: 'why',
          style: 'plain',
          eyebrow: 'Why ORDO',
          title: 'AI agents work fast. The slow part is the person watching them.',
          lead: 'Three familiar situations for teams that already use AI agents to write code.',
          items: [
            { title: 'You open each AI session by hand', desc: 'You hand over a task, sit and watch, then pass it the next step. Ten tasks mean doing this ten times.' },
            { title: '“Done and reviewed”, but nobody can show it', desc: 'Which checks ran? What did the reviewer find? The answer sits in a chat session that has been closed.' },
            { title: 'A plan sits waiting for one “yes”', desc: 'A night goes by, and nowhere records where the work stopped or whom it is waiting for.' },
          ],
        },
        {
          type: 'split',
          id: 'members',
          eyebrow: 'Three kinds of members',
          title: 'Every step goes to the right kind of member.',
          text: 'A team in ORDO is made of machines, AI agents and people. Machines cost the least and people’s time is worth the most: a step a machine can do does not go to AI, and a step AI can do does not go to a person. Steps that have become stable will move from AI to machines over time.',
          columns: [
            { icon: 'machine', title: 'Machines', note: 'Lowest cost', desc: 'Machine agents take the automated steps that give the same result every time: running the checks, reading the review verdict, committing.' },
            { icon: 'agent', title: 'AI', note: 'When reasoning is needed', desc: 'AI agents take the steps that need reading and reasoning: writing the change, reviewing another agent’s work, asking when information is missing.' },
            { icon: 'person', title: 'People', note: 'When a decision is needed', desc: 'People take the steps that need someone accountable: approving the plan, answering questions, deciding when a task is stuck.' },
          ],
        },
        {
          type: 'rows',
          id: 'flow',
          tone: 'alt',
          eyebrow: 'How it works',
          title: 'How a task moves through ORDO.',
          lead: 'The plan sets the order and which kind of member does each step. No step depends on whether you are there watching.',
          items: [
            {
              by: [{ actor: 'person', who: 'Person' }],
              title: 'You approve the plan.',
              desc: 'The plan splits the work into small tasks in order. No task starts until a person approves it. Everything waiting for you is in one list, with how long each item has waited.',
              crop: 'waiting',
              alt: 'Design preview of the waiting list: a decision, a plan to approve and a question from an agent, each with how long it has waited.',
            },
            {
              by: [{ actor: 'agent', who: 'AI' }, { actor: 'machine', who: 'Machine' }],
              title: 'AI does the work, a machine checks it.',
              desc: 'Each task is assigned to a writing agent, which works on its own copy of the source code. A machine then runs the automated checks. The diagram shows which tasks are done, which are running and which round each is on.',
              crop: 'flow',
              alt: 'Design preview of the progress diagram: tasks connected in order, each showing the agent in charge, the round number and a status such as done, running or waiting for you.',
            },
            {
              by: [{ actor: 'agent', who: 'Another AI' }, { actor: 'machine', who: 'Machine' }],
              title: 'Another AI reviews, a machine reads the verdict.',
              desc: 'The writing agent does not approve its own work. The reviewing agent reads the result but cannot change it. A machine reads the verdict: a pass moves on, anything else goes back for rework, three rounds at most by default. Every comment is kept with the work.',
              crop: 'review',
              alt: 'Design preview of the conversation thread: the writing agent reports that the work is done and the checks passed, and the reviewing agent asks for changes with two specific comments.',
            },
            {
              by: [{ actor: 'person', who: 'Person' }],
              title: 'You decide when a task is stuck.',
              desc: 'If the rounds run out and issues remain, the task stops and waits for you: allow one more round, or drop it. Other tasks keep running.',
              crop: 'decide',
              alt: 'Design preview of the decision form: a task that has run out of rounds, with two choices, redo or drop the task, and a note field for the writing agent.',
            },
          ],
          outcome: 'A task that passes is committed by a machine under the task’s name; its check results and review reports are saved with it.',
          disclaimer: 'The images above are design previews of the interface with sample data, not a released product.',
          planned: [
            'A real run: from an approved plan to the commit, with that run’s own check results and review reports.',
          ],
        },
        {
          type: 'board',
          id: 'status',
          eyebrow: 'Status',
          title: 'Where ORDO stands.',
          lead: 'ORDO has not been released. Below is what already runs, what is in progress and what does not exist yet, as of December 2026.',
          columns: [
            {
              title: 'Running in the development environment',
              tone: 'demo',
              items: [
                'Approving the plan in the web interface before work starts',
                'A writing agent, a machine running the checks and a reviewing agent: one task has been run from start to finish',
                'The work list and the conversation thread of each task',
                'Team members and roles: people, AI and machines',
                'Saving review reports, check results and commits for each task',
              ],
            },
            {
              title: 'Being built and designed',
              tone: 'progress',
              items: [
                'Rework in rounds, and a decision when a task is stuck',
                'A screen that gathers the tasks waiting for you',
                'A progress diagram of the plan',
                'Answering questions from agents',
                'An interface for phones',
              ],
            },
            {
              title: 'Not yet',
              tone: 'idle',
              items: [
                'A release, pricing and terms of use',
                'Creating a plan on screen',
                'Integration with other tools',
                'A cloud service',
              ],
            },
          ],
        },
        {
          type: 'stack',
          id: 'stack',
          tone: 'alt',
          eyebrow: 'Components',
          title: 'What ORDO is built from.',
          lead: 'ORDO does not rebuild the interface, sign-in or workflows. It is the backend, and it runs with the six shared components below.',
          layers: [
            { name: 'Vista', role: 'Interface', desc: 'The work list, progress diagram and conversation thread open in the Vista working frame.' },
            { name: 'ORDO', role: 'Backend', here: true, desc: 'Keeps the plan, each task and the roles in the team; runs the machine steps itself and knows which task is waiting for whom.' },
          ],
          base: {
            role: 'Platform',
            parts: [
              { name: 'SPINE', role: 'Workflows', desc: 'Moves each task through its steps in the order the plan sets.' },
              { name: 'BASE', role: 'Value types', desc: 'Rules for numbers and values, with no implicit rounding.' },
              { name: 'ENGINE', role: 'Data and screens', desc: 'Converts and validates data, and describes screens for the interface.' },
              { name: 'AS', role: 'Sign-in', desc: 'Sign-in, accounts and roles through Binean ID.' },
            ],
          },
          side: { name: 'AIRA', role: 'AI agents', desc: 'Brings AI agents into the team as members: they take assigned tasks and work within the scope of their role.' },
          note: 'All of these components are being developed together with ORDO.',
        },
        {
          type: 'faq',
          id: 'faq',
          eyebrow: 'Questions and answers',
          title: 'Frequently asked questions about ORDO.',
          items: [
            { q: 'Can ORDO be used today?', a: 'Not yet. ORDO is in development; there is no release and no pricing yet. The Status section above states which parts already run and which are still design.' },
            { q: 'How is ORDO different from an ordinary work management tool?', a: 'A work management tool records status. ORDO runs the work: it assigns tasks to agents, runs the checks, calls for review and stops when a person needs to decide. A finished task carries its check results, review reports and commit.' },
            { q: 'How is this different from running AI coding agents by hand?', a: 'The plan sets the order, who does the work and who reviews it, so this does not depend on one working session. Pending approvals and progress are still there when the session ends.' },
            { q: 'Why “machines” next to AI?', a: 'A step that gives the same result every time, such as running the checks or committing, does not need AI. A machine does it at lower cost and more reliably; AI is kept for the parts that need reasoning, and people for the decisions. ORDO’s direction is to turn a step that AI does into a program once it is stable and hand it to a machine, so the number of machine agents will grow.' },
            { q: 'What if an agent gets it wrong?', a: 'Each task goes through automated checks and a review by another agent. If issues remain, it is redone, three rounds at most by default; after that the task stops and waits for your decision.' },
            { q: 'Is ORDO only for software development?', a: 'Software is the first kind of work ORDO serves, so every example on this page is a coding task. The way tasks are split, assigned by role and reviewed is not tied to any kind of work.' },
          ],
        },
        {
          type: 'cta',
          id: 'contact',
          title: 'Are you coordinating AI agents by hand?',
          lead: 'Tell us how your team works today. ORDO is being built, and early conversations help us build what is needed.',
          action: { label: 'Email Binean', subject: 'Binean - A conversation about ORDO', body: 'How my team uses AI agents:\nWhat I want ORDO to do:\nMy organization and role:\n' },
          note: 'First conversations take place by email.',
        },
      ],
    },

    /* ------------------------------------------------------------ luna -- */
    luna: {
      seo: {
        title: 'LUNA — Insurance core modernization, one service at a time',
        description: 'LUNA adds an application backend and a new workspace beside a running insurance core. The core keeps the rules, data and authority to decide.',
        social: 'Improve one service at a time. The core system keeps the rules, data and authority to decide.',
      },
      blocks: [
        {
          type: 'hero',
          eyebrow: 'LUNA · Insurance core modernization',
          status: { label: 'Demonstration available', tone: 'demo' },
          title: 'Modernize the insurance core without replacing it first.',
          accent: 'One service at a time.',
          lead: 'LUNA adds an application backend and a new workspace beside the running core system. The core system keeps the rules, the data and the authority to decide; you improve each service after verifying it.',
          actions: [
            { label: 'Propose a service assessment', to: '#contact' },
            { label: 'See what LUNA can do', to: '#demo' },
          ],
          note: 'The demonstration runs on Aster, sample software with sample data. Compatibility with each real system is confirmed through an assessment.',
          figure: {
            kind: 'bridge',
            label: 'Diagram of the approach: the existing core system stays as it is, LUNA connects to it and Vista brings business functions to users; applications in use keep their familiar integration.',
            core: { title: 'Existing core system', chips: ['Rules', 'Data', 'Decisions'], note: 'Stays as is' },
            link: { key: 'O', name: 'LUNA', mark: 'L', role: 'Connect and coordinate' },
            top: { key: 'V', role: 'New workspace' },
            existing: { title: 'Applications in use', note: 'Keep their familiar integration' },
          },
        },
        {
          type: 'features',
          id: 'problem',
          style: 'plain',
          eyebrow: 'The challenge',
          title: 'Every small change touches the core system.',
          lead: 'Three situations that operations and technology teams at insurers meet often.',
          items: [
            { title: 'Add one field, change many systems', desc: 'A new field, screen or validation step has to pass through several systems, and each time it puts the running core system at risk.' },
            { title: 'Better screens are needed, not a new core', desc: 'Staff need an easier way to look up and edit policies. Replacing the whole core system just for that is not worth it.' },
            { title: 'Unclear how far a change will reach', desc: 'Many applications depend on the core system. The technology team needs to know in advance which change affects which connection.' },
          ],
        },
        {
          type: 'status',
          id: 'demo',
          tone: 'alt',
          eyebrow: 'Capabilities',
          title: 'What LUNA can do today.',
          lead: 'Each row states which part is in the demonstration, and which part is built but outside it.',
          rows: [
            { name: 'Policy inquiry', desc: 'Enter a policy number and get the summary, information groups and data tables on one page. A number that does not exist returns you to the form with a message.', state: 'In the demonstration', tone: 'demo' },
            { name: 'Controlled update', desc: 'Edit the permitted fields, then read back the saved values. A rejected request or a locked record shows a message and is not reported as a success.', state: 'In the demonstration', tone: 'demo' },
            { name: 'One workspace', desc: 'Menus, tabs, forms, data tables and a command palette are shared by every service; it warns when the session is about to expire and when changes are unsaved.', state: 'In the demonstration', tone: 'demo' },
            { name: 'Multi-step flows led by the backend', desc: 'LUNA calls the existing programs and chooses the next page. The interface renders it from that description, so one workspace can serve many services.', state: 'In the demonstration', tone: 'demo' },
            { name: 'Central sign-in', desc: 'Sign in through Binean ID. Business permissions are still decided by the system behind LUNA.', state: 'In the demonstration', tone: 'demo' },
            { name: 'Keeps the connections in use', desc: 'Web APIs, the insurance industry’s XML message standard, record exchange with existing programs and read-only queries on the existing database.', state: 'Built', tone: 'progress' },
            { name: 'Controlled operation', desc: 'Encrypted database passwords, a bounded request queue, and metrics and logs for each request.', state: 'Built', tone: 'progress' },
          ],
          planned: [
            'Screenshots of the demonstration: a policy inquiry and a controlled update, with sample data.',
            'A comparison of the same inquiry on the current screen and in the new workspace.',
          ],
        },
        {
          type: 'statement',
          eyebrow: 'Operating principle',
          title: 'A transaction with an unclear outcome is not silently resent.',
          text: 'If the response is lost after sending, LUNA does not resend on its own. An operator checks the saved value and then decides, so that a change is not applied twice.',
        },
        {
          type: 'steps',
          id: 'start',
          eyebrow: 'How to start',
          title: 'Start with one inquiry service.',
          lead: 'At every step, the core system remains the place that applies the rules, holds the data and decides the outcome.',
          items: [
            { title: 'Compare one inquiry', desc: 'Run the same inquiry on the current screen and through Vista with LUNA. The current screen stays as it is.' },
            { title: 'Trial on your system', desc: 'Check record layouts, connections, identity and permissions, screen coverage, transactions with unclear outcomes and performance.' },
            { title: 'Expand service by service', desc: 'Add the next service, including permitted updates, and assess compatibility again each time.' },
            { title: 'Decide the next step', desc: 'Choose the next part based on verification results, investment and migration conditions.' },
          ],
        },
        {
          type: 'stack',
          id: 'stack',
          tone: 'alt',
          eyebrow: 'Components',
          title: 'What LUNA is built from.',
          lead: 'LUNA is the backend. The full stack has seven components; each one states whether it is already in the demonstration.',
          layers: [
            { name: 'Vista', role: 'Interface', desc: 'Menus, tabs, forms and data tables that work the same way for every service.', state: 'In the demonstration', tone: 'demo' },
            { name: 'LUNA', role: 'Backend', here: true, desc: 'Connects to the existing core system, runs the flow of each service and returns screens to the interface.', state: 'In the demonstration', tone: 'demo' },
          ],
          base: {
            role: 'Platform',
            parts: [
              { name: 'SPINE', role: 'Workflows', desc: 'Coordinates multi-step processes by events.', state: 'Not used yet', tone: 'idle' },
              { name: 'BASE', role: 'Value types', desc: 'Rules for numbers and values, with no implicit rounding.', state: 'Not used yet', tone: 'idle' },
              { name: 'ENGINE', role: 'Data and screens', desc: 'Converts and validates data, and describes screens for the interface.', state: 'Used by Vista', tone: 'progress' },
              { name: 'AS', role: 'Sign-in', desc: 'Sign-in, accounts and roles through Binean ID.', state: 'In the demonstration', tone: 'demo' },
            ],
          },
          side: { name: 'AIRA', role: 'AI agents', desc: 'Brings AI agents in to take assigned tasks, under the permissions of the signed-in person.', state: 'Not used yet', tone: 'idle' },
          note: 'The three components not used in LUNA yet belong to the target stack and will be brought in under a separate plan.',
        },
        {
          type: 'faq',
          id: 'faq',
          eyebrow: 'Questions and answers',
          title: 'What to clarify before you start.',
          items: [
            { q: 'Does LUNA replace the core system?', a: 'Not yet. LUNA is not yet a deployment-ready replacement for a core system. The core system remains the place that applies the rules, holds the data and decides the outcome; LUNA improves how staff and applications use those services.' },
            { q: 'What does the demonstration run on?', a: 'On Aster, the sample software that comes with it, with sample data. This way a complete flow can be viewed without touching a system in service. With a real system, compatibility has to be assessed separately for each system and each service.' },
            { q: 'Do applications connected to the core system have to change?', a: 'The goal is to keep their familiar integration. LUNA already has web APIs, the insurance industry’s XML message standard and record exchange with existing programs; compatibility is assessed for each system.' },
            { q: 'Do the current screens have to be dropped right away?', a: 'No. The first step is to run the same inquiry on both and compare. The current screens stay as they are until you decide.' },
            { q: 'What can LUNA not do yet?', a: 'It does not create new policies yet. Data tables do not yet sort or paginate. There is no multi-server cluster or automatic scaling yet. We also do not give figures for speed or cost before measuring on your system.' },
            { q: 'What needs to be prepared for an assessment?', a: 'A service to assess, information about the core system and connected applications, the goals to reach and test data you are permitted to use. Costs, security and operating conditions are agreed before work starts.' },
          ],
        },
        {
          type: 'cta',
          id: 'contact',
          title: 'Choose one inquiry service to start with.',
          lead: 'Share the core system you use, the applications that need to stay connected and the goals to reach. Binean will work with you to define the assessment scope.',
          action: { label: 'Propose a service assessment', subject: 'Binean - Assessing an insurance service', body: 'Insurance service to assess:\nExisting core system:\nApplications or channels that need to stay connected:\nImprovement goals:\nContact details:\n' },
          note: 'First conversations take place by email. The assessment scope and conditions are confirmed before work begins.',
        },
      ],
    },
  },
};
