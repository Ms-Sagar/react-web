import { useState, type Dispatch, type SetStateAction } from 'react';
import { PROFILE } from './data/profile';
import { PROJECTS } from './data/projects';
import type { BlogComment, BlogPost } from './types/blog';
import { useLocalStorage } from './hooks/useLocalStorage';
import { AboutTab } from './components/AboutTab';
import { ProjectsTab } from './components/ProjectsTab';
import { PostReaderModal } from './components/PostReaderModal';

type TabId = 'about' | 'projects';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('about');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const [likedIds, setLikedIds] = useLocalStorage<string[]>('blog:likes', []);
  const [savedIds, setSavedIds] = useLocalStorage<string[]>('blog:saved', []);
  const [commentsByPost, setCommentsByPost] = useLocalStorage<
    Record<string, BlogComment[]>
  >('blog:comments', {});

  function toggleInList(
    setter: Dispatch<SetStateAction<string[]>>,
    id: string
  ) {
    setter((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleAddComment(postId: string, author: string, text: string) {
    const newComment: BlogComment = {
      id: crypto.randomUUID(),
      author,
      text,
      createdAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setCommentsByPost((prev) => ({
      ...prev,
      [postId]: [newComment, ...(prev[postId] ?? [])],
    }));
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-5 py-10">
      <header className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-2xl shadow-black/30 backdrop-blur-md sm:p-8">
        <div
          aria-hidden="true"
          className="animate-aurora pointer-events-none absolute -top-16 -right-12 size-56 rounded-full bg-fuchsia-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-aurora pointer-events-none absolute -bottom-16 left-1/3 size-48 rounded-full bg-cyan-500/15 blur-3xl"
          style={{ animationDelay: '-4s' }}
        />

        <div className="relative flex flex-wrap items-end justify-between gap-5">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-0.5 text-xs font-medium text-emerald-200">
                <span className="size-2 animate-pulse rounded-full bg-emerald-400" />
                {PROFILE.location}
              </span>
              <span className="rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-0.5 text-xs font-medium text-violet-200">
                AWS Certified
              </span>
            </div>

            <h1 className="animate-shimmer bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-emerald-300 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
              {PROFILE.name}
            </h1>
            <p className="text-sm font-medium text-slate-200 sm:text-base">
              {PROFILE.title} · EchoStar / Dish Network Technologies
            </p>
            <div className="flex flex-wrap gap-3 pt-1 text-xs">
              <a
                href={`mailto:${PROFILE.email}`}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-cyan-200 transition hover:border-cyan-400/50 hover:bg-cyan-500/15"
              >
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sky-200 transition hover:border-sky-400/50 hover:bg-sky-500/15"
              >
                LinkedIn ↗
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-emerald-200 transition hover:border-emerald-400/50 hover:bg-emerald-500/15"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          <div className="flex gap-2.5 text-xs font-semibold">
            <span className="rounded-xl border border-rose-400/30 bg-rose-500/15 px-3.5 py-2 text-rose-200">
              ♥ {likedIds.length} Liked
            </span>
            <span className="rounded-xl border border-amber-400/30 bg-amber-500/15 px-3.5 py-2 text-amber-200">
              ★ {savedIds.length} Saved
            </span>
          </div>
        </div>
      </header>

      <nav
        aria-label="Portfolio sections"
        className="inline-flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-slate-900/70 p-1.5 backdrop-blur-md"
      >
        <button
          type="button"
          onClick={() => setActiveTab('about')}
          className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition active:scale-95 ${
            activeTab === 'about'
              ? 'bg-gradient-to-r from-cyan-500 to-violet-500 text-white shadow-lg shadow-cyan-500/25'
              : 'text-slate-300 hover:bg-white/10 hover:text-white'
          }`}
        >
          About Me
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('projects')}
          className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition active:scale-95 ${
            activeTab === 'projects'
              ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/25'
              : 'text-slate-300 hover:bg-white/10 hover:text-white'
          }`}
        >
          Projects &amp; Blogs ({PROJECTS.length})
        </button>
      </nav>

      <main>
        {activeTab === 'about' ? (
          <AboutTab
            profile={PROFILE}
            onExploreProjects={() => setActiveTab('projects')}
          />
        ) : (
          <ProjectsTab
            projects={PROJECTS}
            likedIds={likedIds}
            savedIds={savedIds}
            commentsByPost={commentsByPost}
            onToggleLike={(id) => toggleInList(setLikedIds, id)}
            onToggleBookmark={(id) => toggleInList(setSavedIds, id)}
            onOpenPost={setSelectedPost}
          />
        )}
      </main>

      <PostReaderModal
        post={selectedPost}
        comments={selectedPost ? (commentsByPost[selectedPost.id] ?? []) : []}
        onClose={() => setSelectedPost(null)}
        onAddComment={handleAddComment}
      />
    </div>
  );
}
