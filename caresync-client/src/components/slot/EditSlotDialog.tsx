"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from 'react-toastify';

import { Pencil } from "lucide-react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { Button } from "@/components/ui/button";
import { Input } from '@/components/ui/input';
import { Field, FieldLabel, FieldGroup, FieldDescription } from "@/components/ui/field"

import { ConsultationSlot } from "@/lib/types/slot";


const EditSlotDialog = ({slotItem}:{ slotItem:ConsultationSlot }) => {

    const [form, setForm] = useState({
        start_time: slotItem.start_time,
        end_time: slotItem.end_time,
        date: slotItem.date,
        consultation_fee: slotItem.consultation_fee,
        consultation_mode: slotItem.consultation_mode,
        status: slotItem.status
    });
    const router = useRouter();
    const [openModal, setOpenModal] = useState(false);

    const update=(field: keyof typeof form, value: string|number|null)=>{
        setForm((current)=>({
            ...current,
            [field]:value
        }));
    }

    const handleUpdate=async(e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();

        try{
            const updateDate = {
                ...form
            };

            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/slot/${slotItem._id}`,{
                method: "PATCH",
                headers:{
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(updateDate) 
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result?.message || `Update failed`);
            }  

            toast.success("Slot Updated Successfully!");
            setOpenModal(false);
            router.refresh();

        }catch(error){
            console.log(error);
        }
    }

    return (
        <>
            <Dialog open={openModal} onOpenChange={setOpenModal}>
                <DialogTrigger render={
                    <Button className="text-[12px] font-semibold bg-blue-600 text-white py-2 px-4 mx-1.5 cursor-pointer rounded" variant="outline">
                        <Pencil/> Edit
                    </Button>
                }>
                </DialogTrigger>
                <DialogContent className={'min-w-xl'}>
                    <DialogHeader>
                        <DialogTitle>Edit Slot Information</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleUpdate} id="consultationForm" className="space-y-3">
                        <FieldGroup>
                            <Field>
                                <FieldLabel className="block text-xs text-gray-600 mb-2">Appointment Date *</FieldLabel>
                                <Input type="date" id="appointmentDate" min={new Date().toISOString().split("T")[0]} value={form.date} onChange={(e)=>update("date", e.target.value)} className="w-full h-9 rounded-full border border-gray-300 px-4 text-xs text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200" required/>
                            </Field>
                        </FieldGroup>
                        <FieldGroup className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <Field>
                                <FieldLabel className="block text-xs text-gray-600 mb-1">Start Time *</FieldLabel>
                                <Input type="time" id="startTime" value={form.start_time} onChange={(e)=>update("start_time", e.target.value)} className="w-full h-9 rounded-full border border-gray-300 px-4 text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200" required/>
                            </Field>
                            <Field>
                                <FieldLabel className="block text-xs text-gray-600 mb-1">End Time *</FieldLabel>
                                <Input type="time" id="endTime" value={form.end_time} onChange={(e)=>update("end_time", e.target.value)} className="w-full h-9 rounded-full border border-gray-300 px-4 text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200" required/>
                            </Field>
                        </FieldGroup>
                        <FieldGroup>
                            <Field>
                                <FieldLabel className="block text-xs text-gray-600 mb-1">Consultation Fee (BDT) *</FieldLabel>
                                <Input type="number" id="consultationFee" value={form.consultation_fee} onChange={(e)=>update("consultation_fee", Number(e.target.value))} min={0} className="w-full h-9 rounded-full border border-gray-300 px-4 text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200" required/>
                            </Field>
                        </FieldGroup>
                        <FieldGroup className="pt-1">
                            <h2 className="text-sm font-semibold text-gray-900 mb-3">
                                Consultation Mode
                            </h2>
                            <Field className="grid grid-cols-2 gap-2 bg-white">
                                <FieldLabel className="cursor-pointer">
                                    <Input type="radio" name="consultationMode" value="Online" className="peer sr-only" checked={form.consultation_mode === "Online"} onChange={(e)=>update("consultation_mode", e.target.value)} />
                                    <span className="block w-full text-center rounded-full py-2 text-xs text-gray-500 bg-white peer-checked:bg-gray-100 peer-checked:text-gray-900 peer-checked:font-medium transition">
                                        Online
                                    </span>
                                </FieldLabel>
                                <FieldLabel className="cursor-pointer">
                                    <Input type="radio" name="consultationMode" value="In-Person" className="peer sr-only" checked={form.consultation_mode === "In-Person"} onChange={(e)=>update("consultation_mode", e.target.value)} />
                                    <span className="block w-full text-center rounded-full py-2 text-xs text-gray-500 bg-white peer-checked:bg-gray-100 peer-checked:text-gray-900 peer-checked:font-medium transition">
                                        In-Person
                                    </span>
                                </FieldLabel>
                            </Field>
                        </FieldGroup>
                        <FieldGroup className="border-t border-gray-100 pt-4 mt-5">
                            <Field className="flex items-center justify-end gap-2">
                                {/* <button type="reset" className="px-4 py-2 rounded-full border border-gray-300 text-xs text-gray-600 hover:bg-gray-50 transition">
                                    Cancel
                                </button> */}
                                <button type="submit" className="px-5 py-2 rounded-full bg-black text-white text-xs font-medium hover:bg-gray-800 transition cursor-pointer">
                                    {/* <span className="mr-1">+</span> */}
                                    Update Slot
                                </button>
                            </Field>
                        </FieldGroup>
                    </form>
                </DialogContent>
            </Dialog>  
        </>
    );
};

export default EditSlotDialog;