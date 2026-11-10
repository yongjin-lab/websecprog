import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import { updateOwnPostAction } from "@/lib/actions";
import { getPost, MAX_POST_LENGTH } from "@/lib/posts";

type Props = { params: Promise<{ id: string }> };

export default async function EditPostPage({ params }: Props) {
  const [{ id }, session] = await Promise.all([params, auth()]);
  if (!session?.user) redirect("/login");
  const post = await getPost(id);
  if (!post || post.authorId !== session.user.id || post.status !== "published") notFound();

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-8 py-12">
      <Link href={`/posts/${post.id}`} className="text-sm text-zinc-500 hover:underline">← 게시물로</Link>
      <h1 className="mb-6 mt-6 text-2xl font-semibold">게시물 수정</h1>
      <form action={updateOwnPostAction} className="flex flex-col gap-4">
        <input type="hidden" name="id" value={post.id} />
        <textarea name="content" required maxLength={MAX_POST_LENGTH} rows={9} defaultValue={post.content} className="w-full resize-y rounded-lg border border-black/[.12] bg-transparent px-4 py-3 leading-7" />
        <button className="self-start rounded-md bg-black px-4 py-2 text-sm text-white dark:bg-white dark:text-black">수정 저장</button>
      </form>
    </main>
  );
}
