import type { ProjectItem } from '../types/blog';

export const PROJECTS: ProjectItem[] = [
  // =========================================================================
  // PERSONAL PROJECTS (GitHub: github.com/Ms-Sagar) — Prioritized First
  // =========================================================================
  {
    id: 'gh-vocalcommit',
    name: 'vocalCommit',
    scope: 'personal',
    category: 'Personal · Hackathon 2026 (Gemini 3)',
    tagline:
      'Python-based developer workflow project built for Hackathon 2026 exploring Gemini 3.',
    impact: 'Hackathon 2026 · Public GitHub Repo',
    repoUrl: 'https://github.com/Ms-Sagar/vocalCommit',
    updatedAt: 'Feb 2026',
    stack: ['Python', 'Gemini 3', 'AI Workflows'],
    highlights: [
      'Built as a standalone Python project with automated setup script (setup_vocalCommit.py) and modular vocalCommit package.',
      'Created for Hackathon 2026 to experiment with Gemini 3 developer productivity workflows.',
    ],
    blogs: [
      {
        id: 'blog-vocalcommit',
        title: 'Building vocalCommit for Hackathon 2026 with Gemini 3',
        excerpt:
          'Exploring fast prototyping, Python scripting, and AI-assisted developer workflows.',
        content:
          'vocalCommit was built as a focused Hackathon 2026 prototype in Python exploring Gemini 3. Starting with a lightweight setup script (setup_vocalCommit.py) and modular package layout made it easy to iterate quickly during the hackathon without heavy boilerplate.',
        tag: 'Agentic AI',
        readTime: '3 min read',
        date: 'Feb 2026',
      },
    ],
  },
  {
    id: 'gh-todo-ui',
    name: 'TODO-UI',
    scope: 'personal',
    category: 'Personal · AI-Orchestrated Frontend',
    tagline:
      'TypeScript + Vite frontend application designed to be updated iteratively by an AI orchestrator.',
    impact: 'AI Orchestrator Experiment · Public Repo',
    repoUrl: 'https://github.com/Ms-Sagar/TODO-UI',
    updatedAt: 'Feb 2026',
    stack: ['TypeScript', 'Vite', 'React', 'HTML/CSS'],
    highlights: [
      'Configured with Vite and strict TypeScript (tsconfig.json + tsconfig.node.json) for fast iterative builds.',
      'Explores keeping UI repositories clean and modular so automated AI orchestrators can safely apply updates.',
    ],
    blogs: [
      {
        id: 'blog-todo-ui',
        title: 'Designing Frontend Repos for AI Orchestrators',
        excerpt:
          'Why clean TypeScript + Vite boundaries make automated UI updates safer and easier to verify.',
        content:
          'TODO-UI explores how an AI orchestrator interacts with a real frontend repository. Keeping a standard Vite + TypeScript structure with clear entry points (index.html, src/, vite.config.ts) gives both humans and automated agents fast feedback on every change.',
        tag: 'TypeScript',
        readTime: '3 min read',
        date: 'Feb 2026',
      },
    ],
  },
  {
    id: 'gh-react-web',
    name: 'react-web',
    scope: 'personal',
    category: 'Personal · Portfolio & Learning Lab',
    tagline:
      'This very React 19 + TypeScript + Tailwind CSS v4 app built manually from scratch to master modern frontend architecture.',
    impact: 'Active Learning Build · Dec 2026',
    repoUrl: 'https://github.com/Ms-Sagar/react-web',
    updatedAt: 'Dec 2026',
    stack: ['React 19', 'TypeScript', 'Tailwind v4', 'Vite 6'],
    highlights: [
      'Set up manually without create-vite to deeply understand package.json, tsconfig noEmit, ES Modules, and Tailwind v4 CSS-first config.',
      'Features custom useLocalStorage hook, native HTML <dialog>, useTransition search filtering, and React 19 useActionState comment forms.',
    ],
    blogs: [
      {
        id: 'blog-react-web-manual',
        title: 'Why I Built My React 19 Portfolio Manually',
        excerpt:
          'Mapping Vite, TypeScript, and React Hooks directly to familiar Java Spring Boot concepts.',
        content:
          'Skipping template generators forced me to understand every layer of a modern React app: Vite replaces Gradle + DevTools HMR, tsconfig strict mode replaces javac compile-time checks, and custom hooks mirror reusable Spring @Service helpers. Every tab, filter, and modal in this app is built directly from those fundamentals.',
        tag: 'React',
        readTime: '4 min read',
        date: 'Dec 2026',
      },
    ],
  },
  {
    id: 'gh-springboot-java',
    name: 'springboot-java',
    scope: 'personal',
    category: 'Personal · Backend Service Lab',
    tagline:
      'Java Spring Boot Maven project for hands-on backend experimentation alongside the React frontend.',
    impact: 'Active Backend Repo · Dec 2026',
    repoUrl: 'https://github.com/Ms-Sagar/springboot-java',
    updatedAt: 'Dec 2026',
    stack: ['Java', 'Spring Boot', 'Maven'],
    highlights: [
      'Standard Maven wrapper project (pom.xml, mvnw) structured for clean REST service development.',
      'Companion repository for pairing Spring Boot backend APIs with modern React/TypeScript clients.',
    ],
    blogs: [
      {
        id: 'blog-springboot-java',
        title: 'Pairing springboot-java with Modern React Frontends',
        excerpt:
          'Keeping backend DTOs and TypeScript interfaces aligned across separate repositories.',
        content:
          'When developing a Spring Boot Maven API alongside a React + TypeScript client, treating REST response DTOs as the shared contract eliminates integration surprises. Using strict TypeScript interfaces on the frontend mirrors Java compile-time safety end-to-end.',
        tag: 'Spring Boot',
        readTime: '3 min read',
        date: 'Dec 2026',
      },
    ],
  },
  {
    id: 'gh-spring-data-labs',
    name: 'springwithmongo & Data Labs',
    scope: 'personal',
    category: 'Personal · Java & Kotlin Experiments',
    tagline:
      'Gradle-based Spring Boot experiments with MongoDB and H2 database, plus personal Kotlin Android exploration (BirthdayApp).',
    impact: 'MongoDB · H2 · Kotlin Android',
    repoUrl: 'https://github.com/Ms-Sagar/springwithmongo',
    updatedAt: 'May 2024',
    stack: ['Java', 'Spring Boot', 'Gradle', 'MongoDB', 'H2', 'Kotlin'],
    highlights: [
      'springwithmongo: Gradle-based Spring Boot integration with MongoDB.',
      'spring-h2database: Spring Boot configured with embedded H2 database for quick local prototyping.',
      'BirthdayApp: Kotlin Android app project exploring mobile UI outside web development.',
    ],
    blogs: [
      {
        id: 'blog-spring-data-labs',
        title: 'Prototyping Data Layers: MongoDB vs Embedded H2 in Spring Boot',
        excerpt:
          'Notes from building standalone Gradle services to test relational and document storage.',
        content:
          'Building small single-purpose repos like springwithmongo and spring-h2database makes it fast to compare document modeling with relational schemas using Spring Boot and Gradle—without touching production enterprise infrastructure.',
        tag: 'Architecture',
        readTime: '3 min read',
        date: 'May 2024',
      },
    ],
  },

  // =========================================================================
  // WORKPLACE PROJECTS (EchoStar / Dish Network Technologies)
  // =========================================================================
  {
    id: 'proj-coupon-portal',
    name: 'Coupon-Code Discount Service & Promotional Portal',
    scope: 'work',
    category: 'Work · EchoStar / Dish Network',
    tagline:
      'Real-time promotional discount engine and React portal serving customer support and retail billing workflows.',
    impact: 'Real-time validation · Eligibility & redemption enforcement',
    stack: ['React', 'Java', 'Spring Boot', 'RESTful APIs', 'Snowflake'],
    highlights: [
      'Responsive React UI enabling support and retail teams to generate, validate, and apply dynamic coupon codes.',
      'Integrated with Spring Boot RESTful services and Snowflake pipelines for eligibility checks, redemption limits, and real-time discount calculations.',
    ],
    blogs: [
      {
        id: 'coupon-react-spring',
        title: 'Connecting React UI with Spring Boot Discount APIs',
        excerpt:
          'How typed React state and clean REST contracts keep real-time coupon validation fast and predictable.',
        content:
          'Customer billing discounts leave zero room for stale UI state. On the frontend, separating form validation, API contract types, and server response states prevents accidental double-redemptions while giving support agents instant feedback. Behind the UI, Spring Boot REST endpoints validate business rules and redemption limits before returning structured responses that React renders deterministically.',
        tag: 'React',
        readTime: '4 min read',
        date: 'Dec 2026',
      },
      {
        id: 'coupon-snowflake',
        title: 'Powering Promotional Eligibility Rules with Snowflake',
        excerpt:
          'Using transaction telemetry and eligibility queries to keep campaign rules accurate at scale.',
        content:
          'Promotional campaigns often span millions of accounts across DBS and Retail Wireless domains. Querying customer eligibility and transaction telemetry in Snowflake lets engineering teams verify rule behavior against real usage patterns before rolling out changes—catching edge cases in redemption caps and billing cycles early.',
        tag: 'Snowflake',
        readTime: '3 min read',
        date: 'Nov 2026',
      },
    ],
  },
  {
    id: 'proj-agentcore',
    name: 'AgentCore – Autonomous SDLC Maintenance & Patching System',
    scope: 'work',
    category: 'Work · EchoStar / Dish Network',
    tagline:
      'Autonomous engineering platform using MCP, RAG, and Kiro IDE to automate upgrades, migrations, and security patching.',
    impact: '40% reduction in manual upgrade effort',
    stack: ['Python', 'Java', 'Agentic AI', 'MCP', 'RAG', 'Kiro IDE', 'Kubernetes'],
    highlights: [
      'Scans repositories using MCP and RAG context retrieval to pinpoint outdated dependencies and security vulnerabilities.',
      'Applies patches inside isolated Gradle sandbox builds via Kiro IDE and generates automated pull requests.',
    ],
    blogs: [
      {
        id: 'agentcore-architecture',
        title: 'Inside AgentCore: MCP + RAG for Autonomous Patching',
        excerpt:
          'Why isolated Gradle sandboxes and structured tool context cut manual upgrade work by 40%.',
        content:
          'Automating code upgrades fails when agents guess repository conventions. AgentCore pairs RAG (to retrieve relevant service context and migration guides) with MCP (to expose structured repository and build tools). Every patch is applied and verified inside an isolated Gradle sandbox via Kiro IDE before opening an automated PR—giving engineers confidence without manual grunt work.',
        tag: 'Agentic AI',
        readTime: '5 min read',
        date: 'Dec 2026',
      },
      {
        id: 'agentcore-k8s',
        title: 'Running Reliable Sandbox Workflows on AWS & Kubernetes',
        excerpt:
          'Combining containerized isolation, automated tests, and serverless triggers for safe CI/CD patching.',
        content:
          'Security patching pipelines must never leak side effects across repositories. Containerizing Gradle builds on Kubernetes alongside AWS Lambda orchestration ensures repeatable environments, while automated validation suites (Java Selenium and ReadyAPI) confirm services still behave properly before review.',
        tag: 'Cloud & DevOps',
        readTime: '4 min read',
        date: 'Nov 2026',
      },
    ],
  },
  {
    id: 'proj-platform-reliability',
    name: 'High-Availability API Gateway & Production Reliability Suite',
    scope: 'work',
    category: 'Work · DBS & Retail Wireless',
    tagline:
      'Secure API exposure via Apigee & NGINX plus Python/Bash automation protecting 4–5M active customers.',
    impact: '4–5M customers · 99.99% service availability',
    stack: ['Apigee', 'NGINX', 'Spring Boot', 'Python', 'Bash', 'ReadyAPI', 'Selenium'],
    highlights: [
      'Configured Apigee API proxies and NGINX reverse-proxy rules with strict rate-limiting and security policies.',
      'Built Python and Bash production-fix scripts to resolve critical bugs and data anomalies at scale.',
    ],
    blogs: [
      {
        id: 'reliability-apigee-nginx',
        title: 'Securing React + Spring Boot Traffic with Apigee & NGINX',
        excerpt:
          'Defense-in-depth routing, rate limiting, and clean separation between frontend static assets and APIs.',
        content:
          'Exposing a React SPA and Spring Boot microservices directly to external traffic invites security and reliability issues. Placing NGINX reverse proxies and Apigee API proxies in front enforces rate limits, TLS policies, and unified request routing—so backend microservices stay focused on business logic.',
        tag: 'Spring Boot',
        readTime: '4 min read',
        date: 'Oct 2026',
      },
    ],
  },
];
