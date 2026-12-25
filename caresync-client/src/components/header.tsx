"use client"

import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";

import { Button } from "./ui/button";

import Link from 'next/link'
import { useState } from 'react';

const Header = () => {

    const [openNav, setOpenNav] = useState(false);

    const { data:session } = authClient.useSession();
    const user = session?.user;
    const userType = session?.user.userType;

    console.log(openNav);

    const handleNav=()=>{
        setOpenNav(!openNav);
    }

    const signOut=async()=>{
        await authClient.signOut();
        redirect('/');
    }

    return (
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100">
            <div className="container h-[76px] flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 text-[22px] font-extrabold tracking-tight text-[#102d55]">
                    <span className="grid place-items-center w-9 h-9 rounded-xl bg-blue-600 text-white">✚</span>Care<span className="text-blue-600">Sync</span>
                </Link>
                <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
                    <Link className="hover:text-blue-600" href="/">Home</Link>
                    <Link className="hover:text-blue-600" href="/#specialists">Find Specialists</Link>
                    <Link className="hover:text-blue-600" href="/#clinics_and_department">Clinics & Departments</Link>
                    <Link className="hover:text-blue-600" href="/#how-it-works">How It Works</Link>
                    <Link className="hover:text-blue-600" href="/ai-assistant">AI Health Assistant</Link>
                </nav>
                {
                    user ? (
                        <>
                            <div className="hidden md:block">
                                <Link className="text-sm font-semibold text-slate-600 px-2" href={`/dashboard/${userType}`}>Go To Dashboard</Link>
                                <Button onClick={signOut} className="btn-primary text-sm cursor-pointer">Logout <span>→</span></Button>
                            </div>
                        </>
                        )
                         : (
                            <>
                                <div className="hidden md:block">
                                    <Link href="/signin" className="btn-primary text-sm">Login <span>→</span></Link>
                                </div>                            
                            </>
                        )
                    
                }

                    <button onClick={handleNav} data-menu-toggle className="md:hidden text-2xl text-[#102d55] cursor-pointer" aria-label="Open menu">☰</button>
                </div>
                <div data-mobile-menu className={`${openNav ? "": "hidden" } md:hidden border-t bg-white px-5 py-4 space-y-3 text-sm font-semibold`}>
                    <Link className="block" href="/">Home</Link>
                    <Link className="block" href="/about">About Us</Link>
                    <Link className="block" href="/doctor">Find Doctors</Link>
                    <Link className="block" href="/contact">Contact</Link>
                    <Link className="btn-primary" href="/signin">Login</Link>
                </div>
        </header>
    );
};

export default Header;