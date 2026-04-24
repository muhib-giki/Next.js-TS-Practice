import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { AuthResponse, LoginDTO, PublicUser, RegisterDTO } from "../model/types";

export const authApi = createApi({
    reducerPath: "authApi",
    baseQuery: fetchBaseQuery({
        baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL,
        credentials: "include",
    }),
    tagTypes: ["Auth"],
    endpoints: (builder) => ({
        register: builder.mutation<AuthResponse, RegisterDTO>({
            query: (body) => ({
                url: "/auth/register",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Auth"],
        }),
        login: builder.mutation<AuthResponse, LoginDTO>({
            query: (body) => ({
                url: "auth/login",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Auth"],
        }),
        refreshSession: builder.mutation<AuthResponse, void>({
            query: () => ({
                url: "/auth/refresh",
                method: "POST",
            }),
            invalidatesTags: ["Auth"],
        }),
        logout: builder.mutation<{ message: string }, void>({
            query: () => ({
                url: "/auth/logout",
                method: "POST",
            }),
            invalidatesTags: ["Auth"],
        }),
        getMe: builder.query<PublicUser, string>({
            query: (accessToken) => ({
                url: "auth/me",
                method: "GET",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                }
            }),
            providesTags: ["Auth"],
        })
    }),
});

export const {
    useRegisterMutation,
    useLoginMutation,
    useRefreshSessionMutation,
    useLogoutMutation,
    useGetMeQuery,
} = authApi;