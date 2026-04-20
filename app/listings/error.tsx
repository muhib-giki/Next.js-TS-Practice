"use client";

export default function ListingsError({error, reset}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <section className="mx-auto max-w-4xl px-6 py-12">
      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <p className="text-sm font-medium uppercase tracking-wide text-red-600">
          Error
        </p>

        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          Failed to load listings
        </h1>

        <p className="mt-4 text-slate-600">
          {error.message || "Something went wrong while loading listings."}
        </p>

        <button
          onClick={() => reset()}
          className="mt-6 rounded-xl bg-slate-900 px-4 py-2 text-white hover:bg-slate-800"
        >
          Try Again
        </button>
      </div>
    </section>
  );
}