import type { BlogPost, BlogTag } from '../types/blog';

const TAG_STYLES: Record<BlogTag, string> = {
  React: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200',
  'Spring Boot': 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200',
  'Agentic AI': 'border-fuchsia-400/40 bg-fuchsia-500/15 text-fuchsia-200',
  Snowflake: 'border-sky-400/40 bg-sky-500/15 text-sky-200',
  'Cloud & DevOps': 'border-amber-400/40 bg-amber-500/15 text-amber-200',
  TypeScript: 'border-indigo-400/40 bg-indigo-500/15 text-indigo-200',
  Architecture: 'border-rose-400/40 bg-rose-500/15 text-rose-200',
};

interface PostCardProps {
  post: BlogPost;
  liked: boolean;
  bookmarked: boolean;
  commentCount: number;
  onToggleLike: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onOpen: (post: BlogPost) => void;
}

export function PostCard({
  post,
  liked,
  bookmarked,
  commentCount,
  onToggleLike,
  onToggleBookmark,
  onOpen,
}: PostCardProps) {
  return (
    <article className="animate-fade-up group flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/65 p-5 shadow-lg shadow-black/25 backdrop-blur-md transition duration-200 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-slate-900/85 hover:shadow-cyan-500/10">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span
            className={`rounded-full border px-2.5 py-0.5 font-medium ${TAG_STYLES[post.tag]}`}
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
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleLike(post.id)}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition active:scale-95 ${
              liked
                ? 'bg-gradient-to-r from-rose-500/30 to-pink-500/30 text-rose-200 ring-1 ring-rose-400/50'
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            {liked ? '♥ Liked' : '♡ Like'}
          </button>

          <button
            type="button"
            onClick={() => onToggleBookmark(post.id)}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition active:scale-95 ${
              bookmarked
                ? 'bg-gradient-to-r from-amber-500/30 to-orange-500/30 text-amber-200 ring-1 ring-amber-400/50'
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            {bookmarked ? '★ Saved' : '☆ Save'}
          </button>
        </div>

        <button
          type="button"
          onClick={() => onOpen(post)}
          className="text-xs font-semibold text-cyan-300 transition hover:translate-x-0.5 hover:text-cyan-200"
        >
          Read ({commentCount} {commentCount === 1 ? 'note' : 'notes'}) →
        </button>
      </div>
    </article>
  );
}
