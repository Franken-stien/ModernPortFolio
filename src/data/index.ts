import type { Experience, Project, Achievement, Testimonial, ContactInfo, NavItem } from '@/types';

export const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const experiences: Experience[] = [
  {
    id: 'hcl',
    role: 'Lead Frontend Engineer',
    company: 'HCL Technologies',
    period: 'March 2021 – Present',
    type: 'full-time',
    color: '#3B82F6',
    projects: [
      {
        id: 'azure-portal',
        name: 'Microsoft Azure Portal',
        description: 'Enterprise cloud management platform serving millions of users globally',
        longDescription: 'Engineered and maintained enterprise frontend components for one of the world\'s most widely used cloud platforms. Led SDK upgrades, E2E automation, and accessibility initiatives.',
        techStack: ['React.js', 'TypeScript', 'Playwright', 'Azure DevOps', 'Micro-frontends', 'Jest', 'Webpack', 'CI/CD'],
        achievements: [
          'Architected E2E automation framework using Playwright, cutting manual QA effort by 40%',
          'Drove unit test coverage from 60% to 90%+ line coverage using Jest',
          'Resolved 200+ accessibility vulnerabilities, achieving 30%+ WCAG 2.1 improvement',
          'Optimized performance via code splitting, reducing initial load time by 35%',
          'Led Azure SDK upgrades with zero-downtime production releases',
          'Mentored junior engineers, reducing code defects by 25%',
        ],
        githubUrl: 'https://github.com/abhijeetgaurav',
        featured: true,
        category: 'enterprise',
        color: '#0078D4',
        period: 'Oct 2023 – Present',
      },
      {
        id: 'operator-connect',
        name: 'Microsoft Operator Connect Portal',
        description: 'Enterprise telecom operator management platform',
        longDescription: 'Built and maintained a reusable React.js + TypeScript component library for enterprise-scale telecom operator workflows.',
        techStack: ['React.js', 'TypeScript', 'Redux Toolkit', 'Storybook', 'REST APIs', 'CSS Modules'],
        achievements: [
          'Built reusable component library documented via Storybook, reducing dev time by 20%',
          'Implemented centralized state management using Redux Toolkit',
          'Enhanced rendering performance through memoization, reducing load time by 25%',
          'Delivered fully responsive, cross-browser compatible UI',
        ],
        featured: true,
        category: 'enterprise',
        color: '#0078D4',
        period: 'April 2022 – Sept 2023',
      },
      {
        id: 'email-marketing',
        name: 'Email Marketing Automation',
        description: 'Large-scale marketing campaign automation platform',
        longDescription: 'Developed 30+ reusable responsive email templates and automated campaign workflows via Salesforce Marketing Cloud and Marketo.',
        techStack: ['HTML5', 'CSS3', 'Salesforce Marketing Cloud', 'Marketo', 'API Integration'],
        achievements: [
          'Developed 30+ reusable responsive HTML5/CSS3 email templates',
          'Reduced campaign production time by 50%',
          'Automated workflows with API-driven dynamic content personalization',
        ],
        featured: false,
        category: 'enterprise',
        color: '#F59E0B',
        period: 'April 2021 – March 2022',
      },
    ],
  },
  {
    id: 'aptara',
    role: 'Technical Writer',
    company: 'APTARA',
    period: 'Jan 2020 – March 2021',
    type: 'full-time',
    color: '#8B5CF6',
    projects: [
      {
        id: 'tech-docs',
        name: 'Technical Documentation',
        description: 'Structured and formatted complex technical documentation',
        longDescription: 'Collaborated with developers to translate technical specs into clear end-user documentation using HTML/CSS.',
        techStack: ['HTML', 'CSS', 'Technical Writing', 'Documentation'],
        achievements: [
          'Improved content accessibility for engineering audiences',
          'Reduced support queries by 15%',
          'Collaborated with developers to translate technical specs',
        ],
        featured: false,
        category: 'personal',
        color: '#8B5CF6',
      },
    ],
  },
];

export const featuredProjects: Project[] = [
  {
    id: 'azure-portal',
    name: 'Microsoft Azure Portal',
    description: 'Enterprise cloud management platform serving millions globally',
    longDescription: 'One of the world\'s most widely used cloud platforms. Built enterprise frontend components with micro-frontend architecture, led SDK upgrades, E2E automation, and accessibility initiatives that passed all Microsoft security audits.',
    techStack: ['React.js', 'TypeScript', 'Playwright', 'Micro-frontends', 'Jest', 'Webpack', 'Azure DevOps'],
    achievements: [
      '40% reduction in manual QA effort',
      '90%+ unit test coverage',
      '35% performance improvement',
      '200+ a11y issues resolved',
    ],
    githubUrl: 'https://github.com/abhijeetgaurav',
    featured: true,
    category: 'enterprise',
    color: '#0078D4',
    period: 'Oct 2023 – Present',
  },
  {
    id: 'operator-connect',
    name: 'Microsoft Operator Connect',
    description: 'Enterprise telecom operator management platform',
    longDescription: 'Built a comprehensive component library and state management architecture for enterprise telecom operators, with Storybook documentation and Redux Toolkit integration.',
    techStack: ['React.js', 'TypeScript', 'Redux Toolkit', 'Storybook', 'REST APIs'],
    achievements: [
      '20% faster feature development',
      '25% page load improvement',
      'Full WCAG 2.1 compliance',
      'Cross-browser compatibility',
    ],
    featured: true,
    category: 'enterprise',
    color: '#0F7B6C',
    period: 'April 2022 – Sept 2023',
  },
  {
    id: 'event-booking',
    name: 'Event Booking Application',
    description: 'Full-featured event discovery and ticket booking web app',
    longDescription: 'Built a full-featured event discovery and ticket booking app with modular scalable architecture, optimistic UI updates, real-time search, and full accessibility compliance.',
    techStack: ['React.js', 'TypeScript', 'Redux', 'REST API', 'Jest'],
    achievements: [
      '80%+ Jest test coverage',
      'Optimistic UI updates',
      'Real-time search filtering',
      'WCAG 2.1 compliant',
    ],
    githubUrl: 'https://github.com/abhijeetgaurav',
    featured: true,
    category: 'personal',
    color: '#7C3AED',
    period: 'Personal Project',
  },
  {
    id: 'component-library',
    name: 'Reusable Component Library',
    description: 'Internal UI component library for Azure Portal projects',
    longDescription: 'Contributed to an internal UI component library used across multiple Azure portal projects, documented with Storybook to enforce design system standards and accelerate developer onboarding.',
    techStack: ['React.js', 'TypeScript', 'CSS Modules', 'Storybook'],
    achievements: [
      'Accelerated developer onboarding',
      'Design system enforcement',
      'Storybook documentation',
      'Used across multiple projects',
    ],
    githubUrl: 'https://github.com/abhijeetgaurav',
    featured: true,
    category: 'enterprise',
    color: '#059669',
    period: 'HCL Technologies',
  },
];

export const achievements: Achievement[] = [
  { value: '5', label: 'Years of Experience', suffix: '+', icon: '⚡', color: '#3B82F6' },
  { value: '200', label: 'Accessibility Issues Resolved', suffix: '+', icon: '♿', color: '#8B5CF6' },
  { value: '90', label: 'Test Coverage Achieved', suffix: '%+', icon: '🧪', color: '#10B981' },
  { value: '35', label: 'Performance Improvement', suffix: '%', icon: '🚀', color: '#F59E0B' },
  { value: '40', label: 'Reduction in Manual QA', suffix: '%', icon: '🤖', color: '#06B6D4' },
  { value: '25', label: 'Fewer Code Defects', suffix: '%', icon: '🛡️', color: '#EC4899' },
];

export const skillGroups = [
  {
    category: 'Frontend',
    color: '#3B82F6',
    skills: ['React.js', 'TypeScript', 'JavaScript (ES6+)', 'Redux Toolkit', 'HTML5', 'CSS3', 'React Hooks', 'Node.js'],
  },
  {
    category: 'Testing & QA',
    color: '#10B981',
    skills: ['Playwright (E2E)', 'Jest (Unit)', 'TDD', 'Test Automation', 'Code Coverage', 'Regression Testing'],
  },
  {
    category: 'Cloud & DevOps',
    color: '#F59E0B',
    skills: ['Azure DevOps', 'CI/CD Pipelines', 'Git', 'GitHub', 'Release Management', 'SDK Upgrades'],
  },
  {
    category: 'Architecture',
    color: '#8B5CF6',
    skills: ['Micro-frontends', 'Webpack', 'Vite', 'Performance Optimization', 'Code Splitting', 'Lazy Loading'],
  },
  {
    category: 'Accessibility & Design',
    color: '#06B6D4',
    skills: ['WCAG 2.1', 'Web Accessibility', 'Storybook', 'Design Systems', 'Responsive Design', 'CSS Modules'],
  },
  {
    category: 'APIs & State',
    color: '#EC4899',
    skills: ['REST APIs', 'GraphQL', 'Axios', 'Redux', 'Async Programming', 'State Management'],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Microsoft Stakeholder Recognition',
    role: 'Azure Portal Team',
    company: 'Microsoft',
    avatar: 'MS',
    content: 'Abhijeet received formal recognition from Microsoft stakeholders for outstanding contributions to portal development, accessibility compliance, and delivery quality. His work on the Azure Portal has been exceptional in both technical depth and execution quality.',
    relation: 'Client Recognition',
  },
  {
    id: '2',
    name: 'HCL Technologies Leadership',
    role: 'Delivery Manager',
    company: 'HCL Technologies',
    avatar: 'HC',
    content: 'Promoted to Lead Engineer within 3.5 years — a testament to Abhijeet\'s technical leadership and measurable impact. His ability to mentor junior engineers while driving enterprise-grade deliverables is truly rare.',
    relation: 'Internal Recognition',
  },
  {
    id: '3',
    name: 'HCL XtraMiles Award',
    role: 'Performance Recognition',
    company: 'HCL Technologies',
    avatar: 'XM',
    content: 'Recognized multiple times with the HCL XtraMiles Award for exceptional performance and consistent delivery beyond expectations on the Microsoft Azure engagement. Abhijeet consistently raises the bar for frontend engineering excellence.',
    relation: 'Award Recognition',
  },
];

export const contactInfo: ContactInfo = {
  email: 'abhijeet.gaurav.engineer@gmail.com',
  linkedin: 'https://linkedin.com/in/abhijeet-gaurav-520835169',
  github: 'https://github.com/abhijeetgaurav',
  location: 'Greater Noida, India',
  phone: '+91-8707715281',
};
