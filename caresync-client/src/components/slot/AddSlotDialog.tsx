"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from 'react-toastify';

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";


import { IUser } from "@/lib/types/users";
import { ConsultationSlot } from "@/lib/types/slot";
import { SlotMode } from "@/lib/types/slot";

const AddSlotDialog = ({userId}:{userId:string}) => {

    const [open, setOpen] = useState(false);
    const [user, setUser] = useState<IUser | null>(null);
    const [loading, setLoading] = useState(true);

    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");
    const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
    const [fee, setFee] = useState(0);
    const [mode, setMode] = useState<SlotMode>("In-Person");

    const router = useRouter();

    

    useEffect(()=>{

        const fetchUserData=async()=>{
            try {

                setLoading(true);

                const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/operator/${userId}`)
                const result = await response.json();

                console.log("User Data", result);

                if (!response.ok) {
                    throw new Error(
                        result.message || "Failed to fetch operator information"
                    );
                }

                setUser(result.data);

            } catch (error) {
                console.error("Fetch Operator Error:", error);
            }
        }

        fetchUserData();

    }, [userId])

    const handleSubmit = async(event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        
        if(startTime > endTime){
            toast.error("Please fix your date and time");
            console.log("Please fix your date and time");
            return;
        }

        const slotData = {
            userId: userId, 
            start_time: startTime,
            end_time: endTime,
            date: date,
            consultation_fee: fee,
            consultation_mode: mode,
            status: "available" 
        }

        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/slot`,{
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(slotData) 
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Failed To Create Slot Data");
        }

        if(result){
            setOpen(false);
            toast.success("You Have Successfully Added A Slot");
            window.location.reload();
        }

    };

    return (
        <Dialog onOpenChange={setOpen} open={open}>
          <DialogTrigger render={<Button className="bg-blue-600 hover:bg-blue-700 text-white hover:text-white px-5 py-2.5 rounded-xl text-sm font-bold cursor-pointer" variant="outline" />}>
            + Add Slot
          </DialogTrigger>
          <DialogContent className="sm:max-w-sm">
                <main className="w-full max-w-[660px]">
                    <div className="bg-white border border-gray-200 rounded-2xl p-3 sm:p-3.5">
                        <div className="mb-2">
                            <h1 className="text-lg font-semibold text-gray-900">
                                Add Consultation Slot
                            </h1>
                        </div>
                        <section className="mb-2">
                            <h2 className="text-sm font-semibold text-gray-900 mb-3">Doctor Information</h2>
                            <div className="">
                                <div className="mb-2">
                                    {/* <label className="block text-xs text-gray-600 mb-1">Doctor ID</label> */}
                                    <input type="hidden" value={userId} className="w-full h-9 rounded-full border border-gray-200 px-4 text-sm text-gray-500 bg-white focus:outline-none" readOnly/>                       
                                </div>
                                <div className="mb-2">
                                    <label className="block text-xs text-gray-600 mb-1">Doctor Name</label>
                                    <input type="text" value={user?.name} className="w-full h-9 rounded-full border border-gray-200 px-4 text-sm text-gray-500 bg-white focus:outline-none" readOnly/>
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="block text-xs text-gray-600 mb-1">Clinic Affiliation</label>
                                    <input type="text" value={user?.clinic} className="w-full h-9 rounded-full border border-gray-200 px-4 text-sm text-gray-500 bg-white focus:outline-none" readOnly/>
                                </div>
                            </div>
                        </section>
                        <section className="mb-2">
                            <h2 className="text-sm font-semibold text-gray-900 mb-4">Slot Information</h2>
                            <form onSubmit={handleSubmit} id="consultationForm" className="space-y-3">
                                <div>
                                    <label className="block text-xs text-gray-600 mb-2">Appointment Date *</label>
                                    <input type="date" id="appointmentDate" min={new Date().toISOString().split("T")[0]} value={date} onChange={(e)=>setDate(e.target.value)} className="w-full h-9 rounded-full border border-gray-300 px-4 text-xs text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200" required/>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-xs text-gray-600 mb-1">Start Time *</label>
                                        <input type="time" id="startTime" value={startTime} onChange={(e)=>setStartTime(e.target.value)} className="w-full h-9 rounded-full border border-gray-300 px-4 text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200" required/>
                                    </div>
                                    <div>
                                        <label className="block text-xs text-gray-600 mb-1">End Time *</label>
                                        <input type="time" id="endTime" value={endTime} onChange={(e)=>setEndTime(e.target.value)} className="w-full h-9 rounded-full border border-gray-300 px-4 text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200" required/>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-600 mb-1">Consultation Fee (BDT) *</label>
                                    <input type="number" id="consultationFee" value={fee} onChange={(e)=>setFee(Number(e.target.value))} min={0} className="w-full h-9 rounded-full border border-gray-300 px-4 text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200" required/>
                                </div>
                                <div className="pt-1">
                                    <h2 className="text-sm font-semibold text-gray-900 mb-3">
                                        Consultation Mode
                                    </h2>
                                    <div className="grid grid-cols-2 gap-2 bg-white">
                                        <label className="cursor-pointer">
                                            <input type="radio" name="consultationMode" value="Online" className="peer sr-only" checked={mode === "Online"} onChange={(e)=>setMode("Online")} />
                                            <span className="block text-center rounded-full py-2 text-xs text-gray-500 bg-white peer-checked:bg-gray-100 peer-checked:text-gray-900 peer-checked:font-medium transition">
                                                Online
                                            </span>
                                        </label>
                                        <label className="cursor-pointer">
                                            <input type="radio" name="consultationMode" value="In-Person" className="peer sr-only" checked={mode === "In-Person"} onChange={(e)=>setMode("In-Person")} />
                                            <span className="block text-center rounded-full py-2 text-xs text-gray-500 bg-white peer-checked:bg-gray-100 peer-checked:text-gray-900 peer-checked:font-medium transition">
                                                In-Person
                                            </span>
                                        </label>
                                    </div>
                                </div>
                                <div className="border-t border-gray-100 pt-4 mt-5">
                                    <div className="flex items-center justify-end gap-2">
                                        {/* <button type="reset" className="px-4 py-2 rounded-full border border-gray-300 text-xs text-gray-600 hover:bg-gray-50 transition">
                                            Cancel
                                        </button> */}
                                        <button type="submit" className="px-5 py-2 rounded-full bg-black text-white text-xs font-medium hover:bg-gray-800 transition cursor-pointer">
                                            <span className="mr-1">+</span>
                                            Create Slot
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </section>
                    </div>
                </main>
          </DialogContent>
        </Dialog>
    );
};

export default AddSlotDialog;