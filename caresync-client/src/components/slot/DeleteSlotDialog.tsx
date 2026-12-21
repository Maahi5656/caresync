"use client"

import { toast } from 'react-toastify';

import { Trash2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent, 
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"


import { Button } from "@/components/ui/button"

const DeleteSlotDialog = ({id}:{id:string}) => {

    const handleDelete=async()=>{
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/slot/${id}`,{
            method: "DELETE",
        });

        const data = await response.json();

        if(data){
            toast.success("You Have Successfully Deleted")
        }
    }

    return (
        <>
            <AlertDialog>
              <AlertDialogTrigger render={
                <Button variant="outline" className='text-[12px] font-semibold bg-red-600 text-white py-2 px-4 mx-1.5 cursor-pointer rounded'>
                  <Trash2 />
                  Delete
                </Button>}    
              />            
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your
                    account from our servers.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete}>Confirm</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>                 
        </>
    );
};

export default DeleteSlotDialog;