"use client"

import Link from 'next/link'

const Header = () => {
    return (
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100">
            <div className="container h-[76px] flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 text-[22px] font-extrabold tracking-tight text-[#102d55]">
                    <span className="grid place-items-center w-9 h-9 rounded-xl bg-blue-600 text-white">✚</span>Care<span className="text-blue-600">Sync</span>
                </Link>
                <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
                    <Link className="hover:text-blue-600" href="/">Home</Link>
                    <Link className="hover:text-blue-600" href="#specialists">Find Specialists</Link>
                    <Link className="hover:text-blue-600" href="#clinics_and_department">Clinics & Departments</Link>
                    <Link className="hover:text-blue-600" href="#how-it-works">How It Works</Link>
                    <Link className="hover:text-blue-600" href="#">AI Health Assistant</Link>
                </nav>
                <div className="hidden md:block"><a href="doctors.html" className="btn-primary text-sm">Book Appointment <span>→</span></a></div>
                    <button data-menu-toggle className="md:hidden text-2xl text-[#102d55]" aria-label="Open menu">☰</button>
                </div>
                <div data-mobile-menu className="hidden md:hidden border-t bg-white px-5 py-4 space-y-3 text-sm font-semibold">
                    <a className="block" href="index.html">Home</a><a className="block" href="about.html">About Us</a><a className="block" href="doctors.html">Find Doctors</a><a className="block" href="contact.html">Contact</a><a className="btn-primary" href="doctors.html">Book Appointment</a>
                </div>
        </header>
    );
};

export default Header;