"use client"

import { useState, useEffect } from "react";

import { Appointment } from "@/lib/types/appointment";

const PatientList = ({userId}:{userId:string}) => {

    const [queue, setQueue] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        const fetchQueue=async()=>{
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/appointment/doctor/${userId}`);
            const result = await response.json();

            setQueue(result.data);
        }

        fetchQueue();

    }, [])

    return (
        <>
            <section className="bg-white border border-blue-100 rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-blue-50 text-[#102d55] text-xs">
                            <tr>
                                <th className="p-4">#</th>
                                <th className="p-4">Patient</th>
                                <th className="p-4">Email</th>
                                <th className="p-4">Contact Number</th>
                                <th className="p-4">Appointment Time</th>
                                <th className="p-4">Appointment Mode</th>
                                <th className="p-4">Appointment Status</th>
                                <th className="p-4">Payment Status</th>
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>
                        <tbody className="text-xs text-slate-700">
                            {
                                queue.length > 0 ? queue.map((q, index)=>(
                                    <tr key={q?._id} className="border-b border-slate-100">
                                        <td className="p-4">{index + 1}</td>
                                        <td className="p-4 font-bold text-[#102d55]">{ q?.patient_name }</td>
                                        <td className="p-4">{ q.patient_email }</td>
                                        <td className="p-4">{ q.patient_contact }</td>
                                        <td className="p-4">{ q.start_time } - { q.end_time }</td>
                                        <td className="p-4">{ q.consultation_mode }</td>
                                        <td className="p-4">
                                            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-bold">
                                                { q.appointment_status }
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <button className="border border-blue-200 text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg font-bold">
                                                View
                                            </button>
                                        </td>
                                    </tr> 
                                )) : (
                                    <tr className="border-b border-slate-100">
                                        <td>No Data Found</td>
                                    </tr>                                    
                                )
                            }
                        </tbody>
                    </table>
                </div>
            </section>  
        </>
    );
};

export default PatientList;