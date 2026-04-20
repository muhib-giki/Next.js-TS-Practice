"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function SavedPage() {
  const [savedIds, setSavedIds] = useState<number[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("saved-listings");
    if (stored) {
      setSavedIds(JSON.parse(stored));
    }
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <p className="text-sm font-medium uppercase tracking-wide text-indigo-600">
          Saved Listings
        </p>

        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          Your saved properties
        </h1>

        {savedIds.length === 0 ? (
          <p className="mt-4 text-slate-600">
            You have not saved any listings yet.
          </p>
        ) : (
          <div className="mt-6 space-y-3">
            <p className="text-slate-600">
              Saved listing IDs: {savedIds.join(", ")}
            </p>

            <Link
              href="/listings"
              className="inline-block rounded-xl bg-slate-900 px-4 py-2 text-white hover:bg-slate-800"
            >
              Browse Listings
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}