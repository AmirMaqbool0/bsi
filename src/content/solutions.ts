/**
 * Industries, technologies, AI use cases and ecosystem nodes.
 * Numbers inside `ui` objects are illustrative interface content for the visual mock-ups
 * (like lorem ipsum for dashboards) — they are not company performance claims.
 */
export interface Industry {
  id: string;
  name: string;
  pitch: string;
  builds: string[];
  ui: {
    app: string;
    chart: 'line' | 'bars' | 'ring';
    metrics: { label: string; value: string }[];
    rows: { title: string; meta: string; status: string }[];
  };
}

export const industries: Industry[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    pitch:
      'Patient portals, booking automation and AI reception for modern clinics.',
    builds: ['Patient portals', 'AI appointment booking', 'Telehealth'],
    ui: {
      app: 'Clinic OS',
      chart: 'line',
      metrics: [
        { label: 'Appointments', value: '32' },
        { label: 'Check-ins', value: '18' },
        { label: 'Reminders', value: 'Auto' },
      ],
      rows: [
        { title: 'Follow-up · Room 2', meta: '09:30', status: 'Confirmed' },
        { title: 'New patient intake', meta: '10:15', status: 'Form sent' },
        { title: 'Lab results review', meta: '11:00', status: 'Queued' },
      ],
    },
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    pitch:
      'Fast online stores, abandoned cart recovery and ads that bring buyers back.',
    builds: [
      'Custom & Shopify stores',
      'Cart recovery automation',
      'SEO & paid ads',
    ],
    ui: {
      app: 'Store OS',
      chart: 'bars',
      metrics: [
        { label: 'Orders', value: '1,284' },
        { label: 'Conv. rate', value: '3.4%' },
        { label: 'AOV', value: '$86' },
      ],
      rows: [
        { title: 'Order #20481', meta: '2 items', status: 'Paid' },
        { title: 'Abandoned cart flow', meta: 'Email 2/3', status: 'Running' },
        { title: 'Restock alert', meta: 'SKU-118', status: 'Sent' },
      ],
    },
  },
  {
    id: 'realestate',
    name: 'Real Estate',
    pitch:
      'Listing websites and AI agents that reply to buyers before competitors do.',
    builds: [
      'Property listing sites',
      'AI lead qualification',
      'WhatsApp viewing booking',
    ],
    ui: {
      app: 'Property OS',
      chart: 'ring',
      metrics: [
        { label: 'Listings', value: '146' },
        { label: 'Viewings', value: '27' },
        { label: 'Hot leads', value: '9' },
      ],
      rows: [
        { title: '3 bed · Marina View', meta: 'Viewing 4pm', status: 'Booked' },
        {
          title: 'Lead · budget verified',
          meta: 'AI qualified',
          status: 'Hot',
        },
        {
          title: 'Penthouse · Downtown',
          meta: 'Offer stage',
          status: 'Active',
        },
      ],
    },
  },
  {
    id: 'finance',
    name: 'Finance',
    pitch:
      'Secure client portals and onboarding flows that make finance feel simple.',
    builds: ['Client portals', 'Digital onboarding & KYC', 'Automated reports'],
    ui: {
      app: 'Finance OS',
      chart: 'line',
      metrics: [
        { label: 'Portfolios', value: '412' },
        { label: 'Onboarding', value: '14' },
        { label: 'Alerts', value: '3' },
      ],
      rows: [
        { title: 'KYC verification', meta: 'Doc check', status: 'Passed' },
        { title: 'Quarterly report', meta: 'Auto-generated', status: 'Ready' },
        { title: 'Risk review', meta: 'Client 0921', status: 'Flagged' },
      ],
    },
  },
  {
    id: 'education',
    name: 'Education',
    pitch:
      'Course platforms, online enrollment and AI help desks for schools and tutors.',
    builds: [
      'Course & LMS platforms',
      'Online enrollment & payments',
      'AI student support',
    ],
    ui: {
      app: 'Campus OS',
      chart: 'bars',
      metrics: [
        { label: 'Enrolled', value: '2,140' },
        { label: 'Courses', value: '86' },
        { label: 'Completion', value: '78%' },
      ],
      rows: [
        { title: 'Module 4 · Live class', meta: '14:00', status: 'Live' },
        { title: 'Admission enquiry', meta: 'AI replied', status: 'Answered' },
        { title: 'Assignment review', meta: '42 pending', status: 'Grading' },
      ],
    },
  },
  {
    id: 'restaurants',
    name: 'Restaurants',
    pitch:
      'Direct ordering apps, table booking and loyalty that keep guests coming back.',
    builds: ['Ordering apps & sites', 'Table reservations', 'Loyalty rewards'],
    ui: {
      app: 'Kitchen OS',
      chart: 'ring',
      metrics: [
        { label: 'Live orders', value: '24' },
        { label: 'Avg. prep', value: '12m' },
        { label: 'Tables', value: '18/22' },
      ],
      rows: [
        { title: 'Order #418 · Pickup', meta: '3 items', status: 'Preparing' },
        { title: 'Table 7 · Reservation', meta: '19:30', status: 'Confirmed' },
        {
          title: 'Order #417 · Delivery',
          meta: 'Driver assigned',
          status: 'Out',
        },
      ],
    },
  },
  {
    id: 'professional',
    name: 'Professional Services',
    pitch:
      'Trust-building websites and AI receptionists for law, accounting and consulting.',
    builds: [
      'Authority websites',
      'AI receptionist',
      'Client intake automation',
    ],
    ui: {
      app: 'Practice OS',
      chart: 'line',
      metrics: [
        { label: 'Enquiries', value: '58' },
        { label: 'Consults', value: '21' },
        { label: 'Response', value: '< 1m' },
      ],
      rows: [
        {
          title: 'Consultation request',
          meta: 'Corporate law',
          status: 'Booked',
        },
        { title: 'Intake form', meta: 'Signed', status: 'Complete' },
        { title: 'After-hours call', meta: 'AI handled', status: 'Logged' },
      ],
    },
  },
  {
    id: 'startups',
    name: 'Startups',
    pitch:
      'MVPs, brands and launch marketing to help you go live fast and raise funding.',
    builds: ['MVP development', 'Brand identity', 'Launch marketing'],
    ui: {
      app: 'Launch OS',
      chart: 'bars',
      metrics: [
        { label: 'Sprint', value: '06' },
        { label: 'Waitlist', value: '3.2k' },
        { label: 'Runway', value: 'On track' },
      ],
      rows: [
        {
          title: 'MVP · Auth & onboarding',
          meta: 'Sprint 6',
          status: 'Shipped',
        },
        { title: 'Investor deck refresh', meta: 'Brand', status: 'Review' },
        { title: 'Beta invite wave 2', meta: '500 users', status: 'Scheduled' },
      ],
    },
  },
  {
    id: 'saas',
    name: 'SaaS',
    pitch:
      'Product design, engineering and growth for subscription software companies.',
    builds: [
      'SaaS product builds',
      'Billing & subscriptions',
      'Product-led growth',
    ],
    ui: {
      app: 'SaaS OS',
      chart: 'line',
      metrics: [
        { label: 'MRR', value: '$48k' },
        { label: 'Active', value: '1,920' },
        { label: 'Churn', value: '1.8%' },
      ],
      rows: [
        {
          title: 'Plan upgrade · Team',
          meta: 'Workspace 88',
          status: 'Billed',
        },
        { title: 'Onboarding step 3', meta: '64% complete', status: 'Nudged' },
        { title: 'API usage spike', meta: 'Region EU', status: 'Scaling' },
      ],
    },
  },
];

export interface Technology {
  name: string;
  group: 'Frontend' | 'Backend' | 'Cloud' | 'AI' | 'Commerce' | 'Motion';
  mono: string;
}

export const technologies: Technology[] = [
  { name: 'React', group: 'Frontend', mono: 'Re' },
  { name: 'Next.js', group: 'Frontend', mono: 'Nx' },
  { name: 'Node.js', group: 'Backend', mono: 'No' },
  { name: 'MongoDB', group: 'Backend', mono: 'Mg' },
  { name: 'AWS', group: 'Cloud', mono: 'Aw' },
  { name: 'Firebase', group: 'Cloud', mono: 'Fb' },
  { name: 'OpenAI', group: 'AI', mono: 'Ai' },
  { name: 'Python', group: 'AI', mono: 'Py' },
  { name: 'Stripe', group: 'Commerce', mono: 'St' },
  { name: 'Cloudinary', group: 'Cloud', mono: 'Cl' },
  { name: 'Three.js', group: 'Motion', mono: '3D' },
  { name: 'GSAP', group: 'Motion', mono: 'Gs' },
];

export interface AIUseCase {
  id: string;
  title: string;
  channel: string;
  user: string;
  steps: string[];
  reply: string;
  systems: string[];
}

export const aiUseCases: AIUseCase[] = [
  {
    id: 'receptionist',
    title: 'AI Receptionist',
    channel: 'Phone · Web chat',
    user: 'Hi, can I book a consultation for Thursday afternoon?',
    steps: [
      'Intent: booking',
      'Checking calendar availability',
      'Holding 3:00 PM slot',
    ],
    reply:
      'Thursday at 3:00 PM is available. I’ve reserved it — can I take your name and email to confirm?',
    systems: ['Calendar', 'CRM', 'Email'],
  },
  {
    id: 'support',
    title: 'AI Customer Support',
    channel: 'WhatsApp',
    user: 'Where is my order #20481? It was supposed to arrive yesterday.',
    steps: [
      'Intent: order status',
      'Looking up order #20481',
      'Carrier: out for delivery',
    ],
    reply:
      'Your order is out for delivery and should arrive today before 6 PM. I’ll message you the moment it’s delivered.',
    systems: ['WhatsApp', 'CRM', 'Analytics'],
  },
  {
    id: 'sales',
    title: 'AI Sales Agent',
    channel: 'Website',
    user: 'Do you offer a plan for a team of 25 people?',
    steps: [
      'Intent: pricing · team',
      'Matching plan to seat count',
      'Preparing tailored quote',
    ],
    reply:
      'Yes — the Team plan fits 25 seats. I can send a tailored quote now or book a 15-minute call with sales.',
    systems: ['CRM', 'Email', 'Calendar'],
  },
  {
    id: 'qualification',
    title: 'AI Lead Qualification',
    channel: 'Web form · Chat',
    user: 'We’re looking to rebuild our website and add online booking.',
    steps: [
      'Scope: website + booking',
      'Budget & timeline questions',
      'Score: high intent',
    ],
    reply:
      'Great fit. Two quick questions — what’s your target launch date, and roughly how many bookings per week?',
    systems: ['CRM', 'Analytics', 'Email'],
  },
  {
    id: 'workflow',
    title: 'AI Workflow Automation',
    channel: 'Internal ops',
    user: 'New invoice received from supplier — process it.',
    steps: [
      'Extracting line items',
      'Matching purchase order',
      'Routing for approval',
    ],
    reply:
      'Invoice matched to PO-3391. Sent to finance for one-click approval and logged in the ledger.',
    systems: ['Email', 'Analytics', 'CRM'],
  },
  {
    id: 'booking',
    title: 'AI Appointment Booking',
    channel: 'WhatsApp · SMS',
    user: 'I need to move my appointment to next week.',
    steps: [
      'Identifying booking',
      'Finding open slots next week',
      'Rescheduling & notifying',
    ],
    reply:
      'Done — you’re now booked for Tuesday at 10:30 AM. A confirmation and reminder are on their way.',
    systems: ['Calendar', 'WhatsApp', 'Email'],
  },
];

export const aiSystems = [
  'CRM',
  'WhatsApp',
  'Email',
  'Calendar',
  'Analytics',
] as const;

export const ecosystemNodes = [
  { id: 'website', label: 'Website', phase: 'Technology' },
  { id: 'app', label: 'App', phase: 'Technology' },
  { id: 'ai', label: 'AI', phase: 'Technology' },
  { id: 'automation', label: 'Automation', phase: 'Technology' },
  { id: 'analytics', label: 'Analytics', phase: 'Growth' },
  { id: 'marketing', label: 'Marketing', phase: 'Growth' },
  { id: 'seo', label: 'SEO', phase: 'Growth' },
  { id: 'brand', label: 'Brand', phase: 'Design' },
] as const;
