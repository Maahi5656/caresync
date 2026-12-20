
"use client";

import { useState, useEffect } from "react";
import { authClient } from "@/lib/auth-client";
import { IUser } from "@/lib/types/users";

const OperatorProfile = () => {

    const { data: session, isPending } = authClient.useSession();

    const userId = session?.user.id;

    const [user, setUser] = useState<IUser | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch operator information
    useEffect(() => {

        if (isPending) return;

        if (!userId) {
            // setLoading(false);
            return;
        }

        const fetchOperatorData = async () => {

            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/user/operator/${userId}`
                );

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(
                        result.message || "Failed to fetch operator information"
                    );
                }

                setUser(result);

            } catch (error) {

                console.error("Fetch Operator Error:", error);

                setError(
                    error instanceof Error
                        ? error.message
                        : "Something went wrong"
                );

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
            <p className="text-center py-10 text-red-500">
                {error}
            </p>
        );
    }

    // User not found
    if (!user) {
        return (
            <p className="text-center py-10">
                Operator information not found.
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

                        <form
                            className="grid gap-7 pt-6 md:grid-cols-[190px_1fr]"
                            onSubmit={(e) => e.preventDefault()}
                        >

                            {/* Profile Image */}
                            <div className="text-center">

                                <img
                                    id="profile-preview"
                                    className="mx-auto h-28 w-28 rounded-2xl border-4 border-blue-50 object-cover"
                                    src={
                                        user.image ||
                                        "https://placehold.co/300x300?text=Profile"
                                    }
                                    alt="Profile preview"
                                />

                                <label className="mt-4 inline-flex cursor-pointer items-center justify-center rounded-lg border border-blue-200 px-4 py-2 text-xs font-bold text-blue-700 hover:bg-blue-50">

                                    ⇧ Upload New Photo

                                    <input
                                        className="hidden"
                                        type="file"
                                        accept="image/*"
                                    />

                                </label>

                                <p className="mt-2 text-[11px] text-slate-400">
                                    JPG, PNG (Max 2MB)
                                </p>

                            </div>

                            {/* Profile Information */}
                            <div className="space-y-4">

                                {/* Full Name */}
                                <label className="block text-sm font-bold">

                                    Full Name

                                    <input
                                        className="field mt-2 font-normal"
                                        type="text"
                                        value={user.name || ""}
                                        readOnly
                                    />

                                </label>

                                {/* Email */}
                                <label className="block text-sm font-bold">

                                    Email Address

                                    <input
                                        className="field mt-2 font-normal"
                                        type="email"
                                        value={user.email || ""}
                                        readOnly
                                    />

                                </label>

                                {/* Phone */}
                                <label className="block text-sm font-bold">

                                    Phone Number

                                    <input
                                        className="field mt-2 font-normal"
                                        type="tel"
                                        value={user.contactNumber || ""}
                                        readOnly
                                    />

                                </label>

                                {/* Specialization */}
                                <label className="block text-sm font-bold">

                                    Specialization

                                    <input
                                        className="field mt-2 font-normal"
                                        type="text"
                                        value={user.specialization || ""}
                                        readOnly
                                    />

                                </label>

                                {/* Department */}
                                <label className="block text-sm font-bold">

                                    Department

                                    <input
                                        className="field mt-2 font-normal"
                                        type="text"
                                        value={user.department || ""}
                                        readOnly
                                    />

                                </label>

                                {/* Certificate */}
                                <label className="block text-sm font-bold">

                                    BMDC Certificate

                                    <input
                                        className="field mt-2 font-normal"
                                        type="url"
                                        value={user.certificate_url || ""}
                                        readOnly
                                    />

                                </label>

                                {/* Clinic */}
                                <label className="block text-sm font-bold">

                                    Clinic Affiliation

                                    <input
                                        className="field mt-2 font-normal"
                                        type="text"
                                        value={user.clinic || ""}
                                        readOnly
                                    />

                                </label>

                                {/* City */}
                                <label className="block text-sm font-bold">

                                    City

                                    <input
                                        className="field mt-2 font-normal"
                                        type="text"
                                        value={user.address || ""}
                                        readOnly
                                    />

                                </label>

                            </div>

                        </form>

                    </div>

                </div>

            </section>

        </div>

    );

};

export default OperatorProfile;
