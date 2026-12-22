 import React from 'react';

 import '../../../dashboard.css'
 
 const AdminDashboardPage = () => {
    return (
      <section className="p-4 md:p-8 w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <div className="flex items-center gap-3">
              <div>
                <h1 className="text-2xl font-extrabold text-[#102d54]">Welcome, Admin!</h1>
                <p className="text-sm text-slate-500">Here is what is happening on CareSync today.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-5">
          <article className="panel p-4 flex items-center gap-4 min-w-0">
            <div className="min-w-0"><p className="text-xs md:text-sm text-slate-500">Total Users</p><p className="text-xl md:text-2xl font-extrabold text-[#102d54] mt-0.5">24,850</p></div>
          </article>
          <article className="panel p-4 flex items-center gap-4 min-w-0">
            <div className="min-w-0"><p className="text-xs md:text-sm text-slate-500">Verified Doctors</p><p className="text-xl md:text-2xl font-extrabold text-[#102d54] mt-0.5">1,240</p></div>
          </article>
          <article className="panel p-4 flex items-center gap-4 min-w-0">
            <div className="min-w-0"><p className="text-xs md:text-sm text-slate-500">Total Revenue</p><p className="text-xl md:text-2xl font-extrabold text-[#102d54] mt-0.5">৳ 5,24,700</p></div>
          </article>
          <article className="panel p-4 flex items-center gap-4 min-w-0">
            <div className="min-w-0"><p className="text-xs md:text-sm text-slate-500">Active Appointments</p><p className="text-xl md:text-2xl font-extrabold text-[#102d54] mt-0.5">486</p></div>
          </article>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <section className="panel p-5 xl:col-span-4">
            <h2 className="font-bold text-[#102d54]">Total Specialties</h2>
            <div className="mt-5 space-y-2 text-xs">
              <div className="flex justify-between">
                <span>Cardiology</span>
                <b>32%</b>
              </div>
              <div className="flex justify-between">
                <span>Neurology</span>
                <b>28%</b>
              </div>
            <div className="flex justify-between">
              <span>Pediatrics</span>
              <b>22%</b>
            </div>
            <div className="flex justify-between">
              <span>Others</span>
              <b>18%</b>
            </div>
          </div>
        </section>
        <section className="panel p-5 xl:col-span-4">
          <div className="flex justify-between mb-4">
            <h2 className="font-bold text-[#102d54]">Recent Activities</h2>
            <a className="text-xs text-blue-600" href="#">View all</a>
          </div>
          <div className="space-y-4 text-xs">
            <div className="flex gap-2">
              <span className="w-8 h-8 rounded-full bg-violet-50 text-violet-600 grid place-items-center shrink-0">
                <i data-lucide="user-plus" className="w-4 h-4"></i>
              </span>
            <div>
              <b>New doctor application</b>
              <p className="text-slate-400">Dr. Ayesha Rahman · 2 min ago</p>
            </div>
          </div>
          <div className="flex gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 grid place-items-center shrink-0">
              <i data-lucide="wallet" className="w-4 h-4"></i>
            </span>
          <div>
            <b>Payment received</b>
            <p className="text-slate-400">৳1,500 · 5 min ago</p>
          </div>
        </div>
        <div className="flex gap-2">
          <span className="w-8 h-8 rounded-full bg-rose-50 text-rose-600 grid place-items-center shrink-0">
            <i data-lucide="user-round" className="w-4 h-4"></i>
          </span>
          <div>
            <b>New user registered</b>
            <p className="text-slate-400">8 min ago</p>
          </div>
        </div>
        <div className="flex gap-2">
          <span className="w-8 h-8 rounded-full bg-cyan-50 text-cyan-600 grid place-items-center shrink-0">
            <i data-lucide="calendar-check" className="w-4 h-4"></i>
          </span>
          <div>
            <b>Appointment completed</b>
            <p className="text-slate-400">Dr. Sarah Khan · 12 min ago</p>
          </div>
        </div>
      </div>
    </section>
    <section className="panel p-5 xl:col-span-4">
      <div className="flex justify-between mb-4">
        <h2 className="font-bold text-[#102d54]">Pending Actions</h2>
        <a href="#" className="text-xs text-blue-600">View all</a>
      </div>
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 grid place-items-center">
            <i data-lucide="file-check" className="w-4 h-4"></i>
          </span>
          <div className="flex-1">
            <b className="text-lg">18</b>
            <p className="text-xs text-slate-500">Doctor verifications</p>
          </div>
        </div>
        <button className="w-full rounded-lg border border-blue-200 text-blue-700 text-xs font-semibold py-2">Review Now</button>
        <div className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 grid place-items-center">
            <i data-lucide="wallet" className="w-4 h-4"></i>
          </span>
          <div className="flex-1">
            <b className="text-lg">7</b>
            <p className="text-xs text-slate-500">Refund requests</p>
          </div>
        </div>
        <button className="w-full rounded-lg border border-blue-200 text-blue-700 text-xs font-semibold py-2">Review Requests</button>
        <div className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-xl bg-violet-50 text-violet-600 grid place-items-center">
            <i data-lucide="message-circle" className="w-4 h-4"></i>
          </span>
          <div className="flex-1">
            <b className="text-lg">3</b>
            <p className="text-xs text-slate-500">Support tickets</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</section>
    );
 };
 
 export default AdminDashboardPage;