import { useEffect, useState } from 'react';
import type { DateFilter } from '../types/blog';

interface DateFilterProps {
  filter: DateFilter;
  onChange: (filter: DateFilter) => void;
}

export function DateFilter({ filter, onChange }: DateFilterProps) {
  const tabs = [
    { id: 'all', label: 'All Time' },
    { id: 'today', label: 'Today' },
    { id: 'week', label: 'This Week' },
    { id: 'month', label: 'This Month' },
    { id: 'year', label: 'This Year' },
  ] as const;

  return (
    <div className="inline-flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-slate-900/70 p-1.5 backdrop-blur-md">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id as DateFilter)}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
            filter === tab.id
              ? 'bg-gradient-to-r from-cyan-500/80 to-blue-500/80 text-white shadow-lg shadow-cyan-500/25'
              : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}