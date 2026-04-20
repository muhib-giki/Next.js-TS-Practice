import Link from "next/link";

export default function Home() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="rounded-3xl bg-white p-10 shadow-sm">
        <p className="text-sm font-medium uppercase tracking-wide text-indigo-600">
          Marketplace Demo
        </p>

        <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Learn Next.js by building a production-style marketplace app
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          We will build listings, dynamic routes, server and client components,
          forms, mutations, filters, and performance optimizations step by step.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/listings"
            className="rounded-xl bg-slate-900 px-5 py-3 font-medium text-white hover:bg-slate-800"
          >
            Explore Listings
          </Link>

          <Link
            href="/saved"
            className="rounded-xl border border-slate-300 px-5 py-3 font-medium text-slate-700 hover:bg-slate-50"
          >
            View Saved
          </Link>
        </div>
      </div>
    </section>
  );
}