import Link from "next/link";
import { auth } from "@/auth";
import { logoutAction } from "@/lib/actions";
import { getCartCount } from "@/lib/cart";

export async function SiteHeader() {
  const [session, cartCount] = await Promise.all([auth(), getCartCount()]);
  const linkClass = "shrink-0 hover:text-black dark:hover:text-zinc-50";

  return (
    <header className="border-b border-black/[.08] dark:border-white/[.145]">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-4 px-4 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <Link href="/" className="shrink-0 whitespace-nowrap text-sm font-semibold text-black dark:text-zinc-50">
          웹서버보안프로그래밍
        </Link>
        <nav className="flex w-full flex-wrap items-center gap-x-4 gap-y-2 whitespace-nowrap text-sm text-zinc-600 dark:text-zinc-400 lg:w-auto lg:flex-nowrap">
          <Link href="/posts" className={linkClass}>SNS 피드</Link>
          <Link href="/posts/new" className={linkClass}>글쓰기</Link>
          <Link href="/drafts" className={linkClass}>임시 초안</Link>
          <Link href="/my/posts" className={linkClass}>내 게시물</Link>
          {session?.user?.role === "admin" && <Link href="/admin/reports" className={linkClass}>신고 관리</Link>}
          <Link href="/products" className={linkClass}>상품</Link>
          <Link href="/cart" className={linkClass}>
            장바구니{cartCount > 0 && <span className="ml-1.5 rounded-full bg-black px-1.5 py-0.5 text-[10px] font-semibold text-white dark:bg-white dark:text-black">{cartCount}</span>}
          </Link>
          <Link href="/notices" className={linkClass}>공지사항</Link>
          <Link href="/notices/new" className={linkClass}>공지 글쓰기</Link>
          {session?.user ? (
            <>
              <Link href="/orders" className={linkClass}>주문내역</Link>
              <span className="shrink-0 text-zinc-500 dark:text-zinc-400">
                {session.user.name}님{session.user.role === "admin" && <span className="ml-1.5 rounded bg-black/[.06] px-1.5 py-0.5 text-xs font-medium dark:bg-white/[.08]">관리자</span>}
              </span>
              <form action={logoutAction} className="shrink-0">
                <button type="submit" className="rounded-md border border-black/[.08] px-3 py-1.5 hover:bg-black/[.03] dark:border-white/[.145] dark:hover:bg-white/[.05]">로그아웃</button>
              </form>
            </>
          ) : (
            <Link href="/login" className="shrink-0 rounded-md border border-black/[.08] px-3 py-1.5 hover:bg-black/[.03] dark:border-white/[.145] dark:hover:bg-white/[.05]">로그인</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
