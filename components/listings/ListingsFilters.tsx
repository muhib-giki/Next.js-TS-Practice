"use client"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

type ListingsFiltersProps = {
    categories: string[],
}

export default function ListingsFilters({ categories }: ListingsFiltersProps) {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const currentSearch = searchParams.get("search") ?? "";
    const currentCategory = searchParams.get("category") ?? "All";

    const updateParams = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        console.log("pathname: ", pathname);
        console.log("params: ", params);
        console.log("key: ", key);
        console.log("value: ", value);

        if (!value || value === "All") {
            params.delete(key);
        }
        else {
            params.set(key, value);
        }
        router.push(`${pathname}?${params.toString()}`);
    }

    return (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                    Search by title
                </label>
                <input
                    type="text"
                    defaultValue={currentSearch}
                    placeholder="Search listings..."
                    onChange={(e) => updateParams("search", e.target.value)}
                    className="w-full rounded-xl border border-slate-300 text-slate-950 px-4 py-3 outline-none"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                    Filter by category
                </label>
                <select
                    value={currentCategory}
                    onChange={(e) => updateParams("category", e.target.value)}
                    className="w-full rounded-xl border border-slate-300 text-slate-950 px-4 py-3.5 outline-none"
                >
                    <option value="All">All</option>
                    {categories.map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}