import Link from "next/link";
import ListingsFilters from "@/components/listings/ListingsFilters";
import { Suspense } from "react";
import SaveListingButton from "@/components/listings/SaveListingButton";

type Product = {
    id: number;
    title: string;
    category: string;
    price: number;
    brand: string | null;
    thumbnail: string;
    description: string | null;
    location: string | null;
};

// type ProductsResponse = {
//     products: Product[];
//     total: number;
//     skip: number;
//     limit: number;
// };

type ListingsPageProps = {
    searchParams: Promise<{
        search?: string,
        category?: string,
    }>
}

async function getListings(): Promise<Product[]> {
    const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/products`,
        {
            cache: "no-store",
        }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch Listings");
    }

    const data: Product[] = await response.json();
    return data;
}

export default async function ListingsPage({ searchParams }: ListingsPageProps) {
    const listings = await getListings();
    const params = await searchParams;

    const search = params.search?.toLowerCase() ?? "";
    const category = params.category ?? "All";

    const categories = [...new Set(listings.map((listing) => listing.category))]

    const filteredListings = listings.filter((listing) => {
        const matchesSearch = listing.title.toLowerCase().includes(search);
        const matchesCategory = category === "All" || listing.category === category;

        return matchesSearch && matchesCategory;
    });

    return (
        <section className="mx-auto max-w-6xl px-6 py-12">
            <div className="mb-8">
                <p className="text-sm font-medium uppercase tracking-wide text-indigo-600">
                    Listings
                </p>
                <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
                    Explore available properties
                </h1>
                <p className="mt-3 max-w-2xl text-slate-600">
                    This page now supports URL-based search and category filtering.
                </p>

                <Link
                    href="/admin/listings/new"
                    className="inline-block rounded-xl mt-8 bg-slate-900 px-4 py-2 text-white hover:bg-slate-800"
                >
                    Create Product
                </Link>

                <Suspense fallback={<div>Loading filters...</div>}>
                    <ListingsFilters categories={categories} />
                </Suspense>

                <p className="mt-4 text-sm text-slate-500">
                    Showing {filteredListings.length} of {listings.length} listing(s)
                </p>

            </div>

            {filteredListings.length === 0 ? (
                <div className="rounded-3xl bg-white p-8 shadow-sm">
                    <h2 className="text-2xl font-semibold text-slate-900">
                        No matching listings
                    </h2>
                    <p className="mt-3 text-slate-600">
                        Try changing your search or category filter.
                    </p>
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filteredListings.slice(0, 9).map((listing) => (
                        <article
                            key={listing.id}
                            className="overflow-hidden rounded-3xl bg-white shadow-sm"
                        >
                            <img
                                src={listing.thumbnail}
                                alt={listing.title}
                                className="h-48 w-full object-cover"
                            />

                            <div className="p-6">
                                <h2 className="text-xl font-semibold text-slate-900">
                                    {listing.title}
                                </h2>

                                <p className="mt-2 text-slate-500">{listing.category}</p>

                                <p className="mt-2 text-slate-600">
                                    Brand: {listing.brand ?? "N/A"}
                                </p>

                                <p className="mt-3 text-lg font-bold text-indigo-600">
                                    ${listing.price}
                                </p>
                                <div className="mt-6 flex items-center gap-3">
                                    <Link
                                        href={`/listings/${listing.id}`}
                                        className="inline-block rounded-xl bg-slate-900 px-4 py-2 text-white hover:bg-slate-800"
                                    >
                                        View Details
                                    </Link>
                                    <SaveListingButton listingId={Number(listing.id)} />
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}