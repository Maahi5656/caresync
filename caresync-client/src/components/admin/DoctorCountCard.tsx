"use client"

import { useState, useEffect } from "react";

import { IUser } from "@/lib/types/users";

const DoctorCountCard = ({user}:{user: IUser[]}) => {

    const [approvedCount, setApprovedCount] = useState(0);
    const [pendingCount, setPendingCount] = useState(0);
    const [rejectedCount, setRejectedCount] = useState(0);

    const userType = "operator";

    useEffect(()=>{

        const findTotalDoctorByStatus=async()=>{
          try{
            const response1 = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/${userType}/status/pending`);
            const response2 = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/${userType}/status/approved`);
            const response3 = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/${userType}/status/rejected`);

            const pendingDoctors = await response1.json();
            const approvedDoctors = await response2.json();
            const rejectedDoctors = await response3.json();

            console.log("approvedDoctor", approvedDoctors);

            setPendingCount(pendingDoctors.length);
            setApprovedCount(approvedDoctors.length);
            setRejectedCount(rejectedDoctors.length);

          }catch(error){
            console.error("Failed to fetch data:", error);
          }
        }

        findTotalDoctorByStatus()
    }, [])


    return (
        <>
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
              <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-4 flex items-center gap-3">
                <div className="w-11 h-11 bg-blue-100 rounded-full flex items-center justify-center text-xl">🩺</div>
                <div>
                    <p className="text-xs text-slate-500">Total Applications</p>
                    <h2 className="text-2xl font-extrabold text-[#102d55]">{ user.length }</h2>
                </div>
              </div>
              <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-4 flex items-center gap-3">
                <div className="w-11 h-11 bg-emerald-100 rounded-full flex items-center justify-center text-xl">✔️</div>
                <div>
                    <p className="text-xs text-slate-500">Total Approved Doctors</p>
                    <h2 className="text-2xl font-extrabold text-[#102d55]">{ approvedCount }</h2>
                </div>
              </div>
              <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-4 flex items-center gap-3">
                <div className="w-11 h-11 bg-purple-100 rounded-full flex items-center justify-center text-xl">⏳</div>
                <div>
                    <p className="text-xs text-slate-500">Total Pending Applications</p>
                    <h2 className="text-2xl font-extrabold text-[#102d55]">{ pendingCount }</h2>
                </div>
              </div>
              <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-4 flex items-center gap-3">
                <div className="w-11 h-11 bg-red-100 rounded-full flex items-center justify-center text-xl">🚫</div>
                <div>
                    <p className="text-xs text-slate-500">Rejected Users</p>
                    <h2 className="text-2xl font-extrabold text-[#102d55]">{ rejectedCount }</h2>
                </div>
              </div>
            </section>            
        </>
    );
};

export default DoctorCountCard;