import Link from "next/link";
import { auth } from "@/auth";
import { publishPostAction, saveAnonymousDraftAction, saveDraftAndLoginAction } from "@/lib/actions";
import { MAX_POST_LENGTH } from "@/lib/posts";

export default async function NewPostPage() {
  const session = await auth();

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-8 py-12">
      <Link href="/posts" className="text-sm text-zinc-500 hover:underline">← 피드로</Link>
      <h1 className="mb-2 mt-6 text-2xl font-semibold">새 게시물</h1>
      <p className="mb-6 text-sm text-zinc-500">
        비로그인 상태에서도 임시 저장할 수 있습니다. 발행하려면 로그인해야 합니다.
      </p>
      <form action={saveAnonymousDraftAction}>
        <textarea
          name="content"
          maxLength={MAX_POST_LENGTH}
          rows={9}
          required
          placeholder="무슨 생각을 하고 있나요?"
          className="w-full resize-y rounded-lg border border-black/[.12] bg-transparent px-4 py-3 leading-7 outline-none focus:border-zinc-500"
        />
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="submit" className="rounded-md border border-black/[.12] px-4 py-2 text-sm hover:bg-black/[.04] dark:border-white/[.2]">
            임시 저장
          </button>
          {session?.user ? (
            <button formAction={publishPostAction} className="rounded-md bg-black px-4 py-2 text-sm text-white dark:bg-white dark:text-black">
              바로 발행
            </button>
          ) : (
            <button formAction={saveDraftAndLoginAction} className="rounded-md bg-black px-4 py-2 text-sm text-white dark:bg-white dark:text-black">
              로그인 후 발행
            </button>
          )}
          <Link href="/drafts" className="text-sm underline underline-offset-4">임시 초안 보기</Link>
        </div>
      </form>
    </main>
  );
}
