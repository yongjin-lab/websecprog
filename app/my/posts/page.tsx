import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { PostCard } from "@/components/PostCard";
import { getPostsByAuthor } from "@/lib/posts";

export default async function MyPostsPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");
  const posts = await getPostsByAuthor(session.user.id);

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-8 py-12">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div><h1 className="text-2xl font-semibold">내 게시물</h1><p className="mt-2 text-sm text-zinc-500">로그인한 계정으로 작성한 글만 표시합니다.</p></div>
        <Link href="/posts/new" className="shrink-0 rounded-md bg-black px-4 py-2 text-sm text-white dark:bg-white dark:text-black">글쓰기</Link>
      </div>
      {posts.length === 0 ? (
        <p className="rounded-lg border border-dashed border-black/[.12] px-5 py-10 text-center text-sm text-zinc-500">아직 작성한 게시물이 없습니다.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {posts.map((post) => (
            <li key={post.id} className="flex flex-col gap-2">
              {post.status === "hidden" && <span className="text-xs font-medium text-amber-700">관리자 검토로 숨김 처리됨</span>}
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
