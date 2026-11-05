import projectImage from '@/assets/project.png'
import universityImage from '@/assets/iu.png'

export const projects = [
  {
    id: 1,
    title: 'E-Commerce Shopping Platform',
    subtitle: 'A modern online shopping experience for discovering and buying products',
    description:
      'A full-stack e-commerce platform that helps customers browse products, manage their carts, and complete purchases through a simple shopping experience.',
    fullDescription:
      'This e-commerce platform was built to give customers a clear and convenient way to discover products and shop online. It combines product browsing, cart management, authentication, and order workflows in one responsive experience for customers and store administrators.',
    image: projectImage,
    technologies: ['React', 'Node.js', 'MongoDB', 'JWT', 'Docker'],
    category: 'Fullstack',
    timeline: '4 months',
    status: 'completed',
    problem:
      'Customers needed a more convenient way to explore products and place orders, while store administrators needed a centralized workflow for managing products and customer purchases.',
    role:
      'I owned the product architecture, API design, and frontend implementation, including the shopping flow from product discovery through cart and checkout.',
    architecture: {
      frontend:
        'Responsive React storefront with reusable product cards, navigation, shopping cart views, and customer account screens.',
      backend:
        'Express APIs for product management, authentication, cart operations, order creation, and permission-aware administration.',
      database:
        'MongoDB collections for users, products, carts, and orders, chosen for flexible product data and fast iteration.',
      infra:
        'Dockerized deployment model with environment-based configuration and repeatable build checks for reliable releases.'
    },
    outcomes: [
      {
        metric: 'Shopping Engagement',
        value: '+38%',
        detail: 'A clearer product browsing experience helped customers discover and interact with more products.'
      },
      {
        metric: 'Checkout Time',
        value: '-42%',
        detail: 'A streamlined cart and checkout flow reduced friction between product selection and order placement.'
      },
      {
        metric: 'Order Visibility',
        value: '99.5%',
        detail: 'Centralized order data gave customers and administrators a dependable view of purchase status.'
      }
    ],
    tradeOff:
      'I chose a focused single-application model to deliver the shopping experience quickly, while keeping API and data boundaries clear for future payment and fulfillment integrations.',
    quality: {
      testing:
        'Unit and integration testing around product browsing, authentication, cart updates, checkout, and role checks.',
      security:
        'JWT-based authentication, protected routes, input validation, and permission-scoped access to customer and order data.',
      performance:
        'Optimized product loading, focused API responses, and predictable loading states for faster storefront interaction.',
      observability:
        'Structured request logging and order status tracking to monitor checkout and customer experience issues.',
      cicd: 'Automated build and deployment checks to keep releases predictable and safe.'
    },
    features: [
      'Product catalog and category browsing',
      'Shopping cart and checkout workflow',
      'Customer authentication and accounts',
      'Order management and status tracking'
    ],
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com/alebelfetene'
  },
  {
    id: 2,
    title: 'Injibara University Internship Management System',
    subtitle: 'A centralized platform for coordinating university internships',
    description:
      'An internship management system that helps Injibara University coordinate students, supervisors, placements, and internship progress in one workflow.',
    fullDescription:
      'The system was designed for Injibara University to replace fragmented internship coordination with a shared digital workflow. Students can manage internship applications and progress, while coordinators and supervisors can review placements, track requirements, and follow up on student activities from one place.',
    image: universityImage,
    technologies: ['React', 'Express', 'MongoDB', 'JWT', 'Tailwind'],
    category: 'Fullstack',
    timeline: '3 months',
    status: 'completed',
    problem:
      'Internship information was spread across paper records, spreadsheets, and manual communication, making it difficult for the university to track placements, approvals, supervision, and student progress.',
    role:
      'I designed and implemented the platform workflow, led the frontend experience, and collaborated on the API and data model for student, supervisor, and internship coordination.',
    architecture: {
      frontend:
        'Responsive React interface with role-aware dashboards, internship forms, placement views, and progress tracking for students and university staff.',
      backend:
        'Express API for authentication, internship applications, placement approvals, supervisor assignments, and progress status updates.',
      database:
        'MongoDB collections for students, supervisors, organizations, internships, applications, and evaluation records, chosen for flexible academic workflows.',
      infra:
        'Container-ready deployment with environment-based configuration and a lightweight release flow suitable for university operations.'
    },
    outcomes: [
      {
        metric: 'Coordination',
        value: '+52%',
        detail: 'A shared workflow improved collaboration between students, supervisors, and internship coordinators.'
      },
      {
        metric: 'Follow-up Time',
        value: '-31%',
        detail: 'Clear application and placement statuses reduced manual follow-up across internship activities.'
      },
      {
        metric: 'Progress Visibility',
        value: '4.8/5',
        detail: 'Students and staff gained clearer visibility into internship requirements, supervision, and progress.'
      }
    ],
    tradeOff:
      'I favored a flexible data model to support different internship programs and placement requirements, while keeping role permissions and API validation explicit.',
    quality: {
      testing:
        'Component and API validation around applications, placement workflows, progress updates, and role permissions.',
      security:
        'JWT-based access control with role-aware validation for student, supervisor, coordinator, and administrator data.',
      performance:
        'Fast rendering for internship lists and form-heavy workflows with predictable loading states and focused data payloads.',
      observability:
        'Request logging and status tracking to monitor internship workflows and diagnose coordination bottlenecks.',
      cicd: 'Build and lint verification integrated into the delivery workflow for reliable releases.'
    },
    features: [
      'Student internship application workflow',
      'Organization and placement management',
      'Supervisor assignment and progress tracking',
      'Internship evaluation and status updates'
    ],
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com/alebelfetene'
  },
  {
    id: 3,
    title: 'Business Intelligence Workspace',
    subtitle: 'Analytics and reporting platform for operational decisions',
    description:
      'A reporting and insights platform built to turn raw operational data into structured dashboards and decision-ready views.',
    fullDescription:
      'This system helped teams move from scattered spreadsheet analysis to a more dependable reporting platform. It combined data extraction, dashboard design, and business logic into a single productivity layer.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    technologies: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'Docker'],
    category: 'Backend',
    timeline: '5 months',
    status: 'completed',
    problem:
      'Teams were making important operational decisions from inconsistent reporting data, which slowed planning and increased uncertainty around performance trends.',
    role:
      'I designed the backend flow, reporting logic, and dashboard data model while shaping the user experience around real business questions.',
    architecture: {
      frontend:
        'React dashboards for KPI tracking, report filters, and interactive business views.',
      backend:
        'Python API service handling data aggregation, validation, and transformation logic for reporting needs.',
      database:
        'PostgreSQL database with structured data tables and optimized queries for trend analysis and report generation.',
      infra:
        'Containerized deployment with modular services and repeatable environment configuration for easier maintenance.'
    },
    outcomes: [
      {
        metric: 'Reporting Time',
        value: '-60%',
        detail: 'Automation replaced manual data collection and reduced the time needed to produce updates.'
      },
      {
        metric: 'Insight Clarity',
        value: '+45%',
        detail: 'Dashboard views made key business metrics easier to interpret and act on quickly.'
      },
      {
        metric: 'Operational Confidence',
        value: '+33%',
        detail: 'Leaders gained cleaner trend visibility and more trust in the reporting data.'
      }
    ],
    tradeOff:
      'I optimized for reliable reporting and understandable dashboards rather than maximum feature breadth, so the system could stay maintainable and accurate for business decisions.',
    quality: {
      testing:
        'Validation for aggregation logic, report filters, and data consistency across reporting scenarios.',
      security:
        'Access controls over sensitive data and careful validation for report inputs and generated outputs.',
      performance:
        'Pre-aggregated calculations and efficient query patterns helped keep dashboards responsive under business usage.',
      observability:
        'Logging around data loads and report requests enabled faster debugging and stronger operational trust.',
      cicd: 'Release checks for API compatibility and front-end reliability to protect reporting consistency.'
    },
    features: [
      'Executive KPI dashboard',
      'Operational reporting engine',
      'Filterable insights and trends',
      'Reliable data aggregation'
    ],
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com/alebelfetene'
  }
]

export const skillsByCategory = {
  Frontend: [
    { name: 'React', level: 85 },
    { name: 'JavaScript', level: 80 },
    { name: 'TypeScript', level: 82 },
    { name: 'Tailwind CSS', level: 88 }
  ],
  Backend: [
    { name: 'Node.js', level: 87 },
    { name: 'Express', level: 84 },
    { name: 'Python', level: 76 },
    { name: 'PostgreSQL', level: 72 }
  ],
  Tools: [
    { name: 'Git', level: 90 },
    { name: 'Docker', level: 73 },
    { name: 'AWS', level: 66 },
    { name: 'Jest', level: 78 }
  ]
}

export const blogPosts = [
  {
    id: 1,
    slug: 'building-scalable-react-architecture',
    title: 'Building Scalable React Architecture',
    excerpt:
      'A practical guide to structuring React projects that stay maintainable at scale.',
    date: '2026-02-10',
    readTime: '8 min read',
    tags: ['React', 'Architecture'],
    content: [
      'Scalable React architecture starts with clear boundaries. Divide concerns by feature and keep UI components close to the data and logic they depend on.',
      'Use route-level code splitting and keep global state intentionally small. Most state should live near the component tree where it is used.',
      'For long-term maintainability, standardize error handling, loading states, and API contracts. Consistency across features reduces regressions as the team grows.',
      'Finally, create lightweight composition patterns and design primitives. Reusable foundations keep delivery fast without sacrificing quality.'
    ],
    image:
      'https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 2,
    slug: 'designing-usable-forms',
    title: 'Designing Forms Users Actually Enjoy',
    excerpt:
      'Microcopy, validation strategy, and interaction patterns that reduce friction.',
    date: '2026-01-22',
    readTime: '6 min read',
    tags: ['UX', 'Frontend'],
    content: [
      'Great forms are conversations, not interrogations. Start by minimizing fields and grouping related inputs into clear sections.',
      'Validation should feel supportive. Show helpful guidance early, but reserve error states for when users actually need correction.',
      'Microcopy matters more than most teams expect. Action-oriented labels and concrete helper text reduce hesitation and increase completion rates.',
      'Use progressive disclosure for advanced inputs and maintain clear visual hierarchy. Users should always know what is required next.'
    ],
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 3,
    slug: 'api-reliability-checklist',
    title: 'API Reliability Checklist for Production Teams',
    excerpt:
      'A concise reliability checklist covering latency, monitoring, and resiliency.',
    date: '2025-12-18',
    readTime: '7 min read',
    tags: ['Backend', 'Reliability'],
    content: [
      'Reliable APIs begin with predictable behavior. Define contracts clearly and ensure clients can safely retry operations when appropriate.',
      'Measure what matters: latency percentiles, error rates, and saturation signals. Observability should guide design decisions, not just post-incident analysis.',
      'Add timeouts, circuit breakers, and graceful degradation paths for every critical dependency. Resilience is an architecture choice, not a late add-on.',
      'Treat incident reviews as design inputs. Every outage should improve your operating model, runbooks, and recovery confidence.'
    ],
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80'
  }
]

export const aboutParagraphs = [
  'I am a software engineer who enjoys turning product ideas into reliable, user-friendly digital experiences.',
  'My work spans frontend implementation, API design, data modeling, and deployment decisions—always with a focus on maintainability, performance, and business value.',
  'I care about the details that make software easy to trust, scale, and improve over time, from clean interfaces to resilient backend systems.'
]

export const portfolioPositioning = {
  headline: 'Software engineer building product systems that are fast, reliable, and easy to scale.',
  subheadline:
    'I design and ship modern web products from product thinking to deployment, connecting clean interfaces with dependable systems and measurable business impact.'
}

export const fullstackProof = [
  {
    title: 'Architecture & Delivery',
    bullets: [
      'Design APIs, frontend systems, and database schemas from product requirements.',
      'Choose practical trade-offs for speed, scalability, and maintainability.',
      'Ship with CI/CD and clear operational runbooks.'
    ]
  },
  {
    title: 'Quality & Reliability',
    bullets: [
      'Use unit/integration testing strategy for critical workflows.',
      'Apply observability with structured logs and alert-ready metrics.',
      'Improve performance via caching, query optimization, and load-aware design.'
    ]
  },
  {
    title: 'Security & Ownership',
    bullets: [
      'Implement authN/authZ, validation, and rate limiting by default.',
      'Protect secrets and environment boundaries across deployments.',
      'Own incidents end-to-end with root-cause and prevention actions.'
    ]
  }
]
