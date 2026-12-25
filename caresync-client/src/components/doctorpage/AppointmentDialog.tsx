"use client"

import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

import { type FormEvent, useState } from "react";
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

const AppointmentDialog = ({patient, doctor, slots}:{ patient: User|undefined, doctor: IUser, slots: ConsultationSlot[]}) => {

    const [open, setOpen] = useState(false);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if(patient?.id === doctor._id){
            toast.error("You Are Not Allowed To Book Your Own Slot");
            setOpen(false);
            return;
        }

        setOpen(false);
    }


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
                  <div className="flex flex-col gap-4">
                    <label className="flex flex-col gap-2 text-sm">
                      Your Name
                      <input
                        className="h-9 rounded-lg border border-input bg-transparent px-3"
                        defaultValue="Pedro Duarte"
                        name="name"
                        type="text"
                      />
                    </label>
                    <label className="flex flex-col gap-2 text-sm">
                      Doctor Name
                      <input
                        className="h-9 rounded-lg border border-input bg-transparent px-3"
                        defaultValue="@peduarte"
                        name="username"
                        type="text"
                      />
                    </label>
                    <label className="flex flex-col gap-2 text-sm">
                      Duration
                      <input
                        className="h-9 rounded-lg border border-input bg-transparent px-3"
                        defaultValue="@peduarte"
                        name="username"
                        type="text"
                      />
                    <label className="flex flex-col gap-2 text-sm">
                      Type
                      <input
                        className="h-9 rounded-lg border border-input bg-transparent px-3"
                        defaultValue="@peduarte"
                        name="username"
                        type="text"
                      />
                    </label>
                    </label>
                  </div>
                  <DialogFooter>
                    {/* <DialogClose render={<Button variant="outline" />}>
                      Cancel
                    </DialogClose> */}
                    <Button type="submit">Pay </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>            
        </>
    );
};

export default AppointmentDialog;