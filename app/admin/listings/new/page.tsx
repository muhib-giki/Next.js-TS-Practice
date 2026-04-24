"use client";
import { useCreateProductMutation } from "@/features/products/api/productsApi";
import { useAppSelector } from "@/store/hooks";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type FormData = {
    title: string;
    category: string;
    price: string;
    brand: string;
    thumbnail: string;
    description: string;
    location: string;
};

const initialFormData: FormData = {
    title: "",
    category: "",
    price: "",
    brand: "",
    thumbnail: "",
    description: "",
    location: "",
};

export default function CreateListingPage() {
    const { isAuthenticated, user } = useAppSelector((state) => state.auth);
    const router = useRouter();

    useEffect(() => {
        if (!isAuthenticated) {
            router.push("/login");
        } else if (user?.role !== "admin") {
            router.push("/listings");
        }
    }, [isAuthenticated, user, router]);

    if (!isAuthenticated || user?.role !== "admin") {
        return null;
    }

    const [createProduct, { isLoading, error }] = useCreateProductMutation();

    const [formData, setFormData] = useState<FormData>(initialFormData);
    const [successMessage, setSuccessMessage] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
        setSuccessMessage("");
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            await createProduct({
                title: formData.title,
                category: formData.category,
                price: Number(formData.price),
                brand: formData.brand || null,
                thumbnail: formData.thumbnail,
                description: formData.description || null,
                location: formData.location || null,
            }).unwrap();

            setSuccessMessage("Listing created successfully.");
            setFormData(initialFormData);

            setTimeout(() => {
                router.push("/listings");
                router.refresh();
            }, 800);
        }
        catch (err) {
            console.error("Create listing failed:", err);
        }
    }

    return (
        <section className="mx-auto max-w-4xl px-6 py-12">
            <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
                <div className="border-b border-slate-200 px-8 py-6">
                    <h1 className="mt-2 text-3xl font-bold text-slate-900">
                        Create Listing
                    </h1>
                    <p className="mt-3 text-slate-600">
                        Add a new listing using your real backend and RTK Query.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 p-8">
                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-medium text-slate-800">
                                Title
                            </label>
                            <input
                                type="text"
                                placeholder="Enter Title"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                className="w-full rounded-xl border text-slate-900 border-slate-300 px-4 py-3 outline-none"
                            />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-800">
                                Category
                            </label>
                            <select
                                value={formData.category}
                                name="category"
                                onChange={handleChange}
                                className="w-full rounded-xl border text-slate-900 border-slate-300 px-4 py-3 outline-none"
                            >
                                <option value="">Select category</option>
                                <option value="mens-shoes">mens-shoes</option>
                                <option value="groceries">groceries</option>
                                <option value="home-decoration">home-decoration</option>
                                <option value="firniture">firniture</option>
                                <option value="mens-watches">mens-watches</option>
                                <option value="mens-shirts">mens-shirts</option>
                                <option value="beauty">beauty</option>
                                <option value="mobile-accessories">mobile-accessories</option>
                                <option value="laptops">laptops</option>
                                <option value="fragrances">fragrances</option>
                                <option value="kitchen-accessories">kitchen-accessories</option>
                            </select>
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Price
                            </label>
                            <input
                                type="number"
                                placeholder="Enter Price"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                className="w-full rounded-xl border text-slate-900 border-slate-300 px-4 py-3 outline-none"
                            />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Brand
                            </label>
                            <input
                                type="text"
                                placeholder="Enter Brand"
                                name="brand"
                                value={formData.brand}
                                onChange={handleChange}
                                className="w-full rounded-xl border text-slate-900 border-slate-300 px-4 py-3 outline-none"
                            />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Thumbnail
                            </label>
                            <input
                                type="text"
                                placeholder="Enter Thumbnail"
                                name="thumbnail"
                                value={formData.thumbnail}
                                onChange={handleChange}
                                className="w-full rounded-xl border text-slate-900 border-slate-300 px-4 py-3 outline-none"
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Description
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={4}
                                className="w-full rounded-xl text-slate-900 border border-slate-300 px-4 py-3 outline-none"
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Location
                            </label>
                            <input
                                type="text"
                                placeholder="Enter Location"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                className="w-full rounded-xl text-slate-900 border border-slate-300 px-4 py-3 outline-none"
                            />
                        </div>
                    </div>
                    {successMessage && (
                        <div className="rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                            {successMessage}
                        </div>
                    )}

                    {error && (
                        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                            Failed to create listing.
                        </div>
                    )}

                    <div className="flex justify-end border-t border-slate-200 pt-6">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="rounded-xl bg-slate-900 px-5 py-3 font-medium text-white hover:bg-slate-800 disabled:opacity-60"
                        >
                            {isLoading ? "Creating Listing..." : "Create Listing"}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    )
}