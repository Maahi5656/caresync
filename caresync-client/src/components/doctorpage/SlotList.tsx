"use client"

import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

import { ConsultationSlot } from '@/lib/types/slot';
import { IUser, User } from "@/lib/types/users";

import AppointmentDialog from './AppointmentDialog';


const SlotList = ({patient, doctor, slots}:{ patient: User|undefined, doctor: IUser, slots: ConsultationSlot[]}) => {

    const router = useRouter()

    console.log("Slot", slots); 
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

    const today = new Date();

    const handleBooking=()=>{

        // if(patient?.id === doctor._id){
        //     toast.error("You Are Not Allowed To Book Your Own Slot");
        //     return;
        // }

        if(!patient){
            toast.info("Please Login To Book Appointment");
            router.push('/signin');
        }
    }

    return (
        <>
            <section id="available-slots" className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 mt-6">
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
                    <div>
                        <h2 className="text-xl font-bold">
                            📅 Available Appointment Slots
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            Select your preferred date and available consultation time.
                        </p>
                    </div>
                    {/* <div>
                        <label className="text-sm font-semibold mr-2">
                            Select Date:
                        </label>
                        <input
                            type="date"
                            id="appointment-date"
                            // min={new Date().toISOString().split("T")[0]}
                            className="border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200"
                        />
                    </div> */}
                </div>
                <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 mb-5">
                    <p className="text-sm font-semibold">
                        {
                            today.toLocaleDateString("en-US", {
                                weekday: "long",
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                            })
                        }
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                        { slots.length } available appointment slots
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                    {
                        slots.length > 0 ? slots.map((slot)=>(
                            <div key={slot._id} className="border border-slate-200 rounded-xl p-3 hover:border-primary hover:shadow-md transition">
                                <div className="flex items-center justify-between gap-2 mb-3">
                                    <p className="font-bold text-sm">
                                        🕒 {formatTime(slot.start_time)} - {formatTime(slot.end_time)}
                                    </p>
                                    <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
                                        { slot.consultation_mode }
                                    </span>
                                </div>
                                <p className="text-xs text-slate-500 mb-3">
                                    Consultation Fee: ৳{slot.consultation_fee}
                                </p>
                                {
                                    patient ? (
                                        <AppointmentDialog patient={patient} doctor={doctor} slot={slot} />
                                    ) : (
                                        <button onClick={handleBooking} className="w-full bg-primary hover:bg-blue-700 text-white text-sm font-bold py-2.5 rounded-lg transition cursor-pointer">
                                            Book Now
                                        </button>
                                    )
                                }
                                
                            </div>
                        )) : (
                            <div className='text-left'>
                                <p>No Slots Available For Today</p>
                            </div>
                        )
                    }
                </div>
            </section>            
        </>
    );
};

export default SlotList;