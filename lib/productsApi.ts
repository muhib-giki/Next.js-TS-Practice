import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface Product {
    id: number;
    title: string;
    category: string;
    price: number;
    brand: string | null;
    thumbnail: string;
    description: string | null;
    location: string | null;
}

export interface CreateProductDTO {
    title: string;
    category: string;
    price: number;
    brand?: string | null;
    thumbnail: string;
    description?: string | null;
    location?: string | null;
}

export const productsApi = createApi({
    reducerPath: "productsApi",
    baseQuery: fetchBaseQuery({
        baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL
    }),
    tagTypes: ["Products"],
    endpoints: (builder) => ({
        getProducts: builder.query<Product[], void>({
            query: () => "/products",
            providesTags: ["Products"],
        }),
    }),
})

export const {useGetProductsQuery} = productsApi;