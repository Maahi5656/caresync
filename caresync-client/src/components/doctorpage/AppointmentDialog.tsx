"use client"

import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

import { useState } from "react";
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

import { ConsultationSlot } from '@/lib/types/slot';
import { IUser, User } from "@/lib/types/users";

const AppointmentDialog = ({patient, doctor, slot}:{ patient: User|undefined, doctor: IUser, slot: ConsultationSlot}) => {

    const [open, setOpen] = useState(false);
    const [medicalIssue, setMedicalIssue] = useState("");
    const [loading, setLoading] = useState(false);

    console.log("Slot", slot); 
    console.log("Doctor", doctor);
    console.log("Patient", patient);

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

    const appointmentData = {
      patient_id: patient?.id,
      doctor_id: doctor._id,
      slot_id: slot._id,
      appointment_status: "pending",
      medical_issue: medicalIssue
    }

    const handleSubmit = async(event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setLoading(true);

      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/create-checkout-session`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            patient_name: patient?.name,
            doctor_name: doctor.name,
            start_time: slot.start_time,
            end_time: slot.end_time,
            mode: slot.consultation_mode,
            slot_id: slot._id,
            patient_id: patient?.id,
            appointment_status: "pending",
            medical_issue: medicalIssue,
          }),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message);
        }

        // Go to Stripe's payment page
        window.location.href = result.url;

      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Something went wrong");
        setLoading(false);
      }

      // if(patient?.id === doctor._id){
      //   toast.error("You Are Not Allowed To Book Your Own Slot");
      //   setOpen(false);
      //   return;
      // }

      // if(slot.status !== "available"){
      //   toast.error("Sorry! The Slot Is Either Booked By Someone or Not Avaliable Anymore. Please Select Another One");
      //   setOpen(false);
      //   return;
      // }

      // const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/appointment`,{
      //   method: "POST",
      //   headers: {
      //       "Content-Type": "application/json",
      //   },
      //   body: JSON.stringify(appointmentData)          
      // });

      // const result = await response.json();

      // console.log(result);

      // if (!response.ok) {
      //     throw new Error(result.message || "Failed To Create An Appointment");
      // }

      // if(result){
      //   const response2 = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/slot/booked/${slot._id}`,{
      //     method: "PATCH",
      //     headers: {
      //       "Content-Type": "application/json",
      //     },          
      //   });

      //   if(response2){
      //     setOpen(false);
      //     toast.success(result.message);
      //     window.location.reload();
      //   }
      // }
    };


    return (
        <>
            <Dialog onOpenChange={setOpen} open={open}>
              <DialogTrigger render={
                <button className="w-full bg-primary hover:bg-blue-700 text-white text-sm font-bold py-2.5 rounded-lg transition cursor-pointer">
                    Book Now
                </button>
              }>
              </DialogTrigger>
              <DialogContent className="sm:max-w-sm">
                {/* Inside the content: it renders in a portal, so a form around the
                    whole dialog would hold neither the fields nor the Save button. */}
                <form className="contents" onSubmit={handleSubmit}>
                  <DialogHeader>
                    <DialogTitle><u>Confirm Booking</u></DialogTitle>
                  </DialogHeader>
                  <div className="flex flex-col gap-2">
                    <label className="flex flex-row gap-2 text-sm">
                      <b>Your Name: </b><span>{patient?.name}</span>
                      {/* <input
                        className="h-9 rounded-lg border border-input bg-transparent px-3"
                        defaultValue={patient?.name}
                        name="name"
                        type="text"
                        readOnly
                      /> */}
                    </label>
                    <label className="flex flex-row gap-2 text-sm">
                      <b> Doctor Name: </b><span>{doctor.name}</span>
                      {/* <input
                        className="h-9 rounded-lg border border-input bg-transparent px-3"
                        defaultValue={doctor.name}
                        name="username"
                        type="text"
                        readOnly
                      /> */}
                    </label>
                    <label className="flex flex-row gap-2 text-sm">
                     <b>Start Time: </b>{formatTime(slot.start_time) }
                    </label>
                    <label className="flex flex-row gap-2 text-sm">
                      <b>End Time: </b>{ formatTime(slot.end_time) }
                    </label>
                    <label className="flex flex-row gap-2 text-sm">
                       <b>Type: </b>{ slot.consultation_mode }
                      {/* <input
                        className="h-9 rounded-lg border border-input bg-transparent px-3"
                        defaultValue={slot.consultation_mode}
                        name="username"
                        type="text"
                      /> */}
                    </label>
                    <label className="flex flex-row gap-2 text-sm">
                        <b>Appointment Fee: </b> { slot.consultation_fee }
                    </label>
                    <label className="flex flex-col gap-2 text-sm">
                        <b>Medical Issue (Optional)</b>
                        <textarea onChange={(e)=>setMedicalIssue(e.target.value)} className='p-2 h-[100px] rounded outline-0 border border-gray-500' name="userdescription" id="" placeholder='Enter Brief Description of you health problem'></textarea>
                    </label>
                  </div>
                  <DialogFooter>
                    <DialogClose render={<Button variant="outline" />}>
                      Cancel
                    </DialogClose>
                    <Button type="submit" disabled={loading}> 
                      {loading ? "Redirecting..." : `Pay ${slot.consultation_fee}`}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>            
        </>
    );
};

export default AppointmentDialog;