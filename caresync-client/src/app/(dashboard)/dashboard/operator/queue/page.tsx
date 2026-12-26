import React from 'react';

const PaitentQueuePage = () => {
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
                            <p className="text-xs text-slate-500">In Queue</p>
                            <h2 className="text-2xl font-extrabold text-[#102d55]">5</h2>
                        </div>
                    </div>
            
                    <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-4 flex items-center gap-3">
                        <div className="w-11 h-11 bg-emerald-100 rounded-full flex items-center justify-center text-xl">
                            🩺
                        </div>
                        <div>
                            <p className="text-xs text-slate-500">In Consultation</p>
                            <h2 className="text-2xl font-extrabold text-[#102d55]">2</h2>
                        </div>
                    </div>
            
                    <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-4 flex items-center gap-3">
                        <div className="w-11 h-11 bg-purple-100 rounded-full flex items-center justify-center text-xl">
                            ✔️
                        </div>
                        <div>
                            <p className="text-xs text-slate-500">Completed Today</p>
                            <h2 className="text-2xl font-extrabold text-[#102d55]">18</h2>
                        </div>
                    </div>
            
                    <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-4 flex items-center gap-3">
                        <div className="w-11 h-11 bg-orange-100 rounded-full flex items-center justify-center text-xl">
                            ⭐
                        </div>
                        <div>
                            <p className="text-xs text-slate-500">Avg Rating</p>
                            <h2 className="text-2xl font-extrabold text-[#102d55]">4.9</h2>
                        </div>
                    </div>
            
                </section>
                <section className="bg-white border border-blue-100 rounded-xl shadow-sm overflow-hidden">
            
                    <div className="overflow-x-auto">
            
                        <table className="w-full text-left">
            
                            <thead className="bg-blue-50 text-[#102d55] text-xs">
                                <tr>
                                    <th className="p-4">#</th>
                                    <th className="p-4">Patient</th>
                                    <th className="p-4">Appointment Time</th>
                                    <th className="p-4">Mode</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4">Action</th>
                                </tr>
                            </thead>
            
                            <tbody className="text-xs text-slate-700">
            
                                <tr className="border-b border-slate-100">
                                    <td className="p-4">1</td>
                                    <td className="p-4 font-bold text-[#102d55]">Sarah Khan</td>
                                    <td className="p-4">09:00 AM</td>
                                    <td className="p-4">Online</td>
                                    <td className="p-4">
                                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-bold">
                                            In Queue
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <button className="border border-blue-200 text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg font-bold">
                                            View
                                        </button>
                                    </td>
                                </tr>
            
                                <tr className="border-b border-slate-100">
                                    <td className="p-4">2</td>
                                    <td className="p-4 font-bold text-[#102d55]">David Wilson</td>
                                    <td className="p-4">09:30 AM</td>
                                    <td className="p-4">In-Person</td>
                                    <td className="p-4">
                                        <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full font-bold">
                                            Waiting
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <button className="border border-blue-200 text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg font-bold">
                                            View
                                        </button>
                                    </td>
                                </tr>
            
                                <tr className="border-b border-slate-100">
                                    <td className="p-4">3</td>
                                    <td className="p-4 font-bold text-[#102d55]">Fatima Ahmed</td>
                                    <td className="p-4">10:00 AM</td>
                                    <td className="p-4">Online</td>
                                    <td className="p-4">
                                        <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-bold">
                                            In Consultation
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <button className="border border-blue-200 text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg font-bold">
                                            View
                                        </button>
                                    </td>
                                </tr>
            
                                <tr className="border-b border-slate-100">
                                    <td className="p-4">4</td>
                                    <td className="p-4 font-bold text-[#102d55]">Mohammad Ali</td>
                                    <td className="p-4">10:30 AM</td>
                                    <td className="p-4">In-Person</td>
                                    <td className="p-4">
                                        <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full font-bold">
                                            Waiting
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <button className="border border-blue-200 text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg font-bold">
                                            View
                                        </button>
                                    </td>
                                </tr>
            
                                <tr>
                                    <td className="p-4">5</td>
                                    <td className="p-4 font-bold text-[#102d55]">Ayesha Rahman</td>
                                    <td className="p-4">11:00 AM</td>
                                    <td className="p-4">Online</td>
                                    <td className="p-4">
                                        <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full font-bold">
                                            Scheduled
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <button className="border border-blue-200 text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg font-bold">
                                            View
                                        </button>
                                    </td>
                                </tr>
            
                            </tbody>
            
                        </table>
            
                    </div>
            
                </section>
            
            </main>  
        </>
    );
};

export default PaitentQueuePage;