import { useState } from 'react';

interface TopicBadgeProps {
    label: string;
}

function TopicBadge({ label }: TopicBadgeProps) {
    return (
        <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
            {label}
        </span>
    );
}

export default function App() {
    const [count, setCount] = useState(0);

    return (
        <main className="mx-auto max-w-2xl space-y-6 px-6 py-12">
            <TopicBadge label="React 19 · TypeScript · Tailwind v4 · Vite" />
            <h1 className="text-3xl font-bold tracking-tight text-white">
                My Manual React App
            </h1>
            <p className="text-slate-300">
                Clicking the button calls <code>setCount</code>, which schedules a
                re-render with the new state.
            </p>

            <button
                type="button"
                onClick={() => setCount((prev) => prev + 1)}
                className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-500"
            >
                Count: {count}
            </button>
        </main>
    );
}