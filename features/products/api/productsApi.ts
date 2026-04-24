import { RootState } from "@/store";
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
export interface UpdateProductDTO {
    title?: string;
    category?: string;
    price?: number;
    brand?: string | null;
    thumbnail?: string;
    description?: string | null;
    location?: string | null;
}

export const productsApi = createApi({
    reducerPath: "productsApi",
    baseQuery: fetchBaseQuery({
        baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL,
        prepareHeaders: (headers, { getState }) => {
            const state = getState() as RootState;
            const token = state.auth.accessToken;
            if (token) {
                headers.set("Authorization", `Bearer ${token}`);
            }
            
            return headers;
        }
    }),
    tagTypes: ["Products"],
    endpoints: (builder) => ({
        getProducts: builder.query<Product[], void>({
            query: () => "/products",
            providesTags: ["Products"],
        }),
        getProductById: builder.query<Product, number>({
            query: (id) => `/products/${id}`,
            providesTags: ["Products"],
        }),
        createProduct: builder.mutation<Product, CreateProductDTO>({
            query: (newProduct) => ({
                url: "/products",
                method: "POST",
                body: newProduct,
            }),
            invalidatesTags: ["Products"],
        }),
        updateProduct: builder.mutation<Product, { id: number; data: UpdateProductDTO }>({
            query: ({ id, data }) => ({
                url: `/products/${id}`,
                method: "PATCH",
                body: data,
            }),
            invalidatesTags: ["Products"],
        }),
        deleteProduct: builder.mutation<void, number>({
            query: (id) => ({
                url: `/products/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Products"],
        })
    }),
})

export const {
    useGetProductsQuery,
    useGetProductByIdQuery,
    useCreateProductMutation,
    useUpdateProductMutation,
    useDeleteProductMutation,
} = productsApi;