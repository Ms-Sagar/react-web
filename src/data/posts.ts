import type { BlogPost } from '../types/blog';

export const INITIAL_POSTS: BlogPost[] = [
    {
        id: 'post-1',
        title: 'From Spring Boot MVC to React Components',
        excerpt: 'How thinking in Controllers, DTOs, and Services makes modern React click fast.',
        content:
            'In Spring Boot, you compose services and return structured DTOs. In React, you compose small functions that accept typed props and return UI. Keeping data flow one-way (parent down to child) prevents hard-to-trace state bugs.',
        tag: 'Spring Boot',
        readTime: '4 min read',
        date: 'Dec 2026',
    },
    {
        id: 'post-2',
        title: 'Why Vite + ES Modules Replaced Webpack',
        excerpt: 'Native browser imports give instant dev startup and lightning-fast HMR.',
        content:
            'Earlier bundlers compiled your entire app before serving a single page. Vite serves files on demand using native ES modules and swaps only changed modules with HMR — much like Spring Boot DevTools, without restarting the server.',
        tag: 'React',
        readTime: '3 min read',
        date: 'Dec 2026',
    },
    {
        id: 'post-3',
        title: 'Catching Bugs Before Runtime with TypeScript',
        excerpt: 'Why strict interfaces replaced legacy prop-types in modern React apps.',
        content:
            'With tsconfig strict mode and noEmit: true, tsc acts like javac for type checking while Vite handles bundling. Missing props and null errors are caught right inside your editor.',
        tag: 'TypeScript',
        readTime: '5 min read',
        date: 'Nov 2026',
    },
    {
        id: 'post-4',
        title: 'React 19 Form Actions Explained',
        excerpt: 'Clean async mutations with useActionState instead of manual loading booleans.',
        content:
            'Instead of calling e.preventDefault() and juggling isLoading, error, and success states by hand, React 19 lets you pass an async action directly to <form action={...}> using native FormData.',
        tag: 'Architecture',
        readTime: '4 min read',
        date: 'Nov 2026',
    },
];