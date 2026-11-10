import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import { resolveReportAction } from "@/lib/actions";
import { getPendingReports } from "@/lib/reports";

export default async function AdminReportsPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");
  if (session.user.role !== "admin") notFound();
  const reports = await getPendingReports();

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-8 py-12">
      <h1 className="text-2xl font-semibold">신고 관리</h1>
      <p className="mb-8 mt-2 text-sm text-zinc-500">신고 내용을 검토하고 게시물 처리 결과를 기록합니다.</p>
      {reports.length === 0 ? (
        <p className="rounded-lg border border-dashed border-black/[.12] px-5 py-10 text-center text-sm text-zinc-500">대기 중인 신고가 없습니다.</p>
      ) : (
        <ul className="flex flex-col gap-5">
          {reports.map((report) => (
            <li key={report.id} className="rounded-lg border border-black/[.1] p-5 dark:border-white/[.2]">
              <p className="text-xs text-zinc-500">신고 접수 {new Date(report.createdAt).toLocaleString("ko-KR")} · 신고자 ID {report.reporterId}</p>
              <h2 className="mt-3 font-semibold">신고 사유</h2>
              <p className="mt-1 whitespace-pre-wrap text-sm">{report.reason}</p>
              <h2 className="mt-4 font-semibold">게시물</h2>
              {report.post ? (
                <div className="mt-1 rounded-md bg-zinc-50 p-3 text-sm dark:bg-zinc-900">
                  <p className="mb-2 text-xs text-zinc-500">{report.post.authorName} · 상태: {report.post.status}</p>
                  <p className="whitespace-pre-wrap">{report.post.content}</p>
                </div>
              ) : <p className="mt-1 text-sm text-zinc-500">게시물은 이미 삭제되었습니다.</p>}
              <label className="mt-4 block text-sm" htmlFor={`note-${report.id}`}>처리 메모 (선택, 500자 이내)</label>
              <form action={resolveReportAction} className="mt-2 flex flex-col gap-3">
                <input type="hidden" name="reportId" value={report.id} />
                <textarea id={`note-${report.id}`} name="note" maxLength={500} rows={2} className="rounded-md border border-black/[.12] bg-transparent px-3 py-2 text-sm" />
                <div className="flex flex-wrap gap-2">
                  <button name="resolution" value="restored" className="rounded-md border border-black/[.12] px-3 py-2 text-sm dark:border-white/[.2]">신고 종료 · 공개 유지</button>
                  <button name="resolution" value="hidden" className="rounded-md bg-amber-600 px-3 py-2 text-sm text-white">게시물 숨기기</button>
                  <button name="resolution" value="removed" className="rounded-md bg-red-700 px-3 py-2 text-sm text-white">게시물 삭제</button>
                </div>
              </form>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
