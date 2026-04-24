"use client";
import { useLogoutMutation } from "@/features/auth/api/authApi"
import { clearCredentials } from "@/features/auth/store/authSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
    const {isAuthenticated} = useAppSelector((state) => state.auth);
    const router = useRouter();

    const [logout] = useLogoutMutation();
    const dispatch = useAppDispatch();

    const handleLogout = async () => {
        try {
            await logout().unwrap();
        } catch {}

        dispatch(clearCredentials());

        router.push("/login");
        router.refresh();
    };

    if(!isAuthenticated) return null

    return (
        <button onClick={handleLogout} className="text-slate-700 hover:text-slate-900">
            Logout
        </button>
    )
}