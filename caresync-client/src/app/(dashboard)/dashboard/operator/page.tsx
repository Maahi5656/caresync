"use client"

import { authClient } from "@/lib/auth-client";

import WelcomeCard from "@/components/doctor/WelcomeCard";

const OperatorDashboardPage = () => {

    const { data:session, isPending } = authClient.useSession();
    const userId = session?.user.id;

    if (isPending) {
        return <p>Loading...</p>;
    }

    console.log("User ID", userId);

    return (
      <section className="p-4 md:p-8 w-full">
        <WelcomeCard userId={userId as string} />
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <section className="panel p-5 xl:col-span-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-bold text-[#102d54]">Todays Schedule</h2>
                <p className="text-xs text-slate-400">Your upcoming consultations</p>
              </div>
              <a href="#" className="text-xs text-blue-600 font-semibold">View calendar →</a>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-3 py-3 border-b border-slate-100 last:border-0">
                <span className="text-xs font-semibold text-slate-500 w-16">09:00 AM</span>
                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 grid place-items-center text-xs font-bold">S</span>
                <span className="text-sm font-semibold flex-1">Sarah Khan</span>
                <span className="text-[11px] px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">Online</span>
              </div>
              <div className="flex items-center gap-3 py-3 border-b border-slate-100 last:border-0">
                <span className="text-xs font-semibold text-slate-500 w-16">09:30 AM</span>
                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 grid place-items-center text-xs font-bold">D</span>
                <span className="text-sm font-semibold flex-1">David Wilson</span>
                <span className="text-[11px] px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">In-Person</span>
              </div>
              <div className="flex items-center gap-3 py-3 border-b border-slate-100 last:border-0">
                <span className="text-xs font-semibold text-slate-500 w-16">10:00 AM</span>
                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 grid place-items-center text-xs font-bold">F</span>
                <span className="text-sm font-semibold flex-1">Fatima Ahmed</span>
                <span className="text-[11px] px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">Online</span>
              </div>
              <div className="flex items-center gap-3 py-3 border-b border-slate-100 last:border-0">
              </div>
            </div>
          </section>
          <section className="panel p-5 xl:col-span-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-bold text-[#102d54]">Patient Queue</h2>
                <p className="text-xs text-slate-400">Patients requiring attention</p>
              </div>
              <a href="#" className="text-xs text-blue-600 font-semibold">View all →</a>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 grid place-items-center text-xs font-bold">A</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">Ayesha Rahman</p>
                  <p className="text-xs text-slate-400">09:00 AM</p>
                </div>
                <span className="text-[10px] px-2 py-1 rounded-full bg-blue-100 text-blue-700">In Queue</span>
                <button className="border border-blue-200 text-blue-700 text-xs rounded-lg px-2.5 py-1.5">View</button>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 grid place-items-center text-xs font-bold">N</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">Nusrat Jahan</p>
                  <p className="text-xs text-slate-400">09:30 AM</p>
                </div>
                <span className="text-[10px] px-2 py-1 rounded-full bg-amber-100 text-amber-700">Waiting</span>
                <button className="border border-blue-200 text-blue-700 text-xs rounded-lg px-2.5 py-1.5">View</button>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 grid place-items-center text-xs font-bold">I</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">Imran Hossain</p>
                  <p className="text-xs text-slate-400">10:00 AM</p>
                </div>
                <span className="text-[10px] px-2 py-1 rounded-full bg-emerald-100 text-emerald-700">In Consultation</span>
                <button className="border border-blue-200 text-blue-700 text-xs rounded-lg px-2.5 py-1.5">View</button>
              </div>
            </div>
      </section>
    </div>
  </section>
  ); 
};

export default OperatorDashboardPage;