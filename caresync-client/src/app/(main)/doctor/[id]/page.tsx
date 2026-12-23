

import { auth } from "@/lib/auth";
import { headers } from 'next/headers';
import { redirect } from "next/navigation"; 
import { notFound } from "next/navigation";

import { IUser } from "@/lib/types/users";
import DoctorInfo from "@/components/doctorpage/DoctorInfo";

const DoctorDetails = async({params}:{params: Promise<{id:string}>}) => {

    const { id } = await params;

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/operator/${id}`);

    const result = await response.json();

    console.log("Full result:", result);

    if (result.success) {
        console.log("Doctor:", result.data);
    }


    return (
        <>
            <main className="max-w-7xl mx-auto px-4 md:px-6 py-7">
                <DoctorInfo user={result.data} />
                <section id="available-slots" className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 mt-6">
                    <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
                        <div>
                            <h2 className="text-xl font-bold">
                                📅 Available Appointment Slots
                            </h2>
                            <p className="text-sm text-slate-500 mt-1">
                                Select your preferred date and available consultation time.
                            </p>
                        </div>
                        <div>
                            <label className="text-sm font-semibold mr-2">
                                Select Date:
                            </label>
                            <input
                                type="date"
                                id="appointment-date"
                                // min={new Date().toISOString().split("T")[0]}
                                className="border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200"
                            />
                        </div>
                    </div>
                    <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 mb-5">
                        <p className="text-sm font-semibold">
                            Tuesday, December 22, 2026
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                            8 available appointment slots
                        </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                        <div className="border border-slate-200 rounded-xl p-3 hover:border-primary hover:shadow-md transition">
                            <div className="flex items-center justify-between gap-2 mb-3">
                                <p className="font-bold text-sm">
                                    🕒 09:00 AM - 09:30 AM
                                </p>
                                <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
                                    Online
                                </span>
                            </div>
                            <p className="text-xs text-slate-500 mb-3">
                                Consultation Fee: ৳1,500
                            </p>
                            <button className="w-full bg-primary hover:bg-blue-700 text-white text-sm font-bold py-2.5 rounded-lg transition">
                                Book Now
                            </button>
                        </div>
                        <div className="border border-slate-200 rounded-xl p-3 hover:border-primary hover:shadow-md transition">
                            <div className="flex items-center justify-between gap-2 mb-3">
                                <p className="font-bold text-sm">
                                    🕒 10:00 AM - 10:30 AM
                                </p>
                                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                                    In-Person
                                </span>
                            </div>
                            <p className="text-xs text-slate-500 mb-3">
                                Consultation Fee: ৳1,500
                            </p>
                            <button className="w-full bg-primary hover:bg-blue-700 text-white text-sm font-bold py-2.5 rounded-lg transition">
                                Book Now
                            </button>
                        </div>
                        <div className="border border-slate-200 rounded-xl p-3 hover:border-primary hover:shadow-md transition">
                            <div className="flex items-center justify-between gap-2 mb-3">
                                <p className="font-bold text-sm">
                                    🕒 11:00 AM - 11:30 AM
                                </p>
                                <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
                                    Online
                                </span>
                            </div>
                            <p className="text-xs text-slate-500 mb-3">
                                Consultation Fee: ৳1,500
                            </p>
                            <button className="w-full bg-primary hover:bg-blue-700 text-white text-sm font-bold py-2.5 rounded-lg transition">
                                Book Now
                            </button>
                        </div>
                        <div className="border border-slate-200 rounded-xl p-3 hover:border-primary hover:shadow-md transition">
                            <div className="flex items-center justify-between gap-2 mb-3">
                                <p className="font-bold text-sm">
                                    🕒 12:00 PM - 12:30 PM
                                </p>
                                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                                    In-Person
                                </span>
                            </div>
                            <p className="text-xs text-slate-500 mb-3">
                                Consultation Fee: ৳1,500
                            </p>
                            <button className="w-full bg-primary hover:bg-blue-700 text-white text-sm font-bold py-2.5 rounded-lg transition">
                                Book Now
                            </button>
                        </div>
                        <div className="border border-slate-200 rounded-xl p-3 hover:border-primary hover:shadow-md transition">
                                
                            <div className="flex items-center justify-between gap-2 mb-3">
                                
                                <p className="font-bold text-sm">
                                    🕒 02:00 PM - 02:30 PM
                                </p>
                                
                                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                                    In-Person
                                </span>
                                
                            </div>
                                
                            <p className="text-xs text-slate-500 mb-3">
                                Consultation Fee: ৳1,500
                            </p>
                                
                            <button className="w-full bg-primary hover:bg-blue-700 text-white text-sm font-bold py-2.5 rounded-lg transition">
                                Book Now
                            </button>
                                
                        </div>
                                
                        <div className="border border-slate-200 rounded-xl p-3 hover:border-primary hover:shadow-md transition">
                                
                            <div className="flex items-center justify-between gap-2 mb-3">
                                
                                <p className="font-bold text-sm">
                                    🕒 03:00 PM - 03:30 PM
                                </p>
                                
                                <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
                                    Online
                                </span>
                                
                            </div>
                                
                            <p className="text-xs text-slate-500 mb-3">
                                Consultation Fee: ৳1,500
                            </p>
                                
                            <button className="w-full bg-primary hover:bg-blue-700 text-white text-sm font-bold py-2.5 rounded-lg transition">
                                Book Now
                            </button>
                                
                        </div>
                        <div className="border border-slate-200 rounded-xl p-3 hover:border-primary hover:shadow-md transition">
                            <div className="flex items-center justify-between gap-2 mb-3">
                                <p className="font-bold text-sm">
                                    🕒 04:00 PM - 04:30 PM
                                </p>
                                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                                    In-Person
                                </span>
                            </div>
                            <p className="text-xs text-slate-500 mb-3">
                                Consultation Fee: ৳1,500
                            </p>
                            <button className="w-full bg-primary hover:bg-blue-700 text-white text-sm font-bold py-2.5 rounded-lg transition">
                                Book Now
                            </button>
                        </div>
                        <div className="border border-slate-200 rounded-xl p-3 hover:border-primary hover:shadow-md transition">
                            <div className="flex items-center justify-between gap-2 mb-3">
                                <p className="font-bold text-sm">
                                    🕒 05:00 PM - 05:30 PM
                                </p>
                                <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
                                    Online
                                </span>
                            </div>
                            <p className="text-xs text-slate-500 mb-3">
                                Consultation Fee: ৳1,500
                            </p>
                            <button className="w-full bg-primary hover:bg-blue-700 text-white text-sm font-bold py-2.5 rounded-lg transition">
                                Book Now
                            </button>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
};

export default DoctorDetails;