import Link from "next/link";
import { PostCard } from "@/components/PostCard";
import { getPublishedPosts } from "@/lib/posts";

export default async function PostsPage() {
  const posts = await getPublishedPosts();

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-8 py-12">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">게시물 피드</h1>
          <p className="mt-2 text-sm text-zinc-500">공개된 최신 게시물입니다.</p>
        </div>
        <Link href="/posts/new" className="shrink-0 rounded-md bg-black px-4 py-2 text-sm text-white dark:bg-white dark:text-black">
          글쓰기
        </Link>
      </div>

      {posts.length === 0 ? (
        <p className="rounded-lg border border-dashed border-black/[.12] px-5 py-10 text-center text-sm text-zinc-500">
          아직 게시물이 없습니다. 첫 글을 작성해보세요.
        </p>
      ) : (
        <ul className="flex flex-col gap-4">
          {posts.map((post) => <li key={post.id}><PostCard post={post} /></li>)}
        </ul>
      )}
    </main>
  );
}
