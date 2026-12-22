"use client";
import Link from "next/link";
import Image from "next/image";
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

import { IUser } from "@/lib/types/users";

const DoctorInfoModal = ({user}:{user: IUser}) => {
    
    const [open, setOpen] = useState(false);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setOpen(false);
    };

    return (
        <Dialog onOpenChange={setOpen} open={open}>
            <DialogTrigger render={   
                <Button className="mx-1.5 border border-blue-200 bg-transparent text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg font-bold cursor-pointer">
                    View
                </Button>
            }>
          </DialogTrigger>
          <DialogContent className="sm:max-w-sm">
            {/* Inside the content: it renders in a portal, so a form around the
                whole dialog would hold neither the fields nor the Save button. */}
            <form className="contents" onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>Doctor profile</DialogTitle>
                <hr />
                {/* <DialogDescription>
                  Make changes to your profile here. Click save when you&apos;re
                  done.
                </DialogDescription> */}
              </DialogHeader>
              <div className="flex flex-col gap-4">
                <label className="flex flex-col gap-2 text-sm">
                    <img src={user.image as string} className="rounded" width={150} height={150} />
                </label>
                <label className="flex flex-col gap-2 text-sm">
                    <b>Name: <span>{ user.name }</span></b>
                </label>
                <label className="flex flex-col gap-2 text-sm">
                    <b>Email: <span>{ user.email }</span></b>
                </label>
                <label className="flex flex-col gap-2 text-sm">
                    <b>Contact Number: <span>{ user.contactNumber }</span></b>
                    
                </label>
                <label className="flex flex-col gap-2 text-sm">
                    <b>Designation: <span>{ user.specialization }</span></b>
                   
                </label>
                <label className="flex flex-col gap-2 text-sm">
                    <b>Clinic Affiliation: <span>{ user.clinic }</span></b>
                </label>
                <label className="flex flex-col gap-2 text-sm">
                    <b>Degree: <span><Link className="text-[15px] font-semibold text-blue-700 hover:underline" target="_blank" href={`${user.certificate_url}`}>link</Link></span></b>
                    
                </label>
                <label className="flex flex-col gap-2 text-sm">
                    <b>Medical College: <span>{ user.clinic }</span></b>            
                </label>
                {/* <label className="flex flex-col gap-2 text-sm">
                    Duration
                    <span>{ user.institution_start_date } - { user.institution_end_date }</span>
                </label> */}
              </div>
              <DialogFooter>
                {/* <DialogClose render={<Button variant="outline" />}>
                  Cancel
                </DialogClose> */}
                {/* <Button type="submit">Save changes</Button> */}
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
    );
};

export default DoctorInfoModal;