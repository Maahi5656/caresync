"use client"

import { useState, useEffect } from "react";

import { IUser } from "@/lib/types/users";
import DoctorInfoTable from "@/components/admin/DoctorInfoTable";

const DoctorVerificationPage = () => {

  const [doctor, setDoctor] = useState<IUser[]>([]);
  const userType = "operator";


  useEffect(()=>{
      const fetchDoctorInfo=async()=>{

        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/${userType}`);
        const userData: IUser[] = await response.json();
        setDoctor(userData);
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
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
          <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-4 flex items-center gap-3">
            <div className="w-11 h-11 bg-blue-100 rounded-full flex items-center justify-center text-xl">🩺</div>
            <div>
                <p className="text-xs text-slate-500">Total Doctors</p>
                <h2 className="text-2xl font-extrabold text-[#102d55]">5</h2>
            </div>
          </div>
          <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-4 flex items-center gap-3">
            <div className="w-11 h-11 bg-emerald-100 rounded-full flex items-center justify-center text-xl">✔️</div>
            <div>
                <p className="text-xs text-slate-500">Total Approved Doctors</p>
                <h2 className="text-2xl font-extrabold text-[#102d55]">2</h2>
            </div>
          </div>
          <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-4 flex items-center gap-3">
            <div className="w-11 h-11 bg-purple-100 rounded-full flex items-center justify-center text-xl">⏳</div>
            <div>
                <p className="text-xs text-slate-500">Total Pending Applications</p>
                <h2 className="text-2xl font-extrabold text-[#102d55]">18</h2>
            </div>
          </div>
          <div className="bg-white border border-blue-100 rounded-xl shadow-sm p-4 flex items-center gap-3">
            <div className="w-11 h-11 bg-red-100 rounded-full flex items-center justify-center text-xl">🚫</div>
            <div>
                <p className="text-xs text-slate-500">Blocked Users</p>
                <h2 className="text-2xl font-extrabold text-[#102d55]">4</h2>
            </div>
          </div>
        </section>
        <DoctorInfoTable users={doctor} />
      </main>
    </>
  );
};

export default DoctorVerificationPage;
