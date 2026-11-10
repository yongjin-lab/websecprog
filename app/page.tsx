import { Counter } from "@/components/Counter";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-2xl flex-col items-center justify-center gap-8 py-24 px-8 text-center">
        <span className="rounded-full bg-black/[.06] px-3 py-1 text-xs font-medium tracking-wide text-zinc-600 dark:bg-white/[.08] dark:text-zinc-300">
          Server Component
        </span>

        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          웹서버보안프로그래밍 실습
        </h1>
        <p className="max-w-md text-base leading-7 text-zinc-600 dark:text-zinc-400">
          쇼핑몰과 SNS 예제를 함께 살펴보세요. 게시물 피드, 비로그인 임시 초안,
          내 게시물 소유권 검사, 신고 관리 기능을 구현했습니다.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/posts" className="rounded-md bg-black px-4 py-2 text-sm text-white dark:bg-white dark:text-black">SNS 피드 보기</Link>
          <Link href="/products" className="rounded-md border border-black/[.12] px-4 py-2 text-sm dark:border-white/[.2]">쇼핑몰 보기</Link>
        </div>

        {/* Counter는 useState를 쓰는 Client Component 입니다. */}
        <Counter />
      </main>
    </div>
  );
}
