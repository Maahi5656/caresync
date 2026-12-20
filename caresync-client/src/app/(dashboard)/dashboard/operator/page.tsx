import React from 'react';

const OperatorDashboardPage = () => {
    return (
      <section className="p-4 md:p-8 w-full">
<div className="flex flex-col lg:flex-row gap-4 mb-5">
  <div className="panel overflow-hidden flex-1 min-h-[145px] mb-5 relative bg-gradient-to-r from-blue-50 via-white to-cyan-50 flex items-center px-6"><div className="relative z-10"><p className="text-sm text-blue-600 font-semibold">CareSync Doctor Portal</p><h1 className="text-2xl md:text-3xl font-extrabold text-[#102d54] mt-2">Welcome back, Dr. Sarah Khan!</h1><p className="text-sm text-slate-500 mt-1">Provide the best care for your patients.</p></div><div className="absolute right-5 -bottom-4 opacity-20 text-blue-400"><i data-lucide="activity" className="w-40 h-40"></i></div><div className="hidden sm:grid w-24 h-24 rounded-full bg-blue-100 text-blue-500 place-items-center ml-auto mr-10"><i data-lucide="stethoscope" className="w-12 h-12"></i></div></div>
  <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 flex-[1.5]">

    <article className="panel p-4 flex items-center gap-4 min-w-0">
      <div className="metric-icon bg-blue-50 text-blue-600"><i data-lucide="calendar-days" className="w-6 h-6"></i></div>
      <div className="min-w-0"><p className="text-xs md:text-sm text-slate-500">Upcoming Appointments</p><p className="text-xl md:text-2xl font-extrabold text-[#102d54] mt-0.5">5</p></div>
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
<div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
  <section className="panel p-5 xl:col-span-4"><div className="flex items-center justify-between mb-4"><div><h2 className="font-bold text-[#102d54]">Todays Schedule</h2><p className="text-xs text-slate-400">Your upcoming consultations</p></div><a href="#" className="text-xs text-blue-600 font-semibold">View calendar →</a></div><div className="space-y-1">
<div className="flex items-center gap-3 py-3 border-b border-slate-100 last:border-0"><span className="text-xs font-semibold text-slate-500 w-16">09:00 AM</span><span className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 grid place-items-center text-xs font-bold">S</span><span className="text-sm font-semibold flex-1">Sarah Khan</span><span className="text-[11px] px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">Online</span></div><div className="flex items-center gap-3 py-3 border-b border-slate-100 last:border-0"><span className="text-xs font-semibold text-slate-500 w-16">09:30 AM</span><span className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 grid place-items-center text-xs font-bold">D</span><span className="text-sm font-semibold flex-1">David Wilson</span><span className="text-[11px] px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">In-Person</span></div><div className="flex items-center gap-3 py-3 border-b border-slate-100 last:border-0"><span className="text-xs font-semibold text-slate-500 w-16">10:00 AM</span><span className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 grid place-items-center text-xs font-bold">F</span><span className="text-sm font-semibold flex-1">Fatima Ahmed</span><span className="text-[11px] px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">Online</span></div><div className="flex items-center gap-3 py-3 border-b border-slate-100 last:border-0"><span className="text-xs font-semibold text-slate-500 w-16">10:30 AM</span><span className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 grid place-items-center text-xs font-bold">M</span><span className="text-sm font-semibold flex-1">Mohammad Ali</span><span className="text-[11px] px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">In-Person</span></div>
</div></section>
<section className="panel p-5 xl:col-span-4"><div className="flex items-center justify-between mb-4"><div><h2 className="font-bold text-[#102d54]">Patient Queue</h2><p className="text-xs text-slate-400">Patients requiring attention</p></div><a href="#" className="text-xs text-blue-600 font-semibold">View all →</a></div><div className="space-y-4">
<div className="flex items-center gap-2"><span className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 grid place-items-center text-xs font-bold">A</span><div className="flex-1 min-w-0"><p className="text-sm font-semibold truncate">Ayesha Rahman</p><p className="text-xs text-slate-400">09:00 AM</p></div><span className="text-[10px] px-2 py-1 rounded-full bg-blue-100 text-blue-700">In Queue</span><button className="border border-blue-200 text-blue-700 text-xs rounded-lg px-2.5 py-1.5">View</button></div><div className="flex items-center gap-2"><span className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 grid place-items-center text-xs font-bold">N</span><div className="flex-1 min-w-0"><p className="text-sm font-semibold truncate">Nusrat Jahan</p><p className="text-xs text-slate-400">09:30 AM</p></div><span className="text-[10px] px-2 py-1 rounded-full bg-amber-100 text-amber-700">Waiting</span><button className="border border-blue-200 text-blue-700 text-xs rounded-lg px-2.5 py-1.5">View</button></div><div className="flex items-center gap-2"><span className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 grid place-items-center text-xs font-bold">I</span><div className="flex-1 min-w-0"><p className="text-sm font-semibold truncate">Imran Hossain</p><p className="text-xs text-slate-400">10:00 AM</p></div><span className="text-[10px] px-2 py-1 rounded-full bg-emerald-100 text-emerald-700">In Consultation</span><button className="border border-blue-200 text-blue-700 text-xs rounded-lg px-2.5 py-1.5">View</button></div>
</div></section>
</div>

</section>
    ); 
};

export default OperatorDashboardPage;