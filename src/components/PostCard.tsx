import type { BlogPost, BlogTag, Theme } from '../types/blog';
import { themeConfig } from '../types/theme';

const TAG_STYLES = {
  dark: {
    React: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200',
    'Spring Boot': 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200',
    'Agentic AI': 'border-fuchsia-400/40 bg-fuchsia-500/15 text-fuchsia-200',
    Snowflake: 'border-sky-400/40 bg-sky-500/15 text-sky-200',
    'Cloud & DevOps': 'border-amber-400/40 bg-amber-500/15 text-amber-200',
    TypeScript: 'border-indigo-400/40 bg-indigo-500/15 text-indigo-200',
    Architecture: 'border-rose-400/40 bg-rose-500/15 text-rose-200',
  },
  light: {
    React: 'border-cyan-600/40 bg-cyan-600/15 text-cyan-700',
    'Spring Boot': 'border-emerald-600/40 bg-emerald-600/15 text-emerald-700',
    'Agentic AI': 'border-fuchsia-600/40 bg-fuchsia-600/15 text-fuchsia-700',
    Snowflake: 'border-sky-600/40 bg-sky-600/15 text-sky-700',
    'Cloud & DevOps': 'border-amber-600/40 bg-amber-600/15 text-amber-700',
    TypeScript: 'border-indigo-600/40 bg-indigo-600/15 text-indigo-700',
    Architecture: 'border-rose-600/40 bg-rose-600/15 text-rose-700',
  },
};

interface PostCardProps {
  post: BlogPost;
  liked: boolean;
  bookmarked: boolean;
  commentCount: number;
  onToggleLike: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onOpen: (post: BlogPost) => void;
  theme: Theme;
}

export function PostCard({
  post,
  liked,
  bookmarked,
  commentCount,
  onToggleLike,
  onToggleBookmark,
  onOpen,
  theme = 'dark',
}: PostCardProps) {
  const currentStyles = TAG_STYLES[theme];

  return (
    <article className="animate-fade-up group flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-lg shadow-black/25 backdrop-blur-md transition duration-200 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-slate-900/85 hover:shadow-cyan-500/10">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span
            className={`rounded-full border px-2.5 py-0.5 font-medium ${currentStyles[post.tag]}`}
          >
            {post.tag}
          </span>
          <span className="text-slate-400">
            {post.date} · {post.readTime}
          </span>
        </div>

        <h2 className="text-lg font-semibold text-white transition group-hover:text-cyan-200">
          {post.title}
        </h2>
        <p className="text-sm leading-6 text-slate-300">{post.excerpt}</p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/10 pt-4">
        <div className="flex flex-wrap gap-2">
          {liked && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleLike(post.id);
              }}
              className="flex items-center gap-1.5 rounded-lg border border-emerald-400/30 bg-emerald-500/15 px-3 py-1.5 text-xs font-medium text-emerald-200 transition active:scale-95 hover:bg-emerald-500/25"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657a4 4 0 01-5.657-5.657L3.172 5.172z" clipRule="evenodd" />
              </svg>
              {liked ? '♥ Liked' : '♡ Like'}
            </button>
          )}
          {bookmarked && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleBookmark(post.id);
              }}
              className="flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-500/15 px-3 py-1.5 text-xs font-medium text-amber-200 transition active:scale-95 hover:bg-amber-500/25"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V17a2 2 0 104 0v-3.172l7.414-7.414a2 2 0 000-2.828z" clipRule="evenodd" />
              </svg>
              {bookmarked ? '★ Saved' : '☆ Bookmark'}
            </button>
          )}
        </div>
        {commentCount > 0 && (
          <span className="rounded-lg border border-blue-400/30 bg-blue-500/15 px-2.5 py-1 text-xs text-blue-200">
            💬 {commentCount} comments
          </span>
        )}
      </div>

      <button
        onClick={() => onOpen(post)}
        className="mt-4 w-full rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-violet-500 py-2.5 text-center text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:-translate-y-0.5 hover:brightness-110 active:scale-95"
      >
        {liked ? '♥♥ Liked & Ready' : 'Read Article →'}
      </button>
    </article>
  );
}