"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"

import { IUser } from "@/lib/types/users";

const WelcomeCard = ({userId}:{userId:string}) => {

    const [userInfo, setUserInfo] = useState<IUser>(); 

    useEffect(()=>{

      const fetchUser=async()=>{
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/operator/${userId}`);
        const result = await response.json();

        setUserInfo(result.data);
      }

      fetchUser();

    }, [userId]);

    console.log('user', userInfo)

    return (
        <>
            <div className="flex flex-col lg:flex-col gap-4 mb-5">
              <div className="panel overflow-hidden flex-1 min-h-[145px] mb-5 relative bg-gradient-to-r from-blue-50 via-white to-cyan-50 flex items-center px-6">
                <div className="relative z-10">
                  <p className="text-sm text-blue-600 font-semibold">CareSync Doctor Portal</p>
                  <h1 className="text-2xl md:text-3xl font-extrabold text-[#102d54] mt-2">Welcome back, { userInfo?.name }</h1>
                  <p className="text-sm text-slate-500 mt-1">Provide the best care for your patients.</p>
                </div>
                <div className="absolute right-5 -bottom-4 opacity-20 text-blue-400">
                  <i data-lucide="activity" className="w-40 h-40"></i>
                </div>
                <div className="hidden sm:grid w-24 h-24 rounded-full bg-blue-100 text-blue-500 place-items-center ml-auto mr-10">
                  <i data-lucide="stethoscope" className="w-full h-full rounded">
                    <img className="doctor-photo" src={userInfo?.image as string} alt={userInfo?.name as string} />
                  </i>
                </div>
              </div>
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 flex-[1.5]">
                <article className="panel p-4 flex items-center gap-4 min-w-0">
                  <div className="metric-icon bg-blue-50 text-blue-600">
                    <i data-lucide="calendar-days" className="w-6 h-6"></i>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs md:text-sm text-slate-500">Upcoming Appointments</p>
                    <p className="text-xl md:text-2xl font-extrabold text-[#102d54] mt-0.5">5</p>
                  </div>
                </article>
                <article className="panel p-4 flex items-center gap-4 min-w-0">
                  <div className="metric-icon bg-emerald-50 text-emerald-600"><i data-lucide="users" className="w-6 h-6"></i></div>
                  <div className="min-w-0"><p className="text-xs md:text-sm text-slate-500">Total Patients</p><p className="text-xl md:text-2xl font-extrabold text-[#102d54] mt-0.5">1,248</p></div>
                </article>
                <article className="panel p-4 flex items-center gap-4 min-w-0">
                  <div className="metric-icon bg-violet-50 text-violet-600"><i data-lucide="wallet" className="w-6 h-6"></i></div>
                  <div className="min-w-0"><p className="text-xs md:text-sm text-slate-500">Total Earnings</p><p className="text-xl md:text-2xl font-extrabold text-[#102d54] mt-0.5">৳2,48,500</p></div>
                </article>
                <article className="panel p-4 flex items-center gap-4 min-w-0">
                  <div className="metric-icon bg-amber-50 text-amber-600"><i data-lucide="star" className="w-6 h-6"></i></div>
                  <div className="min-w-0"><p className="text-xs md:text-sm text-slate-500">Average Rating</p><p className="text-xl md:text-2xl font-extrabold text-[#102d54] mt-0.5">4.8</p></div>
                </article>
              </div>
            </div>
        </>
    );
};

export default WelcomeCard;