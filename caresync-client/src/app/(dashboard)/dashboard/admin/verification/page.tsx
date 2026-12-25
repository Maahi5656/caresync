"use client"

import { useState, useEffect } from "react";

import { IUser } from "@/lib/types/users";
import DoctorInfoTable from "@/components/admin/DoctorInfoTable";
import DoctorCountCard from "@/components/admin/DoctorCountCard";

const DoctorVerificationPage = () => {

  const [doctor, setDoctor] = useState<IUser[]>([]);
  const [loading, setLoading] = useState(true);
  const userType = "operator";

  useEffect(()=>{
    const fetchDoctorInfo=async()=>{
      try{
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/type/${userType}`);
        const userData: IUser[] = await response.json();
        setDoctor(userData);
      }catch(error){
        console.error("Failed to fetch data:", error);
      }finally{
        setLoading(false);
      }
    }
    fetchDoctorInfo(); 

  }, []);

  return (
    <>
      <main className="w-full px-4 py-6">
        <header className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 bg-white rounded-xl shadow flex items-center justify-center text-2xl">👥</div>
          <div>
              <h1 className="text-xl font-extrabold text-[#102d55]">Doctor Management & Verification</h1>
              <p className="text-sm text-slate-500">View your lists of doctors</p>
          </div>
        </header>
        <DoctorCountCard user={doctor} />
        {
          loading ? (
            <p>Loading data...</p>
          ) : doctor.length > 0 && (
            <DoctorInfoTable users={doctor} />
          )
        }
        
      </main>
    </>
  );
};

export default DoctorVerificationPage;
