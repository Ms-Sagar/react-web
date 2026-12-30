import { useActionState, useEffect, useRef } from 'react';
import type { BlogComment, BlogPost, Theme } from '../types/blog';
import { themeConfig } from '../types/theme';

interface PostReaderModalProps {
    post: BlogPost | null;
    comments: BlogComment[];
    onClose: () => void;
    onAddComment: (postId: string, author: string, text: string) => void;
    theme?: Theme;
}

interface CommentFormState {
    error: string | null;
}

export function PostReaderModal({
    post,
    comments,
    onClose,
    onAddComment,
    theme = 'dark',
}: PostReaderModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const colors = themeConfig[theme];

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (post && !dialog.open) {
            dialog.showModal();
        } else if (!post && dialog.open) {
            dialog.close();
        }
    }, [post]);

    const [formState, formAction, isPending] = useActionState(
        async (_prev: CommentFormState, formData: FormData): Promise<CommentFormState> => {
            if (!post) return { error: null };

            const author = String(formData.get('author') ?? '').trim() || 'Guest';
            const text = String(formData.get('text') ?? '').trim();

            if (text.length < 3) {
                return { error: 'Please write at least 3 characters.' };
            }

            await new Promise((resolve) => setTimeout(resolve, 400));
            onAddComment(post.id, author, text);
            return { error: null };
        },
        { error: null }
    );

    const getAccentColor = () => theme === 'dark' ? colors.accent : colors.accentHover;
    const getTextColor = () => theme === 'dark' ? 'text-white' : 'text-slate-900';

    return (
        <dialog
            ref={dialogRef}
            onClose={onClose}
            className="m-auto w-full max-w-2xl rounded-2xl border border-slate-700 bg-slate-900 p-0 text-slate-100 shadow-2xl backdrop:bg-slate-950/75 backdrop:backdrop-blur-sm"
            style={{ 
                '--dialog-accent': getAccentColor(),
                '--dialog-text': getTextColor()
            }}
        >
            {post && (
                <div className="space-y-6 p-6">
                    {/* Post Header */}
                    <header className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
                        <div className="space-y-1">
                            <h2 className="text-xl font-bold text-white">{post.title}</h2>
                            <p className={`text-sm ${getTextColor()}`}>
                                {post.date} · {post.readTime}
                            </p>
                        </div>
                        <div className="flex-shrink-0">
                            <span
                                className={`rounded-full border px-2.5 py-0.5 font-medium ${
                                    theme === 'dark' 
                                        ? 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200'
                                        : 'border-cyan-600/40 bg-cyan-600/15 text-cyan-700'
                                }`}
                            >
                                {post.tag}
                            </span>
                        </div>
                    </header>

                    {/* Post Content */}
                    <div className={`prose max-w-none ${getTextColor()}`}>
                        <p className="text-sm leading-7 whitespace-pre-line">{post.content}</p>
                    </div>

                    {/* Comments Section */}
                    <section className="space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-fuchsia-300">
                            Comments ({comments.length})
                        </h3>
                        
                        {comments.length === 0 && (
                            <p className={`text-sm italic ${getTextColor()}`}>Be the first to leave a comment! 👇</p>
                        )}

                        {comments.map((comment, index) => (
                            <article
                                key={comment.id}
                                style={{ animationDelay: `${index * 100}ms` }}
                                className="animate-fade-up rounded-xl border border-white/10 bg-slate-900/65 p-4 shadow-lg backdrop-blur-md"
                            >
                                <div className="flex items-start gap-3">
                                    <div className="rounded-lg bg-gradient-to-r from-cyan-500/20 to-violet-500/20 px-3 py-1.5 text-xs font-medium">
                                        <span className={`${index === 0 ? 'text-fuchsia-300' : 'text-slate-400'}`}>
                                            {index === 0 ? '🔥' : '💬'}
                                        </span>
                                        <span className={`${index === 0 ? 'text-fuchsia-300' : 'text-slate-400'}`}>
                                            {comment.author}
                                        </span>
                                    </div>
                                    <p className={`text-sm ${getTextColor()}`}>"{comment.text}"</p>
                                </div>
                                <p className="mt-2 text-xs text-slate-500">
                                    {comment.createdAt}
                                </p>
                            </article>
                        ))}
                    </section>
                </div>
            )}

            {/* Comment Form */}
            <form
                action={formAction}
                className="space-y-3 border-t border-slate-800 pt-4"
            >
                <h3 className="text-sm font-bold text-white">
                    Leave a Comment
                </h3>
                
                <div className="flex gap-2">
                    <input
                        name="author"
                        type="text"
                        placeholder="Your name (optional)"
                        className="min-w-32 flex-1 rounded-lg border border-white/15 bg-slate-800/50 px-3 py-2 text-sm text-white placeholder-slate-500 outline-none backdrop-blur-sm focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/20"
                    />
                </div>
                
                <textarea
                    name="text"
                    rows={3}
                    placeholder="Share your thoughts..."
                    className="w-full rounded-lg border border-white/15 bg-slate-800/50 px-3 py-2 text-sm text-white placeholder-slate-500 outline-none backdrop-blur-sm focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/20"
                    required
                />
                
                {/* Error Display */}
                {formState.error && (
                    <div className="rounded-lg border border-rose-400/30 bg-rose-500/15 px-3 py-2 text-sm text-rose-200">
                        {formState.error}
                    </div>
                )}
                
                {/* Success Message */}
                {!formState.error && (
                    <div className="rounded-lg border border-emerald-400/30 bg-emerald-500/15 px-3 py-2 text-sm text-emerald-200">
                        Thanks for your comment! 🎉
                    </div>
                )}

                <button
                    type="submit"
                    disabled={isPending}
                    className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:-translate-y-0.5 hover:brightness-110 active:scale-95 disabled:opacity-75"
                >
                    {isPending ? 'Posting...' : 'Post Comment'}
                </button>
            </form>
        </dialog>
    );
}