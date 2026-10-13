/**
 * Products & AI Solutions (/products) — structured content.
 *
 * HONESTY RULES (keep when editing):
 *  - `status` must reflect what can genuinely be offered today. "configurable" = a defined
 *    product that is set up per business; "custom" = designed and built for the client.
 *    Do not mark anything "available" unless it can be delivered off the shelf.
 *  - Capabilities flagged `integration: true` depend on the client's systems/configuration.
 *  - All on-page product interfaces are illustrative demonstrations, not live software.
 *  - Industry entries describe possible agents, not finished products, unless they map to a
 *    featured product (`kind: 'product'`).
 */
import { startProjectHref } from './inquiry';

export type ProductStatus = 'available' | 'configurable' | 'custom';

export const statusLabel: Record<ProductStatus, string> = {
  available: 'Available product',
  configurable: 'Configurable product',
  custom: 'Custom-built solution',
};

export interface ProductCapability {
  label: string;
  /** Depends on the client's systems, permissions or configuration. */
  integration?: boolean;
}

export interface Product {
  id: 'ai-receptionist' | 'whatsapp-order-agent' | 'customer-support-agent';
  number: string;
  name: string;
  nav: string;
  category: string;
  status: ProductStatus;
  channels: string[];
  headline: [string, string];
  copy: string;
  problem: string;
  capabilities: ProductCapability[];
  benefits: string[];
  industries: string[];
  /** Workflow stages shown beside the demo (also the accessible text version of it). */
  steps: string[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

const inquiry = (from: string, service = 'ai-agents-automation') =>
  startProjectHref({ service, from });

export const productsHero = {
  eyebrow: 'Products / AI Solutions',
  title: ['Intelligence', 'built for', 'real business.'],
  copy: 'Discover intelligent agents that answer calls, handle orders, support customers, and automate business workflows — with custom AI solutions designed around the way your business works.',
  flows: ['Voice → Action', 'Message → Order', 'Question → Resolution'],
};

export const positioning = {
  title: ['AI products for today.', 'Custom intelligence for what’s next.'],
  copy: 'From answering calls and taking restaurant orders to automating customer support and building industry-specific AI agents, BSi Innovation turns business workflows into intelligent systems.',
};

export const products: Product[] = [
  {
    id: 'ai-receptionist',
    number: '01',
    name: 'BSi AI Receptionist',
    nav: 'AI Receptionist',
    category: 'Voice AI',
    status: 'configurable', // TODO: confirm availability before launch
    channels: ['Phone', 'WhatsApp follow-up'],
    headline: ['Every call matters.', 'Make every response count.'],
    copy: 'An AI receptionist designed to answer business calls, understand customer requests, handle configured appointment workflows, and keep your team informed.',
    problem:
      'Calls get missed when the team is busy, outside business hours, or juggling several customers at once. An AI receptionist can manage these conversations according to your business rules.',
    capabilities: [
      { label: 'Answer incoming calls' },
      { label: 'Respond to common business questions' },
      { label: 'Understand caller intent' },
      { label: 'Book appointments' },
      { label: 'Reschedule and cancel appointments' },
      { label: 'Check configured calendar availability', integration: true },
      { label: 'Send appointment confirmations', integration: true },
      { label: 'Follow-up messages, e.g. WhatsApp', integration: true },
      { label: 'Conversation summaries' },
      { label: 'Interaction records' },
      { label: 'Call recording, where enabled', integration: true },
      { label: 'Connect to CRM and business systems', integration: true },
    ],
    benefits: [
      'More consistent call coverage',
      'Fewer missed opportunities',
      'Less repetitive front-desk work',
      'More organised appointment handling',
      'Better visibility into customer conversations',
      'Support outside business hours, where configured',
    ],
    industries: [
      'Dental clinics',
      'Medical clinics',
      'Salons',
      'Real estate',
      'Law firms',
      'Consulting',
      'Home services',
      'Professional services',
    ],
    steps: [
      'Incoming call',
      'AI answers',
      'Intent understood',
      'Availability checked',
      'Appointment prepared',
      'Confirmation sent',
      'Summary created',
    ],
    primaryCta: {
      label: 'Explore AI Receptionist',
      href: inquiry('product-ai-receptionist'),
    },
    secondaryCta: {
      label: 'Request a Demo',
      href: inquiry('demo-ai-receptionist'),
    },
  },
  {
    id: 'whatsapp-order-agent',
    number: '02',
    name: 'BSi WhatsApp Order Agent',
    nav: 'Restaurant AI',
    category: 'Conversational AI',
    status: 'configurable', // TODO: confirm availability before launch
    channels: ['WhatsApp'],
    headline: [
      'From customer message to order —',
      'without the back-and-forth.',
    ],
    copy: 'An AI-powered ordering assistant designed to help restaurants handle incoming WhatsApp messages, answer menu questions, collect order details, and streamline order-taking workflows.',
    problem:
      'Orders and questions arrive while staff are cooking, serving and answering the phone. Manual messaging leads to delays, incomplete orders and the same questions answered again and again.',
    capabilities: [
      { label: 'Respond to incoming WhatsApp messages', integration: true },
      { label: 'Answer menu questions' },
      { label: 'Present items and prices from your menu data' },
      { label: 'Collect items, quantities and customisations' },
      { label: 'Ask for missing order details' },
      { label: 'Pickup or delivery preference' },
      { label: 'Capture customer details where needed' },
      { label: 'Summarise and confirm the order' },
      {
        label: 'Send the order to staff or a configured workflow',
        integration: true,
      },
      { label: 'Record orders in a supported system', integration: true },
      { label: 'Handle frequently asked questions' },
      { label: 'Escalate unusual requests to a person' },
    ],
    benefits: [
      'More organised order collection',
      'Less repetitive messaging',
      'Faster answers to common questions',
      'More consistent order details',
      'Better visibility into incoming requests',
      'Less manual work where the workflow is automated',
    ],
    industries: [
      'Restaurants',
      'Cafés',
      'Cloud kitchens',
      'Takeaways',
      'Bakeries',
      'Catering',
    ],
    steps: [
      'Customer message',
      'Menu shared',
      'Items selected',
      'Missing details requested',
      'Order summarised',
      'Sent to the order board',
    ],
    primaryCta: {
      label: 'Automate Restaurant Orders',
      href: inquiry('product-whatsapp-order-agent'),
    },
    secondaryCta: {
      label: 'Discuss Your Restaurant Workflow',
      href: inquiry('demo-whatsapp-order-agent'),
    },
  },
  {
    id: 'customer-support-agent',
    number: '03',
    name: 'BSi AI Customer Support Agent',
    nav: 'Support AI',
    category: 'Customer Support AI',
    status: 'configurable', // TODO: confirm availability before launch
    channels: ['Website chat', 'Messaging, where available'],
    headline: ['Support that responds.', 'Systems that keep work moving.'],
    copy: 'An AI customer support agent designed to answer common questions, guide customers, retrieve approved information, and route requests to the right workflow or team.',
    problem:
      'Support teams answer the same questions every day while customers wait and information is scattered across channels. An agent can take the routine conversations and route the rest to the right person.',
    capabilities: [
      { label: 'Answer frequently asked questions' },
      { label: 'Respond from approved business information' },
      { label: 'Product and service information' },
      { label: 'Classify customer inquiries' },
      { label: 'Qualify leads' },
      { label: 'Collect support requests' },
      { label: 'Route requests to the right team' },
      { label: 'Hand off to a person' },
      { label: 'Conversation summaries and history' },
      { label: 'Connect to configured business systems', integration: true },
      { label: 'Website chat and messaging channels', integration: true },
    ],
    benefits: [
      'Faster handling of routine questions',
      'More consistent responses',
      'Better availability where configured',
      'Less repetitive work',
      'More organised request routing',
      'Clearer visibility into conversations',
    ],
    industries: [
      'E-commerce',
      'SaaS',
      'Education',
      'Logistics',
      'Professional services',
      'Travel',
    ],
    steps: [
      'Request received',
      'Intent classified',
      'Approved source checked',
      'Integration needed',
      'Routed to a person',
      'Summary handed over',
    ],
    primaryCta: {
      label: 'Explore AI Customer Support',
      href: inquiry('product-customer-support-agent'),
    },
    secondaryCta: {
      label: 'Build Your Support Agent',
      href: inquiry('demo-customer-support-agent'),
    },
  },
];

/** Custom AI — linking with both AI and custom-solution services preselected. */
export const customAiHref = (from: string) =>
  inquiry(from, 'ai-agents-automation,custom-solution');

export const customAi = {
  title: ['Three starting points.', 'Unlimited ways to build.'],
  copy: 'Every business works differently. BSi Innovation designs custom AI agents around the way your team operates, the systems you already use, and the problems you want to solve.',
  note: 'The right solution depends on the business problem, the data available, the integrations involved and the level of human oversight required.',
  areas: [
    'Communication',
    'Scheduling',
    'Order collection',
    'Lead qualification',
    'Customer onboarding',
    'Internal knowledge retrieval',
    'Document processing',
    'Workflow automation',
    'Follow-up',
    'Data routing',
    'Business operations',
  ],
};

/* ------------------------------------------------------------------ industries */

export type SceneKind =
  | 'appointment'
  | 'order'
  | 'property'
  | 'shop'
  | 'course'
  | 'shipment'
  | 'lead'
  | 'knowledge'
  | 'ticket'
  | 'schedule';

export interface Industry {
  id: string;
  name: string;
  scene: SceneKind;
  challenges: string[];
  agents: { name: string; kind: 'product' | 'custom' }[];
  message: { customer: string; agent: string };
  card: { title: string; rows: [string, string][] };
  workflow: string[];
  integrations: string[];
  benefits: string[];
  note?: string;
}

export const industries: Industry[] = [
  {
    id: 'healthcare',
    name: 'Healthcare & Clinics',
    scene: 'appointment',
    challenges: [
      'Phones ring during consultations',
      'Repetitive questions about hours and services',
      'Appointment changes handled by hand',
    ],
    agents: [
      { name: 'AI Receptionist', kind: 'product' },
      { name: 'Appointment inquiry assistant', kind: 'custom' },
      { name: 'Patient FAQ assistant', kind: 'custom' },
      { name: 'Appointment reminder workflow', kind: 'custom' },
      { name: 'Administrative inquiry routing', kind: 'custom' },
    ],
    message: {
      customer: 'Can I move my check-up to next week?',
      agent:
        'Of course — Tuesday at 10:30 or Wednesday at 2:00 are open. Which suits you?',
    },
    card: {
      title: 'Appointment change',
      rows: [
        ['Type', 'Check-up'],
        ['Proposed', 'Tue · 10:30'],
        ['Status', 'Awaiting confirmation'],
      ],
    },
    workflow: [
      'Call or message',
      'Intent: reschedule',
      'Calendar checked',
      'Reminder queued',
    ],
    integrations: ['Practice calendar', 'Booking system', 'SMS / WhatsApp'],
    benefits: [
      'Calmer front desk',
      'Fewer manual reschedules',
      'Consistent answers to routine questions',
    ],
    note: 'Administrative tasks only — the agent does not diagnose or give medical advice, and patient data must be handled under the applicable privacy requirements.',
  },
  {
    id: 'restaurants',
    name: 'Restaurants & Hospitality',
    scene: 'order',
    challenges: [
      'Orders arrive while staff are busy',
      'Incomplete order details',
      'The same menu questions, every day',
    ],
    agents: [
      { name: 'WhatsApp Order Agent', kind: 'product' },
      { name: 'Menu FAQ assistant', kind: 'custom' },
      { name: 'Reservation assistant', kind: 'custom' },
      { name: 'Customer feedback assistant', kind: 'custom' },
      { name: 'Order-status assistant', kind: 'custom' },
    ],
    message: {
      customer: 'Do you have a vegetarian option?',
      agent:
        'Yes — the grilled halloumi wrap and the garden bowl. Would you like to add one?',
    },
    card: {
      title: 'Order summary',
      rows: [
        ['Items', '1 × Garden bowl'],
        ['Type', 'Pickup · 7:15 PM'],
        ['Status', 'Sent to kitchen staff'],
      ],
    },
    workflow: [
      'WhatsApp message',
      'Menu answered',
      'Order collected',
      'Staff notified',
    ],
    integrations: [
      'WhatsApp Business',
      'Menu data',
      'Order board / POS, if supported',
    ],
    benefits: [
      'Organised order intake',
      'Less back-and-forth',
      'Clearer order details for the kitchen',
    ],
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    scene: 'property',
    challenges: [
      'Inquiries arrive at all hours',
      'Unqualified leads take agents’ time',
      'Viewing scheduling by phone tag',
    ],
    agents: [
      { name: 'Lead qualification agent', kind: 'custom' },
      { name: 'Property inquiry assistant', kind: 'custom' },
      { name: 'Viewing scheduling assistant', kind: 'custom' },
      { name: 'Buyer & seller FAQ assistant', kind: 'custom' },
      { name: 'CRM follow-up workflow', kind: 'custom' },
    ],
    message: {
      customer: 'Is the 2-bed on Elm Street still available?',
      agent:
        'It is. Are you looking to buy or rent, and when would you like to view it?',
    },
    card: {
      title: 'Viewing request',
      rows: [
        ['Property', '2-bed · Elm Street'],
        ['Buyer', 'Pre-approved'],
        ['Viewing', 'Sat · 11:00 (proposed)'],
      ],
    },
    workflow: ['Inquiry', 'Lead qualified', 'Viewing proposed', 'CRM updated'],
    integrations: ['CRM', 'Listings feed', 'Agent calendars'],
    benefits: [
      'Faster first response',
      'Better-qualified leads',
      'Less scheduling back-and-forth',
    ],
  },
  {
    id: 'ecommerce',
    name: 'E-commerce & Retail',
    scene: 'shop',
    challenges: [
      '“Where is my order?” on repeat',
      'Shoppers unsure which product fits',
      'Returns questions at peak times',
    ],
    agents: [
      { name: 'AI Customer Support Agent', kind: 'product' },
      { name: 'Product discovery assistant', kind: 'custom' },
      { name: 'Order inquiry assistant', kind: 'custom' },
      { name: 'Returns information assistant', kind: 'custom' },
      { name: 'Shopping assistance agent', kind: 'custom' },
    ],
    message: {
      customer: 'Which running shoe is best for wide feet?',
      agent:
        'The Stride Wide and Trail Comfort both come in wide fit. Want me to compare them?',
    },
    card: {
      title: 'Product match',
      rows: [
        ['Need', 'Wide fit · running'],
        ['Suggested', 'Stride Wide'],
        ['Next', 'Size guide shared'],
      ],
    },
    workflow: [
      'Shopper question',
      'Catalogue searched',
      'Recommendation',
      'Handoff if needed',
    ],
    integrations: ['Store platform', 'Order system', 'Help-desk'],
    benefits: [
      'Quicker answers for shoppers',
      'Fewer routine tickets',
      'Consistent product information',
    ],
  },
  {
    id: 'education',
    name: 'Education',
    scene: 'course',
    challenges: [
      'Admissions questions spike each intake',
      'Course details scattered across pages',
      'Enrolment steps confuse applicants',
    ],
    agents: [
      { name: 'Admissions inquiry assistant', kind: 'custom' },
      { name: 'Course information agent', kind: 'custom' },
      { name: 'Student support assistant', kind: 'custom' },
      { name: 'Enrolment workflow assistant', kind: 'custom' },
      { name: 'Appointment scheduling agent', kind: 'custom' },
    ],
    message: {
      customer: 'When does the next design course start?',
      agent:
        'The next intake begins in March. Would you like the entry requirements and fees?',
    },
    card: {
      title: 'Course inquiry',
      rows: [
        ['Course', 'UX Design certificate'],
        ['Intake', 'March'],
        ['Next step', 'Advisor call offered'],
      ],
    },
    workflow: [
      'Applicant question',
      'Course info found',
      'Next step offered',
      'Advisor notified',
    ],
    integrations: ['Course catalogue', 'Student CRM', 'Advisor calendars'],
    benefits: [
      'Responsive admissions',
      'Clear enrolment guidance',
      'More time for advisors',
    ],
  },
  {
    id: 'professional-services',
    name: 'Professional Services',
    scene: 'lead',
    challenges: [
      'Discovery calls with poor-fit leads',
      'Slow follow-up after inquiries',
      'Onboarding paperwork by email',
    ],
    agents: [
      { name: 'AI Receptionist', kind: 'product' },
      { name: 'Lead qualification agent', kind: 'custom' },
      { name: 'Consultation booking assistant', kind: 'custom' },
      { name: 'Follow-up automation', kind: 'custom' },
      { name: 'Client onboarding assistant', kind: 'custom' },
    ],
    message: {
      customer: 'Do you help small businesses with tax planning?',
      agent:
        'We do. Could you share your company size so I can suggest a consultation slot?',
    },
    card: {
      title: 'Qualified lead',
      rows: [
        ['Need', 'Tax planning'],
        ['Size', '10–50 staff'],
        ['Consultation', 'Thu · 4:00 PM (proposed)'],
      ],
    },
    workflow: [
      'Inquiry',
      'Qualification questions',
      'Consultation proposed',
      'Follow-up scheduled',
    ],
    integrations: ['CRM', 'Calendar', 'Email'],
    benefits: [
      'Better-fit consultations',
      'Prompt follow-up',
      'Smoother onboarding',
    ],
  },
  {
    id: 'legal',
    name: 'Legal Services',
    scene: 'schedule',
    challenges: [
      'Initial inquiries interrupt fee-earners',
      'Missed calls after hours',
      'Documents collected piecemeal',
    ],
    agents: [
      { name: 'AI Receptionist', kind: 'product' },
      { name: 'Initial inquiry assistant', kind: 'custom' },
      { name: 'Appointment scheduling agent', kind: 'custom' },
      { name: 'Approved service FAQ assistant', kind: 'custom' },
      { name: 'Document collection workflow', kind: 'custom' },
    ],
    message: {
      customer: 'I need help with a tenancy dispute.',
      agent:
        'I can arrange an initial consultation with our property team. What day suits you?',
    },
    card: {
      title: 'Consultation request',
      rows: [
        ['Matter', 'Tenancy dispute'],
        ['Team', 'Property'],
        ['Status', 'Slot proposed'],
      ],
    },
    workflow: [
      'Inquiry',
      'Matter type identified',
      'Consultation booked',
      'Documents requested',
    ],
    integrations: ['Case management', 'Calendar', 'Secure document upload'],
    benefits: [
      'Fewer interruptions',
      'Organised intake',
      'Structured document collection',
    ],
    note: 'The agent handles intake and scheduling only — it does not provide legal advice.',
  },
  {
    id: 'financial',
    name: 'Financial Services',
    scene: 'lead',
    challenges: [
      'High volume of routine account questions',
      'Appointment booking with advisors',
      'Lead triage across products',
    ],
    agents: [
      { name: 'Service FAQ assistant', kind: 'custom' },
      { name: 'Advisor appointment agent', kind: 'custom' },
      { name: 'Lead routing workflow', kind: 'custom' },
      { name: 'Document checklist assistant', kind: 'custom' },
    ],
    message: {
      customer: 'What documents do I need for a mortgage meeting?',
      agent:
        'Usually ID, proof of income and recent statements. Shall I book you with an advisor?',
    },
    card: {
      title: 'Advisor booking',
      rows: [
        ['Topic', 'Mortgage'],
        ['Checklist', 'Sent'],
        ['Meeting', 'Mon · 9:30 (proposed)'],
      ],
    },
    workflow: [
      'Question',
      'Approved answer',
      'Advisor slot proposed',
      'Checklist sent',
    ],
    integrations: ['CRM', 'Advisor calendars', 'Secure messaging'],
    benefits: [
      'Consistent approved answers',
      'Better-prepared meetings',
      'Faster lead routing',
    ],
    note: 'Information only from approved content — the agent does not give personalised financial advice.',
  },
  {
    id: 'travel',
    name: 'Travel & Hospitality',
    scene: 'ticket',
    challenges: [
      'Guests ask the same pre-arrival questions',
      'Booking changes by email',
      'Requests across time zones',
    ],
    agents: [
      { name: 'AI Customer Support Agent', kind: 'product' },
      { name: 'Booking inquiry assistant', kind: 'custom' },
      { name: 'Guest FAQ assistant', kind: 'custom' },
      { name: 'Itinerary change workflow', kind: 'custom' },
    ],
    message: {
      customer: 'What time is check-in, and is parking available?',
      agent:
        'Check-in is from 3 PM and on-site parking can be reserved. Shall I add it to your booking?',
    },
    card: {
      title: 'Guest request',
      rows: [
        ['Booking', '2 nights'],
        ['Request', 'Parking'],
        ['Status', 'Sent to front desk'],
      ],
    },
    workflow: [
      'Guest message',
      'Booking found',
      'Answer + upsell',
      'Front desk notified',
    ],
    integrations: ['Booking system', 'Messaging', 'Property management'],
    benefits: [
      'Answers in any time zone',
      'Fewer routine emails',
      'Organised guest requests',
    ],
  },
  {
    id: 'home-services',
    name: 'Home & Field Services',
    scene: 'appointment',
    challenges: [
      'Calls missed while on jobs',
      'Quotes and bookings by phone',
      'Technician schedules change daily',
    ],
    agents: [
      { name: 'AI Receptionist', kind: 'product' },
      { name: 'Job booking assistant', kind: 'custom' },
      { name: 'Quote request intake', kind: 'custom' },
      { name: 'Appointment reminder workflow', kind: 'custom' },
    ],
    message: {
      customer: 'My boiler stopped working — can someone come tomorrow?',
      agent:
        'I can book a visit. Is morning or afternoon better, and what’s the postcode?',
    },
    card: {
      title: 'Job request',
      rows: [
        ['Job', 'Boiler repair'],
        ['Window', 'Tomorrow · AM'],
        ['Status', 'Awaiting dispatcher'],
      ],
    },
    workflow: [
      'Call',
      'Job details captured',
      'Slot proposed',
      'Dispatcher notified',
    ],
    integrations: ['Job management', 'Calendar', 'SMS'],
    benefits: [
      'Fewer missed jobs',
      'Complete job details',
      'Less time on the phone',
    ],
  },
  {
    id: 'logistics',
    name: 'Logistics',
    scene: 'shipment',
    challenges: [
      '“Where is my shipment?” calls',
      'Paperwork chased by email',
      'Internal handoffs between teams',
    ],
    agents: [
      { name: 'AI Customer Support Agent', kind: 'product' },
      { name: 'Shipment inquiry assistant', kind: 'custom' },
      { name: 'Delivery status assistant (integrated)', kind: 'custom' },
      { name: 'Document collection assistant', kind: 'custom' },
      { name: 'Internal operations workflow agent', kind: 'custom' },
    ],
    message: {
      customer: 'Where is shipment 48213?',
      agent:
        'With a tracking integration I can check live status — otherwise I’ll route this to the operations team.',
    },
    card: {
      title: 'Shipment inquiry',
      rows: [
        ['Reference', '48213'],
        ['Source', 'Tracking system (integration)'],
        ['Fallback', 'Ops team'],
      ],
    },
    workflow: [
      'Customer asks',
      'Reference captured',
      'Tracking lookup*',
      'Answer or handoff',
    ],
    integrations: ['Tracking / TMS API', 'Help-desk', 'Document storage'],
    benefits: [
      'Fewer status calls',
      'Faster document collection',
      'Clear internal routing',
    ],
  },
  {
    id: 'recruitment',
    name: 'Recruitment & HR',
    scene: 'schedule',
    challenges: [
      'Candidate questions on repeat',
      'Interview scheduling across calendars',
      'Slow candidate updates',
    ],
    agents: [
      { name: 'Candidate FAQ agent', kind: 'custom' },
      { name: 'Initial application assistant', kind: 'custom' },
      { name: 'Interview scheduling agent', kind: 'custom' },
      { name: 'Candidate communication workflow', kind: 'custom' },
    ],
    message: {
      customer: 'Is the analyst role open to remote applicants?',
      agent:
        'It’s hybrid, two days in the office. Would you like to start your application?',
    },
    card: {
      title: 'Interview scheduling',
      rows: [
        ['Role', 'Analyst'],
        ['Stage', 'First interview'],
        ['Slot', 'Wed · 1:00 PM (proposed)'],
      ],
    },
    workflow: [
      'Candidate question',
      'Role info shared',
      'Interview proposed',
      'Recruiter updated',
    ],
    integrations: ['ATS', 'Calendars', 'Email'],
    benefits: [
      'Responsive candidate experience',
      'Less scheduling effort',
      'Consistent communication',
    ],
  },
  {
    id: 'agencies',
    name: 'Agencies',
    scene: 'lead',
    challenges: [
      'Brief intake by email ping-pong',
      'Leads with unclear scope',
      'Client updates take time',
    ],
    agents: [
      { name: 'Brief intake assistant', kind: 'custom' },
      { name: 'Lead qualification agent', kind: 'custom' },
      { name: 'Client update workflow', kind: 'custom' },
    ],
    message: {
      customer: 'We need a new website and social campaign.',
      agent:
        'Happy to help. What’s your timeline, and do you have brand guidelines already?',
    },
    card: {
      title: 'Project brief',
      rows: [
        ['Scope', 'Website + social'],
        ['Timeline', '8 weeks'],
        ['Next', 'Discovery call proposed'],
      ],
    },
    workflow: [
      'Inquiry',
      'Brief questions',
      'Scope summarised',
      'Account lead notified',
    ],
    integrations: ['CRM', 'Project management', 'Calendar'],
    benefits: [
      'Structured briefs',
      'Better-qualified leads',
      'Faster proposals',
    ],
  },
  {
    id: 'saas',
    name: 'SaaS & Technology',
    scene: 'ticket',
    challenges: [
      'How-to questions flood support',
      'Trial users stuck at setup',
      'Bug reports missing detail',
    ],
    agents: [
      { name: 'AI Customer Support Agent', kind: 'product' },
      { name: 'Onboarding assistant', kind: 'custom' },
      { name: 'Docs knowledge assistant', kind: 'custom' },
      { name: 'Bug report triage workflow', kind: 'custom' },
    ],
    message: {
      customer: 'How do I invite teammates to my workspace?',
      agent:
        'Go to Settings → Members → Invite. Want me to send the step-by-step guide?',
    },
    card: {
      title: 'Support request',
      rows: [
        ['Category', 'How-to'],
        ['Source', 'Help docs (approved)'],
        ['Status', 'Answered'],
      ],
    },
    workflow: [
      'Question',
      'Docs searched',
      'Answer given',
      'Ticket if unresolved',
    ],
    integrations: ['Help-desk', 'Docs / knowledge base', 'Product analytics'],
    benefits: [
      'Faster self-service',
      'Better bug reports',
      'Smoother onboarding',
    ],
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing & Operations',
    scene: 'knowledge',
    challenges: [
      'Procedures buried in documents',
      'Maintenance requests by word of mouth',
      'Supplier queries on repeat',
    ],
    agents: [
      { name: 'Internal knowledge assistant', kind: 'custom' },
      { name: 'Maintenance request routing', kind: 'custom' },
      { name: 'Document retrieval assistant', kind: 'custom' },
      { name: 'Supplier inquiry assistant', kind: 'custom' },
      { name: 'Operational workflow agent', kind: 'custom' },
    ],
    message: {
      customer: 'What’s the changeover procedure for line 3?',
      agent:
        'Here’s the approved procedure (rev. 7). Shall I log a maintenance check too?',
    },
    card: {
      title: 'Knowledge lookup',
      rows: [
        ['Document', 'Line 3 changeover · rev 7'],
        ['Access', 'Internal only'],
        ['Task', 'Maintenance check routed'],
      ],
    },
    workflow: [
      'Staff question',
      'Approved docs searched',
      'Answer + source',
      'Task routed',
    ],
    integrations: ['Document store', 'Maintenance system', 'Internal chat'],
    benefits: [
      'Faster access to procedures',
      'Tracked maintenance requests',
      'Less time searching',
    ],
  },
  {
    id: 'automotive',
    name: 'Automotive',
    scene: 'appointment',
    challenges: [
      'Service bookings by phone',
      'Test-drive requests after hours',
      'Status calls during repairs',
    ],
    agents: [
      { name: 'AI Receptionist', kind: 'product' },
      { name: 'Service booking assistant', kind: 'custom' },
      { name: 'Test-drive scheduling agent', kind: 'custom' },
      { name: 'Repair status workflow', kind: 'custom' },
    ],
    message: {
      customer: 'I’d like to book a service for my car next Friday.',
      agent: 'Friday has 8:30 and 1:00 available. What’s the make and model?',
    },
    card: {
      title: 'Service booking',
      rows: [
        ['Service', 'Annual service'],
        ['Slot', 'Fri · 8:30 (proposed)'],
        ['Status', 'Awaiting confirmation'],
      ],
    },
    workflow: ['Call', 'Vehicle details', 'Slot proposed', 'Confirmation sent'],
    integrations: ['Dealer management system', 'Calendar', 'SMS'],
    benefits: [
      'Organised service bookings',
      'After-hours requests captured',
      'Fewer status calls',
    ],
  },
  {
    id: 'fitness',
    name: 'Fitness & Wellness',
    scene: 'schedule',
    challenges: [
      'Class questions and bookings by message',
      'Membership queries',
      'No-shows for sessions',
    ],
    agents: [
      { name: 'Class booking assistant', kind: 'custom' },
      { name: 'Membership FAQ agent', kind: 'custom' },
      { name: 'Session reminder workflow', kind: 'custom' },
    ],
    message: {
      customer: 'Is there space in Saturday’s yoga class?',
      agent:
        'Yes, 4 spots left in the 9 AM class. Shall I reserve one for you?',
    },
    card: {
      title: 'Class booking',
      rows: [
        ['Class', 'Yoga · Sat 9:00'],
        ['Spots', '4 left'],
        ['Status', 'Reserved (pending)'],
      ],
    },
    workflow: [
      'Message',
      'Availability checked',
      'Spot reserved',
      'Reminder queued',
    ],
    integrations: ['Booking platform', 'Membership system', 'WhatsApp / SMS'],
    benefits: [
      'Easy class booking',
      'Fewer routine messages',
      'Timely reminders',
    ],
  },
  {
    id: 'beauty',
    name: 'Beauty & Salons',
    scene: 'appointment',
    challenges: [
      'Phones ring mid-appointment',
      'Booking changes by message',
      'Price and service questions',
    ],
    agents: [
      { name: 'AI Receptionist', kind: 'product' },
      { name: 'Booking assistant', kind: 'custom' },
      { name: 'Service & price FAQ agent', kind: 'custom' },
      { name: 'Appointment reminder workflow', kind: 'custom' },
    ],
    message: {
      customer: 'Can I book a cut and colour with Maya on Saturday?',
      agent: 'Maya has 11:00 and 3:30 free on Saturday. Which would you like?',
    },
    card: {
      title: 'Appointment',
      rows: [
        ['Service', 'Cut & colour'],
        ['Stylist', 'Maya'],
        ['Slot', 'Sat · 11:00 (proposed)'],
      ],
    },
    workflow: [
      'Call or message',
      'Service + stylist',
      'Slot proposed',
      'Reminder queued',
    ],
    integrations: ['Salon booking system', 'Calendar', 'WhatsApp / SMS'],
    benefits: [
      'Fewer interruptions',
      'Organised bookings',
      'Consistent service info',
    ],
  },
  {
    id: 'insurance',
    name: 'Insurance',
    scene: 'ticket',
    challenges: [
      'Policy questions at volume',
      'Claims intake by phone',
      'Documents chased manually',
    ],
    agents: [
      { name: 'Policy FAQ assistant', kind: 'custom' },
      { name: 'Claims intake workflow', kind: 'custom' },
      { name: 'Document collection assistant', kind: 'custom' },
      { name: 'Agent routing workflow', kind: 'custom' },
    ],
    message: {
      customer: 'How do I start a claim for water damage?',
      agent:
        'I can open a claim request and list the photos and documents we’ll need. Shall I begin?',
    },
    card: {
      title: 'Claim intake',
      rows: [
        ['Type', 'Water damage'],
        ['Documents', 'Checklist sent'],
        ['Status', 'Routed to claims team'],
      ],
    },
    workflow: [
      'Customer asks',
      'Claim details captured',
      'Checklist sent',
      'Claims team notified',
    ],
    integrations: ['Policy system', 'Claims platform', 'Secure upload'],
    benefits: [
      'Structured claim intake',
      'Fewer routine calls',
      'Complete documentation',
    ],
    note: 'The agent collects information and routes it — coverage decisions stay with your team.',
  },
  {
    id: 'other',
    name: 'Other Industries',
    scene: 'knowledge',
    challenges: [
      'A workflow your team repeats every day',
      'Questions that need the same answers',
      'Data moved between systems by hand',
    ],
    agents: [
      { name: 'Custom AI agent', kind: 'custom' },
      { name: 'Workflow automation', kind: 'custom' },
      { name: 'Internal knowledge assistant', kind: 'custom' },
    ],
    message: {
      customer: 'We copy order details from email into three systems.',
      agent:
        'That’s a strong candidate for automation. Which systems are involved?',
    },
    card: {
      title: 'Automation idea',
      rows: [
        ['Input', 'Email requests'],
        ['Systems', '3 to update'],
        ['Next', 'Discovery conversation'],
      ],
    },
    workflow: [
      'Repeated task',
      'Workflow mapped',
      'Agent designed',
      'Systems connected',
    ],
    integrations: ['Your existing APIs', 'Databases', 'Messaging'],
    benefits: [
      'Less manual copying',
      'Fewer errors from re-keying',
      'Time back for your team',
    ],
  },
];

/* ------------------------------------------------------------------ builder */

export const builder = {
  title: ['If your team repeats it,', 'there may be a way to automate it.'],
  copy: 'Tell us what your business does, where the bottlenecks are, and which systems you use. We’ll help explore the right AI workflow.',
  goals: [
    { id: 'communication', label: 'Customer communication' },
    { id: 'sales', label: 'Sales & lead qualification' },
    { id: 'scheduling', label: 'Scheduling' },
    { id: 'orders', label: 'Order management' },
    { id: 'support', label: 'Customer support' },
    { id: 'operations', label: 'Internal operations' },
    { id: 'documents', label: 'Document processing' },
    { id: 'reporting', label: 'Reporting' },
    { id: 'other', label: 'Other' },
  ],
  channels: [
    { id: 'website', label: 'Website' },
    { id: 'whatsapp', label: 'WhatsApp' },
    { id: 'phone', label: 'Phone' },
    { id: 'email', label: 'Email' },
    { id: 'dashboard', label: 'Internal dashboard' },
    { id: 'multi', label: 'Multiple channels' },
    { id: 'unsure', label: 'Not sure yet' },
  ],
  systems: [
    { id: 'crm', label: 'CRM' },
    { id: 'calendar', label: 'Calendar' },
    { id: 'ecommerce', label: 'E-commerce platform' },
    { id: 'messaging', label: 'Messaging platform' },
    { id: 'database', label: 'Internal database' },
    { id: 'custom', label: 'Custom software' },
    { id: 'unsure', label: 'Not sure yet' },
  ],
  /** Which featured product is the natural starting point for a goal, if any. */
  startingPoint: {
    communication: 'BSi AI Receptionist or AI Customer Support Agent',
    scheduling: 'BSi AI Receptionist',
    orders: 'BSi WhatsApp Order Agent',
    support: 'BSi AI Customer Support Agent',
    sales: 'BSi AI Customer Support Agent (lead qualification)',
  } as Record<string, string>,
};

/* ------------------------------------------------------------------ process, integrations, why, compare, faq */

export const processSteps = [
  {
    number: '01',
    title: 'Understand',
    text: 'Identify the business problem, user needs and current workflow.',
  },
  {
    number: '02',
    title: 'Design',
    text: 'Define the agent’s role, boundaries, knowledge and interaction flow.',
  },
  {
    number: '03',
    title: 'Connect',
    text: 'Identify the APIs, channels, databases and systems required.',
  },
  {
    number: '04',
    title: 'Build',
    text: 'Develop the agent and its workflows.',
  },
  {
    number: '05',
    title: 'Test',
    text: 'Evaluate responses, edge cases, handoffs, data handling and integrations.',
  },
  {
    number: '06',
    title: 'Deploy',
    text: 'Release with appropriate monitoring and operational controls.',
  },
  {
    number: '07',
    title: 'Improve',
    text: 'Refine the workflow based on real usage and feedback.',
  },
];

export const integrationCategories = [
  'Messaging platforms',
  'Calendars',
  'CRM systems',
  'E-commerce platforms',
  'Databases',
  'Booking systems',
  'Email services',
  'Internal software',
  'APIs',
  'Reporting tools',
];
export const integrationFlow = [
  'Customer inquiry',
  'AI agent',
  'CRM',
  'Calendar',
  'Confirmation',
];

export const whyBsi = [
  {
    title: 'Business-first problem solving',
    text: 'We start with the workflow and the outcome, not the model.',
  },
  {
    title: 'Custom workflow design',
    text: 'Agents follow your rules, tone and processes.',
  },
  {
    title: 'Fits your existing systems',
    text: 'Integrations are designed around the tools you already use.',
  },
  {
    title: 'Human handoff',
    text: 'Clear routes to a person when a conversation needs one.',
  },
  {
    title: 'Clear boundaries',
    text: 'Defined scope for what the agent can and cannot do.',
  },
  {
    title: 'Structured testing',
    text: 'Edge cases, handoffs and data handling checked before launch.',
  },
  {
    title: 'Full custom development',
    text: 'Interfaces, dashboards and integrations built by one team.',
  },
  {
    title: 'Continuous improvement',
    text: 'Refinement from real usage, where included in the engagement.',
  },
];

export const comparison = [
  {
    name: 'AI Receptionist',
    purpose: 'Phone communication and configured appointment workflows',
    channel: 'Phone',
  },
  {
    name: 'WhatsApp Order Agent',
    purpose: 'Restaurant messaging and order collection',
    channel: 'WhatsApp',
  },
  {
    name: 'AI Customer Support Agent',
    purpose: 'Customer questions, information retrieval and support routing',
    channel: 'Website chat, messaging',
  },
  {
    name: 'Custom AI Agents',
    purpose: 'Business-specific workflows across industries',
    channel: 'Any supported channel',
  },
];

export const productsFaq = [
  {
    q: 'What AI products does BSi Innovation offer?',
    a: 'Three featured products — the BSi AI Receptionist, the BSi WhatsApp Order Agent and the BSi AI Customer Support Agent — each configured for the business using it. We also design and build custom AI agents and automations.',
  },
  {
    q: 'How does an AI Receptionist work?',
    a: 'It answers calls, works out what the caller needs, and follows the workflows configured for your business — for example answering common questions, proposing appointment times from a connected calendar, sending confirmations and creating a summary for your team.',
  },
  {
    q: 'Can an AI agent handle WhatsApp restaurant orders?',
    a: 'Yes. The WhatsApp Order Agent answers menu questions, collects items and details, confirms the order and passes it to your staff or a configured workflow. It requires the WhatsApp Business Platform; POS or payment connections are only available where they are built into the project.',
  },
  {
    q: 'Can an AI customer support agent use our business information?',
    a: 'Yes — it responds from information you approve, such as FAQs, policies and product details. Access to other systems (orders, accounts) requires an integration agreed during the project.',
  },
  {
    q: 'Can you build an AI agent for my industry?',
    a: 'Very likely. The industry explorer shows examples, but most agents are designed around a specific workflow. We start by understanding the problem, the data available and the systems involved.',
  },
  {
    q: 'Can you customise an existing AI product?',
    a: 'Yes. Tone, questions, rules, escalation paths, channels and integrations are configured per business, and further custom features can be added.',
  },
  {
    q: 'Can an AI agent connect to our CRM or calendar?',
    a: 'Often, yes — if the system offers an API or supported integration and the right permissions. Integration availability depends on your existing systems and project requirements.',
  },
  {
    q: 'Can the agent hand conversations over to a human?',
    a: 'Yes, when the workflow is configured for it — for example by routing the conversation to a team inbox, notifying staff, or collecting details for a call back.',
  },
  {
    q: 'Do you provide custom AI automation?',
    a: 'Yes. Beyond conversational agents, we build automations for tasks such as document processing, data routing, follow-ups and internal operations.',
  },
  {
    q: 'How do I request a demo?',
    a: 'Use “Request a Demo” or the project inquiry form and tell us which product interests you. We’ll follow up to arrange a walkthrough relevant to your business.',
  },
  {
    q: 'How much does a custom AI agent cost?',
    a: 'It depends on scope, channels, integrations, complexity and support requirements. Share your requirements and we’ll prepare an estimate after understanding them.',
  },
  {
    q: 'How long does development take?',
    a: 'It varies with the workflow, integrations and testing needed. Configuring a featured product is usually quicker than a fully custom build; we agree a timeline once scope is clear.',
  },
  {
    q: 'What happens if the agent cannot answer a question?',
    a: 'It follows the fallback you define — typically saying so honestly, collecting the customer’s details and handing the conversation to a person rather than guessing.',
  },
];
