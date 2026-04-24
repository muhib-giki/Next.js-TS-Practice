"use client";
import { useRefreshSessionMutation } from "@/features/auth/api/authApi";
import { clearCredentials, setCredentials } from "@/features/auth/store/authSlice";
import { useAppDispatch } from "@/store/hooks"
import { useEffect } from "react";

export default function AuthProvider({children} : {children: React.ReactNode}) {
    const dispatch = useAppDispatch();
    const [refreshSession] = useRefreshSessionMutation();

    useEffect(() => {
        const restoreSession = async () => {
            try {
                const result = await refreshSession().unwrap();

                dispatch(setCredentials({
                    accessToken: result.accessToken,
                    user: result.user,
                }));
            }
            catch(error) {
                dispatch(clearCredentials());
            }
        }

        restoreSession();
    }, [dispatch, refreshSession]);

    return (
        <>{children}</>
    )
}