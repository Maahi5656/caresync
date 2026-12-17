"use client"

import Link from 'next/link'

import { Button } from "./ui/button";

const navItemByRole = {
    
    patient: [
        { id: "dashboard", name: "Overview", url: "/dashboard/patient" },
        { id: "appointment", name: "My Appointment", url: "/dashboard/patient/appointemnt" },
        { id: "payment", name: "Payment History", url: "/dashboard/patient/payment" },
        { id: "profile", name: "My Profile", url: "/dashboard/patient/profile" }
    ],

    operator: [
        { id: "dashboard", name: "Overview", url: "/dashboard/operator" },
        { id: "schedule", name: "My Schedule", url: "/dashboard/operator/schedule" },
        { id: "patient-queue", name: "Patient Queue", url: "/dashboard/operator/queue" }, 
        { id: "analytics", name: "Analytics & Earning", url: "/dashboard/operator/analytics"},
        { id: "profile", name: "My Profile", url: "/dashboard/operator/profile" }
    ],

    admin: [
        { id: "dashboard", name: "Overview", url: "/dashboard/admin" },
        { id: "verification", name: "Doctor Verification & Management", url: "/dashboard/admin/verification" },
        { id: "analytics", name: "Global Overview Analytics", url: "/dashboard/admin/analytics" },
        { id: "transactions", name: "Transaction Audit", url: "/dashboard/admin/transaction" },
    ]
};

import React from 'react';

const Sidebar = () => {

    const role = "patient";

    const signOut=async()=>{

    }

    return (
            <aside id="sb" className="fixed lg:static inset-y-0 left-0 z-50 w-64 shrink-0 bg-gray-900 text-gray-200 p-5 flex flex-col -translate-x-full lg:translate-x-0 transition-transform">
                <Link href="#" className="text-xl font-extrabold text-white mb-6">🍕 PizzaHub</Link>
                <nav id="side" className="space-y-1 text-sm flex-1">
                    {
                        navItemByRole[role].map((item)=>(
                            <Link key={item.id} href={item.url} className="flex gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-800"><span>📋</span>{ item.name }</Link>
                        ))
                    }
                </nav>
                <Button onClick={signOut} className="text-sm px-3 py-2 hover:text-white">↩ Logout</Button>
            </aside>
    );
};

export default Sidebar;