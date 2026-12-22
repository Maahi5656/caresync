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
                            doctors.length > 0 ? doctors.map((doctor:IUser)=>(
                                <article className="soft-card p-5 text-center" key={doctor._id}>
                                    <img className="doctor-photo" src={doctor.image as string} alt={doctor.name} />
                                    <h3 className="mt-4 font-bold">Dr. { doctor.name }</h3>
                                    <p className="text-sm text-slate-500">{ doctor.specialization }</p>
                                </article>
                            )) : (
                                <>
                                    <article className="soft-card p-5 text-center"><img className="doctor-photo" src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300" alt="Dr Sarah Khan" /><h3 className="mt-4 font-bold">Dr. Sarah Khan</h3><p className="text-sm text-slate-500">Cardiologist</p><p className="mt-2 text-sm text-amber-500">★★★★★ <span className="text-slate-500">4.9 (124 reviews)</span></p></article>
                                    <article className="soft-card p-5 text-center"><img className="doctor-photo" src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300" alt="Dr Ahmed Rahman" /><h3 className="mt-4 font-bold">Dr. Ahmed Rahman</h3><p className="text-sm text-slate-500">Neurologist</p><p className="mt-2 text-sm text-amber-500">★★★★★ <span className="text-slate-500">4.8 (100 reviews)</span></p></article>
                                    <article className="soft-card p-5 text-center"><img className="doctor-photo" src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300" alt="Dr Priya Sultana" /><h3 className="mt-4 font-bold">Dr. Priya Sultana</h3><p className="text-sm text-slate-500">Pediatrician</p><p className="mt-2 text-sm text-amber-500">★★★★★ <span className="text-slate-500">4.9 (90 reviews)</span></p></article>
                                    <article className="soft-card p-5 text-center"><img className="doctor-photo" src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300" alt="Dr Priya Saha" /><h3 className="mt-4 font-bold">Dr. Priya Saha</h3><p className="text-sm text-slate-500">Dermatologist</p><p className="mt-2 text-sm text-amber-500">★★★★☆ <span className="text-slate-500">4.7 (86 reviews)</span></p></article>
                                </>
                            )
                        }
                    </div>
                </div>
            </section>            
        </>
    );
};

export default Specialists;