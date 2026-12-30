import { useState } from 'react';
import type { ProfileData, Theme } from '../types/blog';
import { themeConfig } from '../types/theme';

// Theme-aware stat themes
const STAT_THEMES = {
  dark: [
    'from-cyan-500/20 to-blue-500/10 border-cyan-400/30 text-cyan-200',
    'from-fuchsia-500/20 to-violet-500/10 border-fuchsia-400/30 text-fuchsia-200',
    'from-emerald-500/20 to-teal-500/10 border-emerald-400/30 text-emerald-200',
    'from-amber-500/20 to-orange-500/10 border-amber-400/30 text-amber-200',
  ],
  light: [
    'from-cyan-600/20 to-blue-600/10 border-cyan-600/30 text-cyan-700',
    'from-fuchsia-600/20 to-violet-600/10 border-fuchsia-600/30 text-fuchsia-700',
    'from-emerald-600/20 to-teal-600/10 border-emerald-600/30 text-emerald-700',
    'from-amber-600/20 to-orange-600/10 border-amber-600/30 text-amber-700',
  ],
};

const SKILL_GROUP_ACCENTS = {
  dark: [
    'border-cyan-400/25 hover:border-cyan-400/60',
    'border-emerald-400/25 hover:border-emerald-400/60',
    'border-fuchsia-400/25 hover:border-fuchsia-400/60',
    'border-sky-400/25 hover:border-sky-400/60',
    'border-amber-400/25 hover:border-amber-400/60',
  ],
  light: [
    'border-cyan-600/25 hover:border-cyan-600/60',
    'border-emerald-600/25 hover:border-emerald-600/60',
    'border-fuchsia-600/25 hover:border-fuchsia-600/60',
    'border-sky-600/25 hover:border-sky-600/60',
    'border-amber-600/25 hover:border-amber-600/60',
  ],
};

interface AboutTabProps {
  profile: ProfileData;
  onExploreProjects: () => void;
  theme: Theme;
}

export function AboutTab({ profile, onExploreProjects, theme }: AboutTabProps) {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const currentTheme = theme;

  const getStatTheme = (index: number) => STAT_THEMES[currentTheme][index % STAT_THEMES[currentTheme].length];
  const getSkillAccent = (index: number) => SKILL_GROUP_ACCENTS[currentTheme][index % SKILL_GROUP_ACCENTS[currentTheme].length];

  return (
    <div className="animate-fade-up space-y-6">
      {/* Impact Stats */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {profile.stats.map((stat, index) => (
          <div
            key={stat.label}
            style={{ animationDelay: `${index * 80}ms` }}
            className={`animate-fade-up rounded-2xl border bg-gradient-to-br p-5 shadow-lg backdrop-blur-md transition duration-200 hover:-translate-y-1 ${getStatTheme(index)}`}
          >
            <p className="text-3xl font-extrabold tracking-tight">
              {stat.value}
            </p>
            <p className="mt-1 text-xs font-medium text-slate-300">
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      {/* Summary */}
      <article className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/65 p-6 shadow-lg shadow-black/20 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-white">
            Professional Summary
          </h2>
          <span className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200">
            ✓ {profile.certification}
          </span>
        </div>
        <p className="text-sm leading-7 text-slate-300">{profile.summary}</p>
        <div>
          <button
            type="button"
            onClick={onExploreProjects}
            className="rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-violet-500 px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:-translate-y-0.5 hover:brightness-110 active:scale-95"
          >
            Explore Projects &amp; Engineering Blogs →
          </button>
        </div>
      </article>

      {/* Experience */}
      <section className="space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-300">
          Experience
        </h2>
        {profile.experience.map((job) => (
          <article
            key={`${job.company}-${job.role}`}
            className="space-y-4 rounded-2xl border border-white/10 border-l-4 border-l-cyan-400 bg-slate-900/65 p-6 shadow-lg shadow-black/20 backdrop-blur-md"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-lg font-bold text-white">{job.role}</h3>
                <p className="text-sm font-medium text-cyan-300">
                  {job.company}
                </p>
                {job.promotionNote && (
                  <p className="mt-1 inline-block rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                    {job.promotionNote}
                  </p>
                )}
              </div>
              <div className="text-xs text-slate-400 sm:text-right">
                <p className="font-semibold text-slate-200">{job.period}</p>
                <p>{job.location}</p>
              </div>
            </div>

            <ul className="space-y-2.5 text-sm leading-6 text-slate-300">
              {job.highlights.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      {/* Technical Skills (Interactive Highlighting) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xs font-bold uppercase tracking-widest text-fuchsia-300">
            Technical Skills
          </h2>
          <span className="text-xs text-slate-400">
            {activeSkill
              ? `Highlighted: ${activeSkill} (click again to clear)`
              : 'Click any skill chip to highlight'}
          </span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {profile.skillGroups.map((group, index) => (
            <article
              key={group.category}
              style={{ animationDelay: `${index * 70}ms` }}
              className={`animate-fade-up rounded-2xl border bg-slate-900/65 p-5 shadow-lg shadow-black/20 backdrop-blur-md transition duration-200 ${getSkillAccent(index)}`}
            >
              <h3 className="text-sm font-semibold text-white">
                {group.category}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const isHighlighted = activeSkill === skill;
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() =>
                        setActiveSkill((prev) =>
                          prev === skill ? null : skill
                        )
                      }
                      className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition active:scale-95 ${
                        isHighlighted
                          ? 'animate-pop scale-105 border-fuchsia-400 bg-gradient-to-r from-violet-500/40 to-fuchsia-500/40 text-white shadow-md shadow-fuchsia-500/25'
                          : 'border-white/10 bg-slate-950/70 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200'
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Education */}
      <article className="rounded-2xl border border-white/10 border-l-4 border-l-violet-400 bg-slate-900/65 p-6 shadow-lg shadow-black/20 backdrop-blur-md">
        <h2 className="text-xs font-bold uppercase tracking-widest text-violet-300">
          Education
        </h2>
        <div className="mt-3 flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-white">
              {profile.education.institution}
            </h3>
            <p className="text-sm text-slate-300">
              {profile.education.degree}
            </p>
            <p className="mt-1.5 inline-block rounded-full bg-violet-500/15 px-2.5 py-0.5 text-xs font-semibold text-violet-200">
              CGPA: {profile.education.cgpa}
            </p>
          </div>
          <div className="text-xs text-slate-400 sm:text-right">
            <p className="font-semibold text-slate-200">
              {profile.education.period}
            </p>
            <p>{profile.education.location}</p>
          </div>
        </div>
      </article>
    </div>
  );
}