import { useActionState, useEffect, useRef } from 'react';
import type { BlogComment, BlogPost } from '../types/blog';

interface PostReaderModalProps {
    post: BlogPost | null;
    comments: BlogComment[];
    onClose: () => void;
    onAddComment: (postId: string, author: string, text: string) => void;
}

interface CommentFormState {
    error: string | null;
}

export function PostReaderModal({
    post,
    comments,
    onClose,
    onAddComment,
}: PostReaderModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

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

    return (
        <dialog
            ref={dialogRef}
            onClose={onClose}
            className="m-auto w-full max-w-2xl rounded-2xl border border-slate-700 bg-slate-900 p-0 text-slate-100 shadow-2xl backdrop:bg-slate-950/75 backdrop:backdrop-blur-sm"
        >
            {post && (
                <div className="space-y-6 p-6">
                    <header className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
                        <div className="space-y-1">
                            <span className="text-xs font-medium text-sky-300">
                                {post.tag} · {post.readTime}
                            </span>
                            <h2 className="text-xl font-bold text-white">{post.title}</h2>
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-lg border border-slate-700 px-3 py-1 text-xs text-slate-300 hover:bg-slate-800"
                        >
                            Close (Esc)
                        </button>
                    </header>

                    <p className="text-sm leading-7 text-slate-300">{post.content}</p>

                    <section className="space-y-3 border-t border-slate-800 pt-4">
                        <h3 className="text-sm font-semibold text-white">
                            Notes &amp; Comments ({comments.length})
                        </h3>

                        <form action={formAction} className="space-y-2.5">
                            <input
                                name="author"
                                type="text"
                                placeholder="Your name (optional)"
                                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-sky-500"
                            />
                            <textarea
                                name="text"
                                rows={2}
                                placeholder="Add a note or question..."
                                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-sky-500"
                            />
                            {formState.error && (
                                <p role="alert" className="text-xs text-amber-300">
                                    {formState.error}
                                </p>
                            )}
                            <button
                                type="submit"
                                disabled={isPending}
                                className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-medium text-white hover:bg-sky-500 disabled:opacity-60"
                            >
                                {isPending ? 'Posting...' : 'Post Comment'}
                            </button>
                        </form>

                        {comments.length > 0 && (
                            <ul className="space-y-2 pt-2">
                                {comments.map((comment) => (
                                    <li
                                        key={comment.id}
                                        className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs"
                                    >
                                        <div className="flex justify-between text-slate-400">
                                            <span className="font-semibold text-slate-200">{comment.author}</span>
                                            <span>{comment.createdAt}</span>
                                        </div>
                                        <p className="mt-1 text-slate-300">{comment.text}</p>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                </div>
            )}
        </dialog>
    );
}