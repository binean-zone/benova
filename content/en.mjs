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
            kicker: 'Work management for teams of people and AI agents',
            desc: 'A work topic is split into small units. AI agents carry them out and review each other. People approve plans, answer questions and make the call when work is blocked.',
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
            desc: 'Keep the business functions and data already in service, add new ways to connect and a new workspace, then migrate each business function when conditions are met.',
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
            { name: 'ORDO', desc: 'Work management for teams of people and AI agents. Being built on NOVA; the images on this site are design previews of the target.', state: 'In development', tone: 'progress' },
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
          lead: 'Orbit is the position of the application backend: it serves business functions to the interface and works with the organization’s existing systems. Every project has its own backend in this position: ORDO in the ORDO stack, LUNA in the LUNA stack.',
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
            { tag: 'In development', name: 'ORDO', kicker: 'Work management for teams of people and AI agents', desc: 'People and AI agents complete work together through one controlled process.', link: { label: 'View ORDO', to: 'ordo' } },
            { tag: 'Demonstration available', name: 'LUNA', kicker: 'Insurance core modernization', desc: 'Extend the existing core system and migrate each business function when conditions are met.', link: { label: 'View LUNA', to: 'luna' } },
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
        title: 'ORDO — Work management for teams of people and AI',
        description: 'ORDO splits a work topic into small units: AI agents carry them out and review each other, while people approve plans, answer questions and decide.',
        social: 'AI agents do the work and review each other. People approve, answer and decide.',
      },
      blocks: [
        {
          type: 'hero',
          eyebrow: 'Projects on NOVA · ORDO',
          title: 'Work management for teams of people and AI agents.',
          accent: 'AI does the work. People decide.',
          lead: 'ORDO splits a work topic into small units. AI agents carry out each unit and review each other. People approve plans, answer questions and make the call when work is blocked.',
          actions: [
            { label: 'See the screens', to: '#screens' },
            { label: 'How a topic runs', to: '#flow' },
          ],
          note: 'ORDO is in development. The images on this page are design previews with sample data, not a released product.',
          figure: {
            kind: 'shot',
            shot: 'home',
            caption: 'The home screen: work waiting for you, the running topics and the AI members on duty.',
            alt: 'Design preview of the ORDO home screen: a list of items waiting for the user to decide, approve and answer, the running topics and the AI members on duty.',
          },
        },
        {
          type: 'features',
          id: 'why',
          eyebrow: 'The challenge',
          title: 'When AI does most of the work, who stays in control?',
          lead: 'ORDO treats AI agents as formal members of the team and keeps the important decisions with people.',
          items: [
            { icon: 'layers', title: 'Large work split into small units', desc: 'Every topic has a plan made of small units, each clear enough to assign, check and review on its own.' },
            { icon: 'agent', title: 'AI members hold clear positions', desc: 'Work is assigned by position in the organization. Doing the work and reviewing it are two different positions.' },
            { icon: 'decide', title: 'Work for people sits in one place', desc: 'The approvals, questions and decisions waiting for you are gathered on one screen, with how long each has waited.' },
          ],
        },
        {
          type: 'shots',
          id: 'screens',
          tone: 'alt',
          eyebrow: 'Design previews',
          title: 'Follow every step, decide at the right moment.',
          lead: 'The two screens below show a running topic and the place where people make decisions.',
          shots: [
            {
              shot: 'flow',
              title: 'The flow of a topic',
              caption: 'Each unit goes through preparation, execution, gates and independent review. Working time and tokens used are recorded.',
              alt: 'Design preview of the ORDO workflow screen: a diagram of units with the state of each step and a detail panel for one step.',
            },
            {
              shot: 'thread',
              title: 'Decide inside the conversation',
              caption: 'The result of each work round and the reviewer’s comments sit in one thread. The decision form is right at the end.',
              alt: 'Design preview of a topic’s conversation screen in ORDO: messages from AI members, the review verdict and a decision form.',
            },
          ],
          disclaimer: 'These images are design previews of the interface with sample data, not a released product.',
        },
        {
          type: 'steps',
          id: 'flow',
          eyebrow: 'How it works',
          title: 'How a topic moves through ORDO.',
          lead: 'From plan to result, every step has a responsible position and a recorded state.',
          items: [
            { title: 'Plan and approve', desc: 'The topic is split into units. A person approves the plan before the first unit starts.' },
            { title: 'Carry out', desc: 'An AI member takes a unit according to its position, does the work and runs the gates.' },
            { title: 'Review independently', desc: 'Another member reviews the result. If it does not pass, the work is redone within a set number of rounds.' },
            { title: 'Decide', desc: 'When the rounds run out or an answer is needed, the work goes to the right person: retry, abandon the unit or answer the question.' },
          ],
        },
        {
          type: 'features',
          id: 'on-nova',
          tone: 'alt',
          eyebrow: 'On NOVA',
          title: 'ORDO in the NOVA model.',
          lead: 'Among the four NOVA families, ORDO sits in the Orbit position: it is the application backend. The other three are the parts that every project on NOVA shares.',
          items: [
            { key: 'O', title: 'ORDO is the application backend', desc: 'ORDO keeps the topics, plans, units and positions, and decides which work is waiting for whom.' },
            { key: 'V', title: 'The workspace', desc: 'The topic list, the workflow and the conversation thread open in the Vista working frame.' },
            { key: 'N', title: 'Workflows and sign-in', desc: 'Nexus moves each unit through its steps, records the results and grants sign-in through Binean ID.' },
            { key: 'A', title: 'AI members', desc: 'AIRA brings AI agents into the work by position and assigned scope.' },
          ],
        },
        {
          type: 'faq',
          id: 'faq',
          eyebrow: 'Questions and answers',
          title: 'Frequently asked questions about ORDO.',
          items: [
            { q: 'Can ORDO be used today?', a: 'Not yet. ORDO is in development and has not been released. The images on this page are design previews of the target, with sample data.' },
            { q: 'What can AI agents decide on their own?', a: 'AI agents work within their assigned scope. Approving plans, answering questions and deciding when a unit runs out of rounds stay with people.' },
            { q: 'Is ORDO only for software development?', a: 'The examples on this page are software work because that is the kind of work ORDO is being built to serve first. The model of topics, units and positions is not tied to any kind of work.' },
            { q: 'How does ORDO relate to NOVA?', a: 'ORDO is a project built on NOVA. In this model ORDO is the application backend, in the Orbit position; it uses the Vista workspace, the Nexus platform and the AI members of AIRA.' },
          ],
        },
        {
          type: 'cta',
          id: 'contact',
          title: 'Talk about ORDO.',
          lead: 'Would you like to follow ORDO’s progress, or tell us how your team works with AI? Send us an email.',
          action: { label: 'Email Binean', subject: 'Binean - A conversation about ORDO', body: 'I am interested in:\nMy organization and role:\nQuestion:\n' },
          note: 'First conversations take place by email.',
        },
      ],
    },

    /* ------------------------------------------------------------ luna -- */
    luna: {
      seo: {
        title: 'LUNA — Insurance core modernization',
        description: 'LUNA keeps live business functions and data, adds new ways to connect and a new workspace, then migrates each insurance function when ready.',
        social: 'Keep running business functions in service. Migrate each one when conditions are met.',
      },
      blocks: [
        {
          type: 'hero',
          eyebrow: 'Projects on NOVA · LUNA',
          title: 'Modernize the insurance core system.',
          accent: 'Step by step, under control.',
          lead: 'LUNA keeps the business functions and data already in service, adds new ways to connect and a new workspace, then migrates each business function when conditions are met.',
          actions: [
            { label: 'Propose a business function assessment', to: '#contact' },
            { label: 'See the approach', to: '#approach' },
          ],
          note: 'A demonstration runs on sample software. Readiness for a specific system is confirmed through an assessment.',
          figure: {
            kind: 'bridge',
            label: 'Diagram of the approach: the existing core system stays as it is, LUNA connects to it and Vista brings business functions to users; current applications keep their familiar integration.',
            core: { title: 'Existing core system', chips: ['Business functions', 'Data'], note: 'Stays as is' },
            link: { key: 'O', name: 'LUNA', role: 'Connect and coordinate' },
            top: { key: 'V', role: 'New workspace' },
            existing: { title: 'Current applications', note: 'Keep their familiar integration' },
          },
        },
        {
          type: 'features',
          id: 'problem',
          eyebrow: 'The challenge',
          title: 'The core system needs to move forward. Its business value needs to be kept.',
          lead: 'Renewing an insurance core system touches business functions, data and the way teams operate.',
          items: [
            { icon: 'vault', title: 'Accumulated value', desc: 'Years of business rules, data and operating experience cannot be rewritten in one pass.' },
            { icon: 'plug', title: 'Connections already running', desc: 'A change in the core affects the interface and integrated systems. The scope of impact needs to be known in advance.' },
            { icon: 'layout', title: 'An inconsistent experience', desc: 'Each business function has its own style of menus, forms and data tables, so users have to relearn again and again.' },
          ],
        },
        {
          type: 'features',
          id: 'approach',
          tone: 'alt',
          eyebrow: 'Approach',
          title: 'Extend first, migrate later.',
          lead: 'The core system remains responsible for permissions and business rules. New parts are added alongside it, one layer at a time.',
          items: [
            { key: 'O', name: 'LUNA', title: 'Connect to the existing core', desc: 'LUNA works with the current programs and data and coordinates the steps of a business function. Current applications keep their familiar integration.' },
            { key: 'V', title: 'One workspace', desc: 'Vista brings business functions into one way of working: menus, tabs, forms and data tables. It can run in parallel with the current interface.' },
            { icon: 'tool', title: 'Tools for development and operations teams', desc: 'Build programs, refresh environments and prepare test data with one set of tools.' },
          ],
        },
        {
          type: 'statement',
          eyebrow: 'Operating principle',
          title: 'A transaction with an unclear outcome is not silently resent.',
          text: 'When the outcome of a transaction is unclear, the system stops and alerts the operations team to reconcile it. A timeout does not mean the transaction was rolled back.',
        },
        {
          type: 'stack',
          id: 'stack',
          eyebrow: 'On NOVA',
          title: 'The LUNA stack.',
          lead: 'LUNA is the application backend, in the Orbit position of the NOVA model. The full stack is LUNA, Vista, AIRA and the four components of the Nexus platform.',
          items: [
            { key: 'O', name: 'LUNA', title: 'Application backend', desc: 'LUNA serves insurance business functions to the interface and works with the programs and data of the existing core system.' },
            { key: 'V', title: 'The workspace', desc: 'Vista brings business functions into one way of working: menus, tabs, forms and data tables.' },
            { key: 'A', title: 'AI members', desc: 'AIRA brings AI agents into the same workflow as people, within their assigned scope.' },
          ],
          base: {
            key: 'N',
            title: 'The shared platform, in four components',
            parts: [
              { name: 'SPINE', role: 'Workflows', desc: 'Moves a business function through its steps, with a clear state at every step.' },
              { name: 'BASE', role: 'Value types', desc: 'Numbers are computed exactly; every layer reads a value the same way.' },
              { name: 'ENGINE', role: 'Data and screens', desc: 'Forms, tables and exchanged data are described once and rebuilt the same way in every layer.' },
              { name: 'AS', role: 'Sign-in', desc: 'One sign-in through Binean ID. The password never reaches an application.' },
            ],
          },
          note: 'The components are in development at different stages; the current status is on the home page.',
        },
        {
          type: 'steps',
          id: 'start',
          tone: 'alt',
          eyebrow: 'How to start',
          title: 'Start with one business function.',
          lead: 'Agree on what needs to be demonstrated and how to measure it before expanding.',
          items: [
            { title: 'Clarify the current state', desc: 'Choose one insurance business function, the core system and the connected applications; identify the priority problem.' },
            { title: 'Fix the assessment scope', desc: 'Agree on the compatibility to preserve, test data, measurement method and acceptance criteria.' },
            { title: 'Verify the results', desc: 'Compare business results, performance and operating effort with the current state over the same scope.' },
            { title: 'Decide the next step', desc: 'Identify what can be deployed or needs further verification, with conditions and expected investment.' },
          ],
        },
        {
          type: 'faq',
          id: 'faq',
          eyebrow: 'Questions and answers',
          title: 'What to clarify before you start.',
          items: [
            { q: 'Does the whole core system have to be replaced from the start?', a: 'No. You can start by having LUNA work with the existing programs and data, after a compatibility check. Each business function is migrated when conditions are met, with its own scope and testing.' },
            { q: 'Does Vista replace the current interface right away?', a: 'It does not have to. You can start with one group of functions and run it in parallel with the current interface.' },
            { q: 'What does the demonstration run on?', a: 'On Aster, the sample software that comes with it, so a complete flow can be viewed without touching a system in service. An assessment on a real system still requires a compatibility review and an agreed test scope.' },
            { q: 'What does starting with one business function mean?', a: 'Choose a specific function, then agree on the current state, acceptance criteria and the connections to keep. The assessment results are the basis for deciding whether to expand or verify further.' },
            { q: 'What needs to be prepared for an assessment?', a: 'A business function to assess, information about the core system and connected applications, the goals to reach and test data you are permitted to use. Costs, security and operating conditions are agreed before work starts.' },
          ],
        },
        {
          type: 'cta',
          id: 'contact',
          title: 'Choose one insurance business function to start with.',
          lead: 'Share the core system you use, the applications that need to stay connected and the goals to reach. Binean will work with you to define the assessment scope.',
          action: { label: 'Propose a business function assessment', subject: 'Binean - Assessment of an insurance business function', body: 'Insurance business function to assess:\nExisting core system:\nApplications or channels that need to stay connected:\nImprovement goals:\nContact details:\n' },
          note: 'First conversations take place by email. The assessment scope and conditions are confirmed before work begins.',
        },
      ],
    },
  },
};
