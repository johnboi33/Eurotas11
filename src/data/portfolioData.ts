export const SERVICE_OPTIONS = [
  'AI-Built Application Troubleshooting',
  'Supabase Database Integration',
  'Authentication and Google Sign-in',
  'Commodity Operations Automation',
  'SaaS MVP Development',
  'Other',
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  badgeLabel?: string;
  iconName: 'database-zap' | 'workflow' | 'layers';
  shortSummary: string;
  description: string;
  extendedNote: string;
  capabilities: string[];
  ctaLabel: string;
  preselectedService: ServiceOption;
  isPrimary?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-troubleshooting',
    number: '01',
    title: 'AI-Built Application Troubleshooting',
    badgeLabel: 'Primary Service',
    iconName: 'database-zap',
    shortSummary:
      'Resolving Supabase connections, authentication failures, Google sign-in issues, and backend bugs in Lovable and Base44 apps.',
    description:
      'I help developers and SaaS founders fix technical problems in applications built with Lovable, Base44, and other AI-powered development platforms. If your application is unable to connect to Supabase, users cannot log in, Google authentication is failing, or your backend is not working properly, I help identify and resolve the issue.',
    extendedNote:
      'Ideal when an AI-generated prototype works visually in preview but breaks on real user sign-up, Row Level Security rules, OAuth redirects, or database queries.',
    capabilities: [
      'Supabase database connection and integration.',
      'Supabase authentication setup and troubleshooting.',
      'Google OAuth and Google sign-in configuration.',
      'Login, signup, and password-reset troubleshooting.',
      'Database and backend integration debugging.',
      'Row Level Security configuration and database access-control improvements.',
      'Basic application security configuration.',
    ],
    ctaLabel: 'Fix My Application',
    preselectedService: 'AI-Built Application Troubleshooting',
    isPrimary: true,
  },
  {
    id: 'commodity-automation',
    number: '02',
    title: 'Agricultural Commodity Operations Automation',
    badgeLabel: 'Specialized Service',
    iconName: 'workflow',
    shortSummary:
      'Targeted workflow automation for agricultural commodity sourcing, supplier coordination, and procurement tracking.',
    description:
      'I build targeted automation workflows for agricultural commodity businesses, helping them organize supplier information, coordinate procurement activities, and reduce repetitive operational work. My focus is on automation around commodity sourcing, procurement, and operational coordination.',
    extendedNote:
      'Built specifically around agricultural commodity workflows so teams spend less time copying supplier spreadsheets and chasing manual procurement updates.',
    capabilities: [
      'Supplier sourcing and procurement workflow automation.',
      'Supplier information collection and organization.',
      'Supplier record updates and notifications.',
      'Procurement tracking and follow-up workflows.',
      'Connecting operational records across business applications.',
    ],
    ctaLabel: 'Discuss an Automation Project',
    preselectedService: 'Commodity Operations Automation',
  },
  {
    id: 'saas-mvp',
    number: '03',
    title: 'SaaS MVP Development',
    badgeLabel: 'Supporting Service',
    iconName: 'layers',
    shortSummary:
      'Turning early-stage SaaS concepts into working, testable applications with properly wired databases and authentication.',
    description:
      'I help early-stage SaaS founders turn their ideas into functional applications using modern AI-powered development platforms and backend tools. From application setup to database integration and authentication, I help founders develop an MVP that can be tested with potential users.',
    extendedNote:
      'A practical build path for founders who want a working product ready for real user testing without over-engineering.',
    capabilities: [
      'MVP development using Lovable, Base44, and similar platforms.',
      'Supabase database integration.',
      'Authentication and Google sign-in configuration.',
      'Backend functionality and API integration.',
      'Basic application security configuration.',
      'Deployment and integration troubleshooting.',
    ],
    ctaLabel: 'Discuss My MVP',
    preselectedService: 'SaaS MVP Development',
  },
];

export interface TechnologyItem {
  name: string;
  domain: string;
  logoPath: string;
}

export const TECHNOLOGIES: TechnologyItem[] = [
  {name: 'Lovable', domain: 'AI App Platform', logoPath: '/images/tech/lovable.svg'},
  {name: 'Base44', domain: 'AI App Platform', logoPath: '/images/tech/base44.png'},
  {name: 'Supabase', domain: 'Database & Auth', logoPath: '/images/tech/supabase.svg'},
  {name: 'JavaScript', domain: 'Language', logoPath: '/images/tech/javascript.svg'},
  {name: 'TypeScript', domain: 'Language', logoPath: '/images/tech/typescript.svg'},
  {name: 'Node.js', domain: 'Runtime', logoPath: '/images/tech/nodejs.svg'},
  {name: 'Express.js', domain: 'Backend Framework', logoPath: '/images/tech/express.svg'},
  {name: 'SQL', domain: 'Relational Queries', logoPath: '/images/tech/sql.svg'},
  {name: 'n8n', domain: 'Workflow Automation', logoPath: '/images/tech/n8n.svg'},
  {name: 'Make', domain: 'Workflow Automation', logoPath: '/images/tech/make.svg'},
];

export interface TechCategory {
  id: string;
  title: string;
  focusAreas: string[];
  techNames: string[];
}

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: 'backend',
    title: 'Backend Development',
    focusAreas: [
      'API integration & server configuration',
      'Backend functionality & query execution',
    ],
    techNames: ['Node.js', 'Express.js', 'TypeScript', 'JavaScript'],
  },
  {
    id: 'database-auth',
    title: 'Database & Authentication',
    focusAreas: [
      'Database integration & SQL records',
      'Authentication troubleshooting & Row Level Security',
    ],
    techNames: ['Supabase', 'SQL'],
  },
  {
    id: 'ai-debugging',
    title: 'AI-Built Application Debugging',
    focusAreas: [
      'Application integration troubleshooting',
      'Login, Google sign-in & backend fixes',
    ],
    techNames: ['Lovable', 'Base44'],
  },
  {
    id: 'automation-ops',
    title: 'Automation & Operations',
    focusAreas: [
      'Supplier sourcing & procurement workflows',
      'Commodity operations coordination',
    ],
    techNames: ['n8n', 'Make'],
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  status: string;
  /**
   * Optional path or URL to an actual project screenshot.
   * Keep null until an authentic screenshot is available.
   */
  screenshotUrl: string | null;
  screenshotAlt?: string;
  /**
   * Optional live project or repository URL.
   * "View Project" button renders only when a real URL is provided.
   */
  liveUrl: string | null;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'supabase-integration-auth',
    title: 'Supabase Integration & Authentication',
    category: 'Application Troubleshooting | Backend Integration',
    description:
      'A practical development project focused on connecting AI-built applications to Supabase and resolving authentication issues. The work demonstrates database integration, authentication configuration, Google sign-in setup, and backend troubleshooting.',
    technologies: ['Lovable', 'Supabase', 'JavaScript', 'TypeScript'],
    status: 'Development Work',
    screenshotUrl: null,
    liveUrl: null,
  },
  {
    id: 'commodity-operations-platform',
    title: 'Commodity Operations Platform',
    category: 'Agricultural Technology | Backend Development',
    description:
      'A developing platform designed to organize agricultural commodity operations records, including suppliers, commodity intake, quality grades, warehouse stock, dispatch, and deliveries. The project focuses on reliable operational records and traceability across the commodity supply chain.',
    technologies: ['TypeScript', 'Node.js', 'Express', 'SQL'],
    status: 'In Development',
    screenshotUrl: null,
    liveUrl: null,
  },
  {
    id: 'procurement-sourcing-automation',
    title: 'Procurement & Supplier Sourcing Automation',
    category: 'Agricultural Operations | Workflow Automation',
    description:
      'An automation project focused on organizing supplier information, supporting procurement coordination, and reducing repetitive work in agricultural commodity operations.',
    technologies: ['n8n', 'Make', 'APIs', 'Webhooks'],
    status: 'Development Project',
    screenshotUrl: null,
    liveUrl: null,
  },
];

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  iconName: 'search' | 'wrench' | 'check-circle';
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Understand the Problem',
    description:
      'I review the requirements, understand the issue, and identify what the application or workflow needs to accomplish.',
    iconName: 'search',
  },
  {
    stepNumber: '02',
    title: 'Build or Troubleshoot',
    description:
      'I investigate the technical problem, configure the necessary integrations, and implement the appropriate solution.',
    iconName: 'wrench',
  },
  {
    stepNumber: '03',
    title: 'Test and Deliver',
    description:
      'I test the solution, verify the relevant functionality, and provide a clear explanation of the work completed.',
    iconName: 'check-circle',
  },
];

export const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Services', href: '#services'},
  {label: 'Projects', href: '#projects'},
  {label: 'Contact', href: '#contact'},
] as const;
