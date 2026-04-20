export default function ListingsLoading() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-8">
        <p className="text-sm font-medium uppercase tracking-wide text-indigo-600">
          Listings
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          Loading listings...
        </h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Please wait while we fetch the latest properties.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-3xl bg-white p-6 shadow-sm"
          >
            <div className="h-40 w-full animate-pulse rounded-2xl bg-slate-200" />
            <div className="mt-4 h-6 w-3/4 animate-pulse rounded bg-slate-200" />
            <div className="mt-3 h-4 w-1/2 animate-pulse rounded bg-slate-200" />
            <div className="mt-3 h-4 w-1/3 animate-pulse rounded bg-slate-200" />
            <div className="mt-6 h-10 w-32 animate-pulse rounded-xl bg-slate-200" />
          </div>
        ))}
      </div>
    </section>
  );
}