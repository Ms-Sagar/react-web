import { useState, useTransition } from 'react';
import type { BlogComment, BlogPost, ProjectItem, ProjectScope } from '../types/blog';
import { PostCard } from './PostCard';

type ScopeFilter = 'all' | ProjectScope;

interface ProjectsTabProps {
  projects: ProjectItem[];
  likedIds: string[];
  savedIds: string[];
  commentsByPost: Record<string, BlogComment[]>;
  onToggleLike: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onOpenPost: (post: BlogPost) => void;
}

export function ProjectsTab({
  projects,
  likedIds,
  savedIds,
  commentsByPost,
  onToggleLike,
  onToggleBookmark,
  onOpenPost,
}: ProjectsTabProps) {
  const [scopeFilter, setScopeFilter] = useState<ScopeFilter>('personal');
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0].id);
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [isPending, startTransition] = useTransition();

  const personalCount = projects.filter((p) => p.scope === 'personal').length;
  const workCount = projects.filter((p) => p.scope === 'work').length;

  const visibleProjects = projects.filter(
    (project) => scopeFilter === 'all' || project.scope === scopeFilter
  );

  const activeProject =
    visibleProjects.find((project) => project.id === selectedProjectId) ??
    visibleProjects[0];

  const visibleBlogs = activeProject.blogs.filter((post) => {
    const matchesSaved = !showSavedOnly || savedIds.includes(post.id);
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.tag.toLowerCase().includes(q);
    return matchesSaved && matchesSearch;
  });

  function handleScopeChange(nextScope: ScopeFilter) {
    setScopeFilter(nextScope);
    const nextList = projects.filter(
      (project) => nextScope === 'all' || project.scope === nextScope
    );
    if (nextList.length > 0) {
      setSelectedProjectId(nextList[0].id);
    }
    setSearchInput('');
    setSearchQuery('');
    setShowSavedOnly(false);
  }

  function handleSearchChange(value: string) {
    setSearchInput(value);
    startTransition(() => {
      setSearchQuery(value);
    });
  }

  return (
    <div className="animate-fade-up space-y-8">
      {/* Scope Filter (Personal Prioritized First) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                {
                  id: 'personal',
                  label: `Personal GitHub (${personalCount})`,
                  activeClass:
                    'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/25',
                },
                {
                  id: 'work',
                  label: `Work / Enterprise (${workCount})`,
                  activeClass:
                    'bg-gradient-to-r from-cyan-500 to-indigo-500 text-white shadow-lg shadow-cyan-500/25',
                },
                {
                  id: 'all',
                  label: `All (${projects.length})`,
                  activeClass:
                    'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/25',
                },
              ] as const
            ).map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => handleScopeChange(option.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition active:scale-95 ${
                  scopeFilter === option.id
                    ? option.activeClass
                    : 'border border-white/10 bg-slate-900/70 text-slate-300 hover:bg-white/10'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          <span className="text-xs text-slate-400">
            Click any project to inspect highlights &amp; blogs
          </span>
        </div>

        <div key={scopeFilter} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => {
            const isSelected = project.id === activeProject.id;
            const isPersonal = project.scope === 'personal';

            return (
              <button
                key={project.id}
                type="button"
                style={{ animationDelay: `${index * 70}ms` }}
                onClick={() => {
                  setSelectedProjectId(project.id);
                  setSearchInput('');
                  setSearchQuery('');
                  setShowSavedOnly(false);
                }}
                className={`animate-fade-up flex flex-col justify-between rounded-2xl border p-5 text-left backdrop-blur-md transition duration-200 hover:-translate-y-1 active:scale-[0.99] ${
                  isSelected
                    ? isPersonal
                      ? 'border-emerald-400/70 bg-gradient-to-br from-emerald-950/60 to-teal-950/40 shadow-lg shadow-emerald-500/15'
                      : 'border-cyan-400/70 bg-gradient-to-br from-cyan-950/60 to-indigo-950/40 shadow-lg shadow-cyan-500/15'
                    : 'border-white/10 bg-slate-900/65 hover:border-white/25 hover:bg-slate-900/85'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                        isPersonal
                          ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/30'
                          : 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/30'
                      }`}
                    >
                      {isPersonal ? 'Personal' : 'Work'}
                    </span>
                    {project.updatedAt && (
                      <span className="text-[11px] text-slate-400">
                        {project.updatedAt}
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-white">
                    {project.name}
                  </h3>
                  <p className="text-xs leading-5 text-slate-300">
                    {project.tagline}
                  </p>
                </div>

                <div className="mt-4 space-y-2.5 border-t border-white/10 pt-3">
                  <p
                    className={`text-[11px] font-semibold ${
                      isPersonal ? 'text-emerald-300' : 'text-cyan-300'
                    }`}
                  >
                    {project.impact}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-slate-950/70 px-2 py-0.5 text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Project Overview */}
      <article
        key={activeProject.id}
        className={`animate-fade-up space-y-4 rounded-2xl border p-6 shadow-xl backdrop-blur-md ${
          activeProject.scope === 'personal'
            ? 'border-emerald-400/30 bg-gradient-to-br from-slate-900/85 via-emerald-950/20 to-slate-900/85'
            : 'border-cyan-400/30 bg-gradient-to-br from-slate-900/85 via-cyan-950/20 to-slate-900/85'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <p
              className={`text-xs font-semibold ${
                activeProject.scope === 'personal'
                  ? 'text-emerald-300'
                  : 'text-cyan-300'
              }`}
            >
              {activeProject.category}
            </p>
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              {activeProject.name}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeProject.repoUrl && (
              <a
                href={activeProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:brightness-110 active:scale-95"
              >
                View on GitHub ↗
              </a>
            )}
            <span className="rounded-full border border-white/15 bg-slate-950/80 px-3 py-1.5 text-xs font-medium text-slate-200">
              {activeProject.impact}
            </span>
          </div>
        </div>

        <ul className="space-y-2 text-sm text-slate-300">
          {activeProject.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2.5">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 pt-1">
          {activeProject.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-white/10 bg-slate-950/80 px-2.5 py-1 text-xs font-medium text-slate-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </article>

      {/* Project-Specific Blogs */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-bold text-white">
            Engineering Blogs ({visibleBlogs.length})
          </h3>
          {isPending && (
            <span className="text-xs font-medium text-cyan-300">
              Filtering...
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="search"
            value={searchInput}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder={`Search ${activeProject.name} notes...`}
            aria-label="Search project blogs"
            className="min-w-56 flex-1 rounded-xl border border-white/15 bg-slate-900/75 px-4 py-2.5 text-sm text-white placeholder-slate-400 outline-none backdrop-blur-md transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
          />
          <button
            type="button"
            onClick={() => setShowSavedOnly((prev) => !prev)}
            className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition active:scale-95 ${
              showSavedOnly
                ? 'bg-gradient-to-r from-amber-500/30 to-orange-500/30 text-amber-200 ring-1 ring-amber-400/50'
                : 'border border-white/15 bg-slate-900/75 text-slate-300 hover:bg-white/10'
            }`}
          >
            {showSavedOnly ? '★ Showing Saved Only' : '☆ Show Saved Only'}
          </button>
        </div>

        {visibleBlogs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/20 bg-slate-900/40 p-8 text-center text-sm text-slate-400">
            No blog notes match your current filter for this project.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {visibleBlogs.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                liked={likedIds.includes(post.id)}
                bookmarked={savedIds.includes(post.id)}
                commentCount={(commentsByPost[post.id] ?? []).length}
                onToggleLike={onToggleLike}
                onToggleBookmark={onToggleBookmark}
                onOpen={onOpenPost}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
