"use client"

import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

import { ConsultationSlot } from '@/lib/types/slot';
import { SlotMode } from "@/lib/types/slot";
import { authClient } from '@/lib/auth-client';

import EditSlotDialog from './EditSlotDialog';
import DeleteSlotDialog from './DeleteSlotDialog';

const SlotTable = ({userId}:{userId:string}) => {

    const today:string = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',        
    }); 

    const formatTime = (time: string) => {
        const [hours, minutes] = time.split(":");

        const date = new Date();
        date.setHours(Number(hours), Number(minutes), 0);

        return date.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
        });
    };

    const [slots, setSlots] = useState<ConsultationSlot[]>([]);

    useEffect(()=>{

        const fetchSlots = async()=>{

            try{
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/slot/${userId}`);
                
                if(!response.ok){
                    throw new Error("Failed to fetch menu items");
                }
                
                const slots: ConsultationSlot[] = await response.json();

                console.log("Slot", slots)

                setSlots(slots);


            }catch(error){
                toast.error("Error Fetching Data")
                console.log(error);
            }
        }

        fetchSlots();
        
    }, [userId])

    return (
        <>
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
                                {
                                    slots.length > 0 ? slots.map((slot)=>(
                                        <tr key={slot._id} className="border-b border-slate-100">
                                            <td className="p-4">{ formatTime(slot.start_time) } – { formatTime(slot.end_time) }</td>
                                            <td className="p-4">৳ { slot.consultation_fee }</td>
                                            <td className="p-4">{ slot.consultation_mode }</td>
                                            <td className="p-4">
                                                {
                                                    slot.status
                                                }
                                                {/* <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-bold">
                                                    Available
                                                </span> */}
                                            </td>
                                            <td className="p-4">
                                                <EditSlotDialog slotItem={slot} />
                                                <DeleteSlotDialog id={slot._id as string} />
                                            </td>
                                        </tr> 
                                        )) : (
                                        <tr className="border-b border-slate-100">
                                            <td className="p-4">No Data Available</td>
                                        </tr>
                                    )                                  
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>  
        </>
    );
};

export default SlotTable;