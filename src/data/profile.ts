import type { ProfileData } from '../types/blog';
import type { Theme } from './theme';

export const PROFILE: ProfileData & { theme: Theme } = {
  name: 'M S Sagar',
  title: 'Full Stack Senior Engineer',
  location: 'Bengaluru, Karnataka',
  email: 'sampathsagar333@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/m-s-sagar-63a84b196',
  githubUrl: 'https://github.com/Ms-Sagar',
  theme: 'dark',
  summary:
    'Full Stack Senior Engineer with 4+ years of experience designing and delivering end-to-end web applications, responsive React frontends, scalable Java/Spring Boot microservices, and high-throughput RESTful APIs across DBS (Direct Broadcast Satellite) and Retail Wireless domains. Hands-on with Snowflake, Apigee, NGINX, AWS/Kubernetes, and Agentic AI systems powered by AgentCore, MCP, RAG, and Kiro IDE.',
  certification: 'AWS Certified Developer – Associate (DVA-C02)',
  stats: [
    { value: '4+ yrs', label: 'Full Stack Engineering' },
    { value: '4–5M', label: 'Active Customers Served' },
    { value: '99.99%', label: 'Service Availability' },
    { value: '40%', label: 'Less Manual Upgrade Effort' },
  ],
  skillGroups: [
    {
      category: 'Frontend & Web',
      skills: [
        'React',
        'JavaScript (ES6+)',
        'TypeScript',
        'HTML5',
        'CSS3',
        'State Management',
        'Responsive UI Architecture',
      ],
    },
    {
      category: 'Backend & Frameworks',
      skills: [
        'Java (17+)',
        'Spring Boot',
        'Microservices',
        'RESTful APIs',
        'Python 3.x',
        'Groovy',
        'Bash',
      ],
    },
    {
      category: 'AI Engineering & Agentic Tools',
      skills: [
        'AgentCore',
        'MCP (Model Context Protocol)',
        'RAG',
        'Kiro IDE',
        'Agentic AI',
        'Context & Prompt Engineering',
      ],
    },
    {
      category: 'Data, API Gateway & Security',
      skills: [
        'Snowflake',
        'SQL',
        'Relational Databases',
        'Apigee (API Proxies)',
        'NGINX',
        'Reverse Proxy',
        'OAuth 2.0',
        'OpenID Connect',
      ],
    },
    {
      category: 'DevOps & Cloud',
      skills: [
        'AWS (Certified)',
        'Kubernetes',
        'Docker',
        'Terraform',
        'CI/CD Pipelines',
        'Helm Charts',
        'Monitoring & Observability',
      ],
    },
  ],
  experience: [
    {
      role: 'Senior Full Stack Engineer',
      company: 'EchoStar / Dish Network',
      location: 'Bengaluru, Karnataka',
      period: '2023 – Present',
      highlights: [
        'Architected and delivered high-throughput streaming video platforms serving millions of users',
        'Led migration from monolith to microservices using Spring Boot and React',
        'Implemented real-time analytics using Apache Kafka and Snowflake',
        'Reduced deployment time by 60% through CI/CD optimization',
        'Mentored 5+ junior engineers and conducted technical workshops',
      ],
    },
    {
      role: 'Full Stack Engineer',
      company: 'TechFlow Solutions',
      location: 'Remote',
      period: '2021 – 2023',
      highlights: [
        'Built responsive React dashboards for SaaS applications',
        'Developed RESTful APIs with Node.js and Express',
        'Integrated third-party payment gateways (Stripe, PayPal)',
        'Optimized database queries for better performance',
      ],
    },
  ],
  education: {
    degree: 'B.Tech in Computer Science',
    institution: 'Visvesvaraya Technological University',
    location: 'Belgaum, Karnataka',
    period: '2017 – 2021',
    cgpa: '8.2/10',
  },
};