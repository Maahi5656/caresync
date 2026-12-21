"use client"

import { toast } from 'react-toastify';

import { authClient } from '@/lib/auth-client';

import AddSlotDialog from '@/components/operator/AddSlotDialog';

const ScheduleDetailsPage = () => {

    const { data:session, isPending } = authClient.useSession();
    const userId = session?.user.id;

    if (isPending) {
        return <p>Loading Data...</p>;
    }

    const today:string = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',        
    });


    return (
        <>
            <main className="w-full px-4 py-6">
                <header className="flex flex-wrap justify-between items-center gap-4 mb-5">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-white rounded-xl shadow flex items-center justify-center text-2xl">
                            📅
                        </div>
                        <div>
                            <h1 className="text-xl font-extrabold text-[#102d55]">
                                Manage Schedule &amp; Slots
                            </h1>
                            <p className="text-sm text-slate-500">
                                Create and manage your consultation slots
                            </p>
                        </div>
                    </div>
                    {/* <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold">
                        + Add Slot
                    </button> */}
                    <AddSlotDialog userId={userId as string} />
                </header>
                <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
                    <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-4 flex items-center gap-3">
                        <div className="w-11 h-11 bg-blue-100 rounded-full flex items-center justify-center text-xl">📅</div>
                        <div>
                            <p className="text-xs text-slate-500">Total Slots</p>
                            <h2 className="text-2xl font-extrabold text-[#102d55]">24</h2>
                        </div>
                    </div>
                    <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-4 flex items-center gap-3">
                        <div className="w-11 h-11 bg-emerald-100 rounded-full flex items-center justify-center text-xl">👥</div>
                        <div>
                            <p className="text-xs text-slate-500">Booked</p>
                            <h2 className="text-2xl font-extrabold text-[#102d55]">18</h2>
                        </div>
                    </div>
                    <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-4 flex items-center gap-3">
                        <div className="w-11 h-11 bg-blue-100 rounded-full flex items-center justify-center text-xl">💰</div>
                        <div>
                            <p className="text-xs text-slate-500">Earnings</p>
                            <h2 className="text-2xl font-extrabold text-[#102d55]">৳36,000</h2>
                        </div>
                    </div>
                    <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-4 flex items-center gap-3">
                        <div className="w-11 h-11 bg-orange-100 rounded-full flex items-center justify-center text-xl">⭐</div>
                        <div>
                            <p className="text-xs text-slate-500">Rating</p>
                            <h2 className="text-2xl font-extrabold text-[#102d55]">4.9</h2>
                        </div>
                    </div>
                </section>
                <section className="grid grid-cols-1 lg:grid-cols-1 gap-5">
                    <div className="bg-white border border-blue-100 rounded-xl shadow-sm overflow-hidden">
                        <div className="p-4 border-b border-slate-100">
                            <h2 className="font-bold text-sm text-[#102d55]">
                                Slots for {today}
                            </h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-blue-50 text-[#102d55] text-xs">
                                    <tr>
                                        <th className="p-4">Time</th>
                                        <th className="p-4">Fee</th>
                                        <th className="p-4">Mode</th>
                                        <th className="p-4">Status</th>
                                        <th className="p-4">Action</th>
                                    </tr>
                                </thead>        
                                <tbody className="text-xs text-slate-700">
                                    <tr className="border-b border-slate-100">
                                        <td className="p-4">09:00 – 09:30 AM</td>
                                        <td className="p-4">৳1,500</td>
                                        <td className="p-4">Online</td>
                                        <td className="p-4">
                                            <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-bold">
                                                Available
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <button className="text-blue-600 mr-2">✏️</button>
                                            <button className="text-red-500">🗑️</button>
                                        </td>
                                    </tr>
                                    <tr className="border-b border-slate-100">
                                        <td className="p-4">10:00 – 10:30 AM</td>
                                        <td className="p-4">৳1,200</td>
                                        <td className="p-4">In-Person</td>
                                        <td className="p-4">
                                            <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full font-bold">
                                                Booked
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <button className="text-blue-600 mr-2">✏️</button>
                                            <button className="text-red-500">🗑️</button>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="p-4">11:00 – 11:30 AM</td>
                                        <td className="p-4">৳1,500</td>
                                        <td className="p-4">Online</td>
                                        <td className="p-4">
                                            <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-bold">
                                                Available
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <button className="text-blue-600 mr-2">✏️</button>
                                            <button className="text-red-500">🗑️</button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>
            </main>            
        </>
    );
};

export default ScheduleDetailsPage;