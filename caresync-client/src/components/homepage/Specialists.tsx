"use client"

import Link from 'next/link'
import { useState, useEffect } from 'react';

import { IUser } from "@/lib/types/users";

const Specialists = () => {

    const [doctors, setDoctors] = useState<IUser[]>([]);

    useEffect(()=>{
        const fetchDoctors = async() => {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/status/departments`);

            const data: IUser[] = await response.json();

            setDoctors(data); 
        }

        fetchDoctors();

    }, []);

    return (
        <>
            <section className="section-pad" id="specialists">
                <div className="container">
                    <div className="flex items-end justify-between">
                        <div>
                            <span className="eyebrow">Meet our experts</span>
                            <h2 className="section-title mt-2">Featured Medical Specialists</h2>
                        </div>
                        <Link href="/doctor" className="text-sm font-bold text-blue-700">View all doctors →</Link>
                    </div>
                    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {
                            doctors.map((doctor:IUser)=>(
                                <article className="soft-card p-5 text-center" key={doctor._id}>
                                    <img className="doctor-photo" src={doctor.image as string} alt={doctor.name} />
                                    <h3 className="mt-4 font-bold">Dr. { doctor.name }</h3>
                                    <p className="text-sm text-slate-500">{ doctor.specialization }</p>
                                </article>
                            ))
                        }
                    </div>
                </div>
            </section>            
        </>
    );
};

export default Specialists;