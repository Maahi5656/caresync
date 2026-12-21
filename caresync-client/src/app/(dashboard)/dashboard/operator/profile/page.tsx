
"use client";
import Image from "next/image";

import { useState, useEffect } from "react";
import { authClient } from "@/lib/auth-client";
import { IUser } from "@/lib/types/users";

import EditProfileForm from "@/components/operator/EditProfileForm";


const OperatorProfile = () => {

    const { data: session, isPending } = authClient.useSession();

    const userId = session?.user.id;

    const [user, setUser] = useState<IUser | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        if (isPending){
            return;
        }

        if (!userId) {
            // setLoading(false);
            return;
        }

        const fetchOperatorData = async () => {

            try {
                setLoading(true);
                setError("");

                const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/operator/${userId}`);
                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.message || "Failed to fetch operator information");
                }

                setUser(result);

            } catch (error) {
                console.error("Fetch Operator Error:", error);
                setError(error instanceof Error ? error.message : "Something went wrong");
            } finally {
                setLoading(false);
            }

        };

        fetchOperatorData();

    }, [userId, isPending]);

    // Loading state
    if (isPending || loading) {
        return <p className="text-center py-10">Loading profile...</p>;
    }

    // User not logged in
    if (!userId) {
        return <p className="text-center py-10">Please login first.</p>;
    }

    // Error state
    if (error) {
        return (
            <p className="text-center py-10 text-red-500">{error}</p>
        );
    }

    // User not found
    if (!user) {
        return (
            <p className="text-center py-10">
                Doctor information not found.
            </p>
        );
    }

    return (

        <div className="container">
            <section className="panel overflow-hidden">
                <div className="profile-shell">
                    <div className="profile-content">
                        <div className="border-b border-slate-100 pb-5">
                            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                                Account settings
                            </p>
                            <h1 className="mt-1 text-2xl font-extrabold text-[#102d55]">
                                My Profile
                            </h1>
                            <p className="mt-1 text-sm text-slate-500">
                                Manage your personal information
                            </p>
                        </div>
                        <EditProfileForm user={user} />
                    </div>
                </div>
            </section>
        </div>
    );

};

export default OperatorProfile;
