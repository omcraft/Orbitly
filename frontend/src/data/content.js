export const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Customers', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
];

export const FEATURES = [
  {
    icon: 'pipeline',
    title: 'Pipeline that updates itself',
    description:
      'Deals move stages automatically as reps log calls, emails, and meetings — no manual drag-and-drop required.',
  },
  {
    icon: 'forecast',
    title: 'Forecasting you can defend',
    description:
      'Weighted, stage-based forecasts recalculate in real time so your Friday number matches what actually closes.',
  },
  {
    icon: 'automation',
    title: 'Automation for busywork',
    description:
      'Follow-up sequences, task reminders, and lead routing run in the background so reps spend time selling.',
  },
  {
    icon: 'integration',
    title: 'Connects to your stack',
    description:
      'Native two-way sync with your inbox, calendar, and the marketing and support tools you already use.',
  },
  {
    icon: 'insights',
    title: 'Insights, not just reports',
    description:
      'Deal-health scoring flags stalled opportunities before they slip, with a plain-language reason why.',
  },
  {
    icon: 'security',
    title: 'Built for how teams actually work',
    description:
      'Role-based permissions, audit trails, and granular sharing rules so every team sees only what they need.',
  },
];

export const PRICING = {
  monthly: [
    {
      name: 'Starter',
      tagline: 'For small teams getting organized',
      price: 19,
      featured: false,
      cta: 'Start free trial',
      features: [
        'Up to 5 seats',
        'Contact & deal pipeline',
        'Email sync',
        'Basic reporting',
        'Community support',
      ],
    },
    {
      name: 'Growth',
      tagline: 'For teams ready to scale outreach',
      price: 49,
      featured: true,
      badge: 'Most popular',
      cta: 'Start free trial',
      features: [
        'Up to 25 seats',
        'Everything in Starter',
        'Workflow automation',
        'Forecasting & deal scoring',
        'Priority support',
      ],
    },
    {
      name: 'Enterprise',
      tagline: 'For organizations with complex needs',
      price: null,
      featured: false,
      cta: 'Talk to sales',
      features: [
        'Unlimited seats',
        'Everything in Growth',
        'SSO & advanced permissions',
        'Dedicated success manager',
        'Custom SLAs & onboarding',
      ],
    },
  ],
  annual: [
    {
      name: 'Starter',
      tagline: 'For small teams getting organized',
      price: 15,
      featured: false,
      cta: 'Start free trial',
      features: [
        'Up to 5 seats',
        'Contact & deal pipeline',
        'Email sync',
        'Basic reporting',
        'Community support',
      ],
    },
    {
      name: 'Growth',
      tagline: 'For teams ready to scale outreach',
      price: 39,
      featured: true,
      badge: 'Most popular',
      cta: 'Start free trial',
      features: [
        'Up to 25 seats',
        'Everything in Starter',
        'Workflow automation',
        'Forecasting & deal scoring',
        'Priority support',
      ],
    },
    {
      name: 'Enterprise',
      tagline: 'For organizations with complex needs',
      price: null,
      featured: false,
      cta: 'Talk to sales',
      features: [
        'Unlimited seats',
        'Everything in Growth',
        'SSO & advanced permissions',
        'Dedicated success manager',
        'Custom SLAs & onboarding',
      ],
    },
  ],
};

export const TESTIMONIALS = [
  {
    quote:
      'We replaced two spreadsheets and a chat channel with Orbitly. Our forecast accuracy went from a guess to something finance actually trusts.',
    name: 'Priya Nair',
    role: 'VP Sales, Fintrail',
  },
  {
    quote:
      'The automation alone paid for itself in the first month. Reps stopped losing leads between "meeting booked" and "meeting held."',
    name: 'Daniel Osei',
    role: 'RevOps Lead, Marrow Health',
  },
  {
    quote:
      'Rollout took an afternoon, not a quarter. Our team was logging deals in Orbitly the same day we imported the old CRM.',
    name: 'Lena Kowalski',
    role: 'Sales Director, Northbeam',
  },
];

export const FAQS = [
  {
    question: 'Can I import data from my current CRM?',
    answer:
      'Yes. Orbitly imports contacts, companies, and deal history from CSV exports or directly from Salesforce, HubSpot, and Pipedrive, with field mapping handled for you during onboarding.',
  },
  {
    question: 'Is there a free trial, and do I need a credit card?',
    answer:
      'Every plan includes a 14-day free trial with full feature access. No credit card is required to start — you\'ll only be asked for billing details if you choose to continue after the trial.',
  },
  {
    question: 'How does billing work for Growth and Enterprise plans?',
    answer:
      'Growth is billed per seat, monthly or annually, with the annual plan saving roughly 20%. Enterprise pricing is usage- and seat-based and is scoped with our sales team based on your rollout.',
  },
  {
    question: 'What support is included?',
    answer:
      'Starter includes community and email support. Growth adds priority live chat with sub-4-hour response times. Enterprise includes a named success manager and custom onboarding.',
  },
  {
    question: 'Can I cancel or change plans at any time?',
    answer:
      'You can upgrade, downgrade, or cancel from your billing settings at any time. Downgrades and cancellations take effect at the end of your current billing cycle, with no penalty.',
  },
];

export const COUNTRIES = [
  'India',
  'United States',
  'United Kingdom',
  'Germany',
  'Canada',
  'Australia',
  'Singapore',
  'United Arab Emirates',
  'Other',
];

export const INDUSTRIES = [
  'Technology / SaaS',
  'Financial Services',
  'Healthcare',
  'Retail / E-commerce',
  'Manufacturing',
  'Education',
  'Real Estate',
  'Other',
];

export const COMPANY_SIZES = ['1-10', '11-50', '51-200', '201-500', '500+'];
