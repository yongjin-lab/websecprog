import Link from "next/link";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { deleteOwnPostAction, reportPostAction } from "@/lib/actions";
import { getPost } from "@/lib/posts";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ reported?: string }> };

export default async function PostDetailPage({ params, searchParams }: Props) {
  const [{ id }, query, session] = await Promise.all([params, searchParams, auth()]);
  const post = await getPost(id);
  if (!post) notFound();

  const isOwner = session?.user?.id === post.authorId;
  const isAdmin = session?.user?.role === "admin";
  if (post.status === "hidden" && !isOwner && !isAdmin) notFound();

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-8 py-12">
      <Link href="/posts" className="text-sm text-zinc-500 hover:underline">← 피드로</Link>
      {query.reported === "1" && <p className="mt-5 rounded-md bg-green-50 px-4 py-3 text-sm text-green-800">신고가 접수되었습니다.</p>}
      {post.status === "hidden" && <p className="mt-5 rounded-md bg-amber-50 px-4 py-3 text-sm text-amber-900">관리자가 검토 중인 게시물입니다. 작성자와 관리자에게만 보입니다.</p>}
      <article className="mt-6 rounded-lg border border-black/[.08] px-6 py-6 dark:border-white/[.145]">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 text-sm">
          <span className="font-medium">{post.authorName}</span>
          <time className="text-zinc-500" dateTime={post.createdAt}>{new Date(post.createdAt).toLocaleString("ko-KR")}</time>
        </div>
        <p className="whitespace-pre-wrap break-words leading-8">{post.content}</p>
      </article>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {isOwner && post.status === "published" && (
          <Link href={`/posts/${post.id}/edit`} className="rounded-md border border-black/[.12] px-4 py-2 text-sm dark:border-white/[.2]">수정</Link>
        )}
        {isOwner && (
          <form action={deleteOwnPostAction}>
            <input type="hidden" name="id" value={post.id} />
            <button className="rounded-md border border-red-200 px-4 py-2 text-sm text-red-700">내 게시물 삭제</button>
          </form>
        )}
        {session?.user && !isOwner && post.status === "published" && (
          <details className="w-full rounded-lg border border-black/[.1] p-4 dark:border-white/[.2]">
            <summary className="cursor-pointer text-sm">이 게시물 신고</summary>
            <form action={reportPostAction} className="mt-4 flex flex-col gap-3">
              <input type="hidden" name="postId" value={post.id} />
              <label htmlFor="report-reason" className="text-sm">신고 사유 (최대 500자)</label>
              <textarea id="report-reason" name="reason" required maxLength={500} rows={3} className="rounded-md border border-black/[.12] bg-transparent px-3 py-2 text-sm" />
              <button className="self-start rounded-md bg-black px-4 py-2 text-sm text-white dark:bg-white dark:text-black">신고 제출</button>
            </form>
          </details>
        )}
        {!session?.user && post.status === "published" && <Link href="/login" className="text-sm underline underline-offset-4">신고하려면 로그인</Link>}
        {isAdmin && <Link href="/admin/reports" className="text-sm underline underline-offset-4">신고 관리</Link>}
      </div>
    </main>
  );
}
