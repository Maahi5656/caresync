"use client"

import { useState, useEffect } from "react";
import { authClient } from "@/lib/auth-client";

import { IUser } from "@/lib/types/users";
import { ConsultationSlot } from "@/lib/types/slot";

import PatientList from "@/components/doctorpage/PatientList";

const PaitentQueuePage = () => {

    const { data:session, isPending } = authClient.useSession();
    const userId = session?.user.id;

    if (isPending) {
        return <p>Loading...</p>;
    }

    console.log("User ID", userId);

    // const { data: session, isPending } = authClient.useSession();

    // const [user, setUser] = useState<IUser | null>(null);
    // const [loading, setLoading] = useState(true);

    // const userId = session?.user.id;

    // if (isPending) {
    //     return <p>Loading Data...</p>;
    // }

    // useEffect(()=>{

    //     const fetchOperatorData = async () => {

    //     }

    // }, [userId, isPending])


    return (
        <>
            <main className="w-full px-4 py-6">
                <header className="flex items-center gap-3 mb-5">
                    <div className="w-12 h-12 bg-white rounded-xl shadow flex items-center justify-center text-2xl">
                        👥
                    </div>
                    <div>
                        <h1 className="text-xl font-extrabold text-[#102d55]">
                            Patient Queue
                        </h1>
                        <p className="text-sm text-slate-500">
                            View your scheduled patients
                        </p>
                    </div>
                </header>
                <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
                    <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-4 flex items-center gap-3">
                        <div className="w-11 h-11 bg-blue-100 rounded-full flex items-center justify-center text-xl">
                            👥
                        </div>
                        <div>
                            <p className="text-xs text-slate-500">Total Appointments</p>
                            <h2 className="text-2xl font-extrabold text-[#102d55]">5</h2>
                        </div>
                    </div>
                    <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-4 flex items-center gap-3">
                        <div className="w-11 h-11 bg-emerald-100 rounded-full flex items-center justify-center text-xl">
                            🩺
                        </div>
                        <div>
                            <p className="text-xs text-slate-500">Appointments Pending</p>
                            <h2 className="text-2xl font-extrabold text-[#102d55]">2</h2>
                        </div>
                    </div>
                    <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-4 flex items-center gap-3">
                        <div className="w-11 h-11 bg-purple-100 rounded-full flex items-center justify-center text-xl">
                            ✔️
                        </div>
                        <div>
                            <p className="text-xs text-slate-500">Appointment Completed</p>
                            <h2 className="text-2xl font-extrabold text-[#102d55]">18</h2>
                        </div>
                    </div>

                    {/* <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-4 flex items-center gap-3">
                        <div className="w-11 h-11 bg-orange-100 rounded-full flex items-center justify-center text-xl">
                            ⭐
                        </div>
                        <div>
                            <p className="text-xs text-slate-500">Avg Rating</p>
                            <h2 className="text-2xl font-extrabold text-[#102d55]">4.9</h2>
                        </div>
                    </div> */}

                </section>
                <PatientList userId={userId as string} />
            </main>  
        </>
    );
};

export default PaitentQueuePage;