export default function ListingDetailsLoading() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-12">
      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
        <div className="h-80 w-full animate-pulse bg-slate-200" />

        <div className="p-8">
          <div className="h-4 w-28 animate-pulse rounded bg-slate-200" />
          <div className="mt-4 h-10 w-2/3 animate-pulse rounded bg-slate-200" />
          <div className="mt-4 h-5 w-1/3 animate-pulse rounded bg-slate-200" />
          <div className="mt-4 h-6 w-1/4 animate-pulse rounded bg-slate-200" />
          <div className="mt-6 h-24 w-full animate-pulse rounded bg-slate-200" />
          <div className="mt-8 h-10 w-36 animate-pulse rounded-xl bg-slate-200" />
        </div>
      </div>
    </section>
  );
}