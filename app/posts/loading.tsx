export default function PostsLoading() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-8 py-12">
      <div className="mb-8 h-8 w-48 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
      <div className="flex flex-col gap-4">
        {[1, 2, 3].map((item) => <div key={item} className="h-36 animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-900" />)}
      </div>
    </main>
  );
}
