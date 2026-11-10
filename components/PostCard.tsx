import Link from "next/link";
import type { Post } from "@/lib/posts";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="rounded-lg border border-black/[.08] px-5 py-4 dark:border-white/[.145]">
      <div className="mb-3 flex items-center justify-between gap-3 text-sm">
        <span className="font-medium text-zinc-800 dark:text-zinc-200">{post.authorName}</span>
        <time className="text-zinc-500 dark:text-zinc-400" dateTime={post.createdAt}>
          {new Date(post.createdAt).toLocaleString("ko-KR")}
        </time>
      </div>
      <p className="whitespace-pre-wrap break-words leading-7 text-zinc-700 dark:text-zinc-300">
        {post.content}
      </p>
      <Link href={`/posts/${post.id}`} className="mt-3 inline-block text-sm underline underline-offset-4">
        게시물 보기
      </Link>
    </article>
  );
}
