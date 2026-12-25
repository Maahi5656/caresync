"use client"

import { toast } from 'react-toastify';

import { authClient } from '@/lib/auth-client';

import AddSlotDialog from '@/components/slot/AddSlotDialog';
import SlotTable from '@/components/slot/SlotTable';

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

    console.log("user id", userId);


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
                <SlotTable userId={userId as string} />
            </main>            
        </>
    );
};

export default ScheduleDetailsPage;