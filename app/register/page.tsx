"use client";
import { useRegisterMutation } from "@/features/auth/api/authApi";
import { Gender } from "@/features/auth/model/types";
import { setCredentials } from "@/features/auth/store/authSlice";
import { useAppDispatch } from "@/store/hooks";
import { useRouter } from "next/navigation"
import React, { useState } from "react";

export default function RegisterPage() {
    const router = useRouter();
    const dispatch = useAppDispatch();
    const [regiserUser, { isLoading, error }] = useRegisterMutation();

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        age: "",
        email: "",
        gender: "male" as Gender,
        password: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }))
    }

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const result = await regiserUser({
            firstName: formData.firstName,
            lastName: formData.lastName,
            age: Number(formData.age),
            email: formData.email,
            gender: formData.gender,
            password: formData.password
        }).unwrap();

        dispatch(
            setCredentials({
                accessToken: result.accessToken,
                user: result.user,
            })
        )
        router.push("/listings");
        router.refresh();
    }



    return (
        <section className="mx-auto max-w-xl px-4 py-6">
            <div className="rounded-3xl bg-white p-8 shadow-sm">
                <p className="text-sm font-medium uppercase tracking-wide text-indigo-600">
                    Auth
                </p>
                <h1 className="mt-2 text-3xl font-bold text-slate-900">Register</h1>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            First Name
                        </label>
                        <input
                            type="text"
                            placeholder="First Name"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-slate-300 text-slate-800 px-4 py-3 outline-none"
                        />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Last Name
                        </label>
                        <input
                            type="text"
                            placeholder="Last Name"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-slate-300 text-slate-800 px-4 py-3 outline-none"
                        />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Age
                        </label>
                        <input
                            type="text"
                            placeholder="Age"
                            name="age"
                            value={formData.age}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-slate-300 text-slate-800 px-4 py-3 outline-none"
                        />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="Email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-slate-300 text-slate-800 px-4 py-3 outline-none"
                        />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Gender
                        </label>
                        <select
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-slate-300 text-slate-800 px-4 py-3 outline-none"
                        >
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                        </select>
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Password
                        </label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-slate-300 text-slate-800 px-4 py-3 outline-none"
                        />
                    </div>
                    {error && (
                        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                            Registration failed.
                        </div>
                    )}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full rounded-xl bg-slate-900 px-5 py-3 font-medium text-white hover:bg-slate-800 disabled:opacity-60"
                    >
                        {isLoading ? "Creating account..." : "Register"}
                    </button>
                </form>
            </div>
        </section>
    )
}