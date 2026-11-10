import Link from "next/link";
import { auth } from "@/auth";
import { discardAnonymousDraftAction, publishPostAction, saveAnonymousDraftAction, saveDraftAndLoginAction } from "@/lib/actions";
import { getAnonymousDraft } from "@/lib/drafts";
import { MAX_POST_LENGTH } from "@/lib/posts";

export default async function DraftsPage() {
  const [draft, session] = await Promise.all([getAnonymousDraft(), auth()]);

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-8 py-12">
      <Link href="/posts" className="text-sm text-zinc-500 hover:underline">← 피드로</Link>
      <h1 className="mb-2 mt-6 text-2xl font-semibold">임시 초안</h1>
      <p className="mb-6 text-sm text-zinc-500">현재 브라우저의 보안 쿠키로 연결된 초안입니다. 7일 뒤 만료됩니다.</p>
      {!draft ? (
        <div className="rounded-lg border border-dashed border-black/[.12] px-5 py-10 text-center text-sm text-zinc-500">
          저장된 초안이 없습니다. <Link href="/posts/new" className="underline underline-offset-4">새 글 쓰기</Link>
        </div>
      ) : (
        <>
          <form action={saveAnonymousDraftAction} className="flex flex-col gap-4">
            <textarea name="content" required maxLength={MAX_POST_LENGTH} rows={10} defaultValue={draft.content} className="w-full resize-y rounded-lg border border-black/[.12] bg-transparent px-4 py-3 leading-7" />
            <p className="text-xs text-zinc-500">마지막 저장: {new Date(draft.updatedAt).toLocaleString("ko-KR")}</p>
            <div className="flex flex-wrap gap-3">
              <button className="rounded-md border border-black/[.12] px-4 py-2 text-sm dark:border-white/[.2]">초안 저장</button>
              {session?.user ? (
                <button formAction={publishPostAction} name="useSavedDraft" value="1" className="rounded-md bg-black px-4 py-2 text-sm text-white dark:bg-white dark:text-black">내 게시물로 발행</button>
              ) : (
                <button formAction={saveDraftAndLoginAction} className="rounded-md bg-black px-4 py-2 text-sm text-white dark:bg-white dark:text-black">로그인 후 발행</button>
              )}
            </div>
          </form>
          <form action={discardAnonymousDraftAction} className="mt-3">
            <button className="text-sm text-red-700 underline underline-offset-4">초안 삭제</button>
          </form>
        </>
      )}
    </main>
  );
}
