import Link from "next/link";

type Listing = {
  id: number;
  title: string;
  category: string;
  price: number;
  brand: string | null;
  thumbnail: string;
  description: string | null;
  location: string | null;
};

type ListingDetailsPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

async function getListing(id: string): Promise<Listing | null> {
  const response = await fetch(`http://localhost:3100/api/products/${id}`, {
    cache: "no-store",
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Failed to fetch listing details");
  }

  const data: Listing = await response.json();
  return data;
}

export default async function ListingDetailsPage({
  params,
}: ListingDetailsPageProps) {
  const { slug } = await params;

  const listing = await getListing(slug);

  if (!listing) {
    return (
      <section className="mx-auto max-w-4xl px-6 py-12">
        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-bold text-slate-900">
            Listing not found
          </h1>
          <p className="mt-3 text-slate-600">
            We could not find the property you are looking for.
          </p>

          <Link
            href="/listings"
            className="mt-6 inline-block rounded-xl bg-slate-900 px-4 py-2 text-white hover:bg-slate-800"
          >
            Back to Listings
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-6 py-12">
      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
        <img
          src={listing.thumbnail}
          alt={listing.title}
          className="h-80 w-full object-cover"
        />

        <div className="p-8">
          <p className="text-sm font-medium uppercase tracking-wide text-indigo-600">
            Listing Details
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">
            {listing.title}
          </h1>

          <p className="mt-4 text-slate-500">{listing.category}</p>

          <p className="mt-4 text-lg font-medium text-slate-700">
            Brand: {listing.brand ?? "N/A"}
          </p>

          <p className="mt-4 text-2xl font-bold text-indigo-600">
            ${listing.price}
          </p>

          <p className="mt-6 max-w-3xl leading-8 text-slate-700">
            {listing.description}
          </p>

          <Link
            href="/listings"
            className="mt-8 inline-block rounded-xl bg-slate-900 px-4 py-2 text-white hover:bg-slate-800"
          >
            Back to Listings
          </Link>
        </div>
      </div>
    </section>
  );
}