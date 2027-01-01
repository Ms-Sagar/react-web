import type { ProfileData } from '../types/blog';

export const PROFILE: ProfileData = {
  name: 'M S Sagar',
  title: 'Full Stack Senior Engineer',
  location: 'Bengaluru, Karnataka',
  email: 'sampathsagar333@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/m-s-sagar-63a84b196',
  githubUrl: 'https://github.com/Ms-Sagar',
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
        'Reverse Proxies',
      ],
    },
    {
      category: 'Cloud, Build & Automation',
      skills: [
        'AWS (Lambda, EC2, S3)',
        'Kubernetes (k8s)',
        'Docker',
        'Gradle',
        'CI/CD',
        'ReadyAPI (Groovy)',
        'Java Selenium',
      ],
    },
  ],
  experience: [
    {
      role: 'Senior Engineer',
      company: 'EchoStar / Dish Network Technologies',
      promotionNote: 'Promoted from Software Engineer, Nov 2026',
      location: 'Bengaluru, Karnataka',
      period: 'Aug 2022 – Present',
      highlights: [
        'Built and maintained full-stack features for the Coupon-Code Discount Service, pairing responsive React interfaces with Java/Spring Boot RESTful APIs for real-time promotional discount validation.',
        'Engineered scalable Java microservices using Gradle and Spring Boot across DBS and Retail Wireless business domains.',
        'Configured Apigee API proxies and NGINX reverse-proxy rules to securely expose React web apps and backend APIs with strict rate-limiting and security policies.',
        'Queried and analyzed customer eligibility and transaction telemetry in Snowflake to drive promotional campaign rules and backend workflows.',
        'Authored Python and Bash production-fix scripts resolving critical anomalies impacting 4–5 million active customers while sustaining 99.99% availability.',
        'Architected and deployed AgentCore, an autonomous Agentic AI platform in Python/Java using MCP, RAG, and Kiro IDE for dependency upgrades, migrations, and security patching inside isolated sandbox builds.',
        'Managed container deployments on Kubernetes (kubectl) and AWS Lambda, backed by automated UI/API validation via Java Selenium and ReadyAPI.',
      ],
    },
  ],
  education: {
    degree: 'Bachelor of Engineering in Computer Science',
    institution: 'SDM College of Engineering',
    location: 'Dharwad, Karnataka',
    period: 'Jul 2022',
    cgpa: '8.8 / 10',
  },
};
