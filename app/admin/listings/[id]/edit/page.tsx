"use client";
import { UpdateProductDTO, useDeleteProductMutation, useGetProductByIdQuery, useUpdateProductMutation } from "@/features/products/api/productsApi";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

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

export default function EditListingPage() {
    const params = useParams();
    const router = useRouter();

    const id = Number(params.id);

    const { data: product, isLoading, error, refetch } = useGetProductByIdQuery(id, { skip: Number.isNaN(id) });
    const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();
    const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();

    const [formData, setFormData] = useState<FormData>(initialFormData);
    const [originalData, setOriginalData] = useState<FormData | null>(null);

    const [successMessage, setSuccessMessage] = useState("");
    const [pageError, setPageError] = useState("");

    useEffect(() => {
        if (product) {
            const mappedData: FormData = {
                title: product.title ?? "",
                category: product.category ?? "",
                price: product.price?.toString() ?? "",
                brand: product.brand ?? "",
                thumbnail: product.thumbnail ?? "",
                description: product.description ?? "",
                location: product.location ?? "",
            };

            setFormData(mappedData);
            setOriginalData(mappedData);
        }
    }, [product]);

    const buildPatchData = (): UpdateProductDTO => {
        if (!originalData) return {};

        const patchData: UpdateProductDTO = {};

        if (formData.title !== originalData.title) {
            patchData.title = formData.title;
        }

        if (formData.category !== originalData.category) {
            patchData.category = formData.category;
        }

        if (formData.price !== originalData.price) {
            patchData.price = Number(formData.price);
        }

        if (formData.brand !== originalData.brand) {
            patchData.brand = formData.brand || null;
        }

        if (formData.thumbnail !== originalData.thumbnail) {
            patchData.thumbnail = formData.thumbnail;
        }

        if (formData.description !== originalData.description) {
            patchData.description = formData.description || null;
        }

        if (formData.location !== originalData.location) {
            patchData.location = formData.location || null;
        }

        return patchData;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }))

        setSuccessMessage("");
        setPageError("");
    }


    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSuccessMessage("");
        setPageError("");

        if (!formData.title.trim() || !formData.category.trim() || !formData.price.trim() || !formData.thumbnail.trim()) {
            setPageError("Please fill all required fields.");
            return;
        }
        const patchData = buildPatchData();

        if (Object.keys(patchData).length === 0) {
            setPageError("No changes detected.");
            return;
        }

        try {
            await updateProduct({
                id,
                data: patchData,
            }).unwrap();

            setSuccessMessage("Listing updated successfully.");
            setOriginalData(formData);

            setTimeout(() => {
                router.push(`/listings/${id}`);
                router.refresh();
            }, 800);
        }
        catch {
            setPageError("Failed to update listing.");
        }
    }

    const handleDelete = async () => {
        const confirmed = window.confirm("Are you sure you want to delete this listing?");
        if (!confirmed) return;

        setSuccessMessage("");
        setPageError("");

        try {
            await deleteProduct(id).unwrap();

            router.push("/listings");
            router.refresh();
        } catch {
            setPageError("Failed to delete listing.");
        }
    }

    if (isLoading) {
        return (
            <section className="mx-auto max-w-4xl px-6 py-12">
                <div className="rounded-3xl bg-white p-8 shadow-sm">
                    <h1 className="text-3xl font-bold text-slate-900">
                        Loading listing...
                    </h1>
                </div>
            </section>
        );
    }

    if (error || Number.isNaN(id)) {
        return (
            <section className="mx-auto max-w-4xl px-6 py-12">
                <div className="rounded-3xl bg-white p-8 shadow-sm">
                    <h1 className="text-3xl font-bold text-slate-900">
                        Failed to load listing
                    </h1>

                    <button
                        onClick={() => refetch()}
                        className="mt-6 rounded-xl bg-slate-900 px-4 py-2 text-white hover:bg-slate-800"
                    >
                        Try Again
                    </button>
                </div>
            </section>
        );
    }

    if (!product) {
        return (
            <section className="mx-auto max-w-4xl px-6 py-12">
                <div className="rounded-3xl bg-white p-8 shadow-sm">
                    <h1 className="text-3xl font-bold text-slate-900">
                        Listing not found
                    </h1>
                </div>
            </section>
        );
    }


    return (
        <section className="mx-auto max-w-5xl px-6 py-12">
            <div className="overflow-hidden bg-white rounded-3xl shadow-sm">
                <div className="border-b border-slate-200 px-8 py-6">
                    <p className="text-sm font-medium uppercase tracking-wide text-indigo-600">
                        Admin
                    </p>
                    <h1 className="mt-2 text-3xl font-bold text-slate-900">
                        Edit Listing
                    </h1>
                    <p className="mt-3 text-slate-600">
                        Update or delete this listing using your real backend.
                    </p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6 px-8 py-8">
                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Title
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-slate-300 text-slate-900 px-4 py-3 outline-none"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Category
                            </label>
                            <input
                                type="text"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-slate-300 text-slate-900 px-4 py-3 outline-none"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Price
                            </label>
                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-slate-300 text-slate-900 px-4 py-3 outline-none"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Brand
                            </label>
                            <input
                                type="text"
                                name="brand"
                                value={formData.brand}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-slate-300 text-slate-900 px-4 py-3 outline-none"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Thumbnail
                            </label>
                            <input
                                type="text"
                                name="thumbnail"
                                value={formData.thumbnail}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-slate-300 text-slate-900 px-4 py-3 outline-none"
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
                                className="w-full rounded-xl border border-slate-300 text-slate-900 px-4 py-3 outline-none"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Location
                            </label>
                            <input
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-slate-300 text-slate-900 px-4 py-3 outline-none"
                            />
                        </div>
                    </div>

                    {successMessage && (
                        <div className="rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                            {successMessage}
                        </div>
                    )}

                    {pageError && (
                        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                            {pageError}
                        </div>
                    )}

                    <div className="flex items-center justify-between border-t border-slate-200 pt-6">
                        <button
                            type="button"
                            onClick={handleDelete}
                            disabled={isDeleting}
                            className="rounded-xl border border-red-300 px-5 py-3 font-medium text-red-600 hover:bg-red-50 disabled:opacity-60"
                        >
                            {isDeleting ? "Deleting..." : "Delete Listing"}
                        </button>

                        <button
                            type="submit"
                            disabled={isUpdating}
                            className="rounded-xl bg-slate-900 px-5 py-3 font-medium text-white hover:bg-slate-800 disabled:opacity-60"
                        >
                            {isUpdating ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    )
}