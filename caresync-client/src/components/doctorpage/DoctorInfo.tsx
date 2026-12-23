"use client"

import { useState, useEffect } from "react";
import Image from "next/image";

import { IUser } from "@/lib/types/users";

const DoctorInfo = ({user}:{user: IUser}) => {

    return (
        <>
            <section className="bg-gradient-to-r from-blue-100 via-blue-50 to-cyan-50 rounded-2xl overflow-hidden shadow-sm border border-blue-100">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center px-2">
                    <div className="lg:col-span-3 flex justify-start items-end py-2">
                        <img src={user?.image as string} alt={user?.name} className="w-full h-full object-cover object-top rounded-2xl" />
                    </div>
                    <div className="lg:col-span-6 px-3">
                        <h1 className="text-3xl text-black md:text-4xl font-bold mb-2">
                            {user?.name}
                        </h1>
                        <p className="text-xl font-semibold text-primary flex items-center gap-2">
                            🩺 {user?.specialization}
                        </p>
                        <div className="flex flex-wrap gap-5 mt-6 text-sm">
                            <div className="flex items-center gap-2 border-r border-blue-200 pr-5">
                                {/* <span className="text-xl">🏥</span> */}
                                <span className="text-xl">📧</span>
                                <div>
                                    <p className="font-bold">{ user?.email }</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 border-r border-blue-200 pr-5">
                                <span className="text-xl">📱</span>
                                <div>
                                    <p className="font-bold">{ user?.contactNumber }</p>
                                </div>
                            </div>
                        </div>
                            
                    </div>
                </div>
            </section>  
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-5">
                <aside className="lg:col-span-3">
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                        <h2 className="text-xl font-bold mb-6">
                            Doctor Information
                        </h2>
                        <div className="flex gap-3 mb-5">
                            <span className="text-2xl text-primary">🩺</span>
                            <div>
                                <p className="font-semibold">Specialty</p>
                                <p className="text-sm text-slate-500">{user?.specialization}</p>
                            </div>
                        </div>
                        {/* <div className="flex gap-3 mb-5">
                            <span className="text-2xl text-primary">📅</span>
                            <div>
                                <p className="font-semibold">Experience</p>
                                <p className="text-sm text-slate-500">12+ Years</p>
                            </div>
                        </div> */}
                        <div className="flex gap-3 mb-5">
                            <span className="text-2xl text-primary">🏥</span>
                            <div>
                                <p className="font-semibold">Clinic Affiliation</p>
                                <p className="text-sm text-slate-500">{ user?.clinic }</p>
                            </div>
                        </div>
                        <div className="flex gap-3 mb-5">
                            <span className="text-2xl text-primary">📍</span>
                            <div>
                                <p className="font-semibold">Location</p>
                                <p className="text-sm text-slate-500">{ user?.address }</p>
                            </div>
                        </div>
                        <hr className="my-5 border-slate-200" />
                        <div className="mt-6 bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
                            <p className="text-emerald-700 font-bold">
                                ✓ 100% Verified
                            </p>
                            <p className="text-xs text-slate-500 mt-1">
                                Credentials & License Verified
                            </p>
                        </div>
                    </div>
                </aside>
                <div className="lg:col-span-9 space-y-4">
                    <section id="about-doctor" className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                        <h2 className="text-xl font-bold mb-4">
                            👨‍⚕️ About
                        </h2>
                        <p className="text-sm leading-7 text-slate-600">{ user?.bio }</p>
                    </section>
                    <section id="medical-background" className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                        <h2 className="text-xl font-bold mb-5">
                            🎓 Medical Qualifications & Background
                        </h2>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <span className="text-emerald-500 text-xl">✓</span>
                                <div>
                                    <p className="font-semibold">
                                        { user?.medical_degree }
                                    </p>
                                    <p className="text-sm text-slate-500">
                                        { user?.medical_institution }
                                    </p>
                                </div>
                            </div>
                            {/* <div className="flex items-start gap-3">
                                <span className="text-emerald-500 text-xl">✓</span>
                                <div>
                                    <p className="font-semibold">
                                        Professional Membership
                                    </p>
                                    <p className="text-sm text-slate-500">
                                        Bangladesh Cardiac Society
                                    </p>
                                </div>
                            </div> */}
                        </div>
                    </section>
                </div>
            </section>          
        </>
    );
};

export default DoctorInfo;