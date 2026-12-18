"use client"

import Link from 'next/link'
import { redirect } from 'next/navigation';

import { UserRole } from '@/lib/types/users';
import { authClient } from '@/lib/auth-client';

import { Button } from "./ui/button";

interface UserTypeMenu{
    id: string,
    name: string,
    url: string
}

const navItemByRole: Record<UserRole, UserTypeMenu[]> = {
    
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

const Sidebar = () => {

    const { data:session } = authClient.useSession();

    if(!session?.user){
        return null;
    }

    const role = session.user.userType;

    const signOut=async()=>{
        await authClient.signOut();
        redirect('/');
    }

    return (
            <aside id="sb" className="fixed lg:static inset-y-0 left-0 z-50 w-64 shrink-0 bg-gray-900 text-gray-200 p-5 flex flex-col -translate-x-full lg:translate-x-0 transition-transform">
                <Link href="#" className="text-xl font-extrabold text-white mb-6">
                    <span className="grid place-items-center w-9 h-9 rounded-xl bg-blue-600 text-white">✚</span>Care<span className="text-blue-600">Sync</span>
                </Link>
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