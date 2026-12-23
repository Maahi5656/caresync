"use client"

import Link from 'next/link'
import { useState, useEffect } from 'react';

import { IUser } from "@/lib/types/users";

const DoctorList = () => {

    const [doctors, setDoctors] = useState<IUser[]>([]);
    const [loading, setLoading] = useState(true);

    const userType = "operator";
    const status = "approved";

    useEffect(()=>{
        const fetchDoctors = async() => {

            try{
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/operators/approved`);
                const data: IUser[] = await response.json();
                
                setDoctors(data);

            }catch(error){
                console.error("Failed to fetch data:", error);
            }finally{
                setLoading(false);
            }
        }

        fetchDoctors();

    }, []);
    return (
        <>
            <section className="section-pad">
                <div className="container grid gap-8 lg:grid-cols-[250px_1fr]">
                    <aside className="soft-card h-fit p-6">
                        <h2 className="text-lg font-extrabold">Filter By</h2>
                        <h3 className="mt-6 font-bold text-sm">Department</h3>
                        <div className="mt-3 space-y-3 text-sm text-slate-600">
                            <label className="flex gap-2"><input type="checkbox" data-department value="cardiology" />Cardiology</label>
                            <label className="flex gap-2"><input type="checkbox" data-department value="neurology" />Neurology</label>
                            <label className="flex gap-2"><input type="checkbox" data-department value="pediatrics" />Pediatrics</label>
                            <label className="flex gap-2"><input type="checkbox" data-department value="dermatology" />Dermatology</label>
                            <label className="flex gap-2"><input type="checkbox" data-department value="orthopedics" />Orthopedics</label>
                            <label className="flex gap-2"><input type="checkbox" data-department value="general" />General Medicine</label>
                        </div>
                        <h3 className="mt-7 font-bold text-sm">Consultation Fee</h3>
                        <div className="mt-3 space-y-3 text-sm text-slate-600">
                            <label className="flex gap-2"><input type="radio" name="fee" />Any</label>
                            <label className="flex gap-2"><input type="radio" name="fee" />৳0 – ৳50</label>
                            <label className="flex gap-2"><input type="radio" name="fee" />৳50 – ৳100</label>
                            <label className="flex gap-2"><input type="radio" name="fee" />৳100+</label>
                        </div>
                        <button className="btn-primary mt-7 w-full">Clear Filters</button>
                         {/* onClick="document.querySelectorAll('[data-department]').forEach(x=>x.checked=false);document.querySelector('[data-doctor-search]').value='';document.querySelector('[data-doctor-search]').dispatchEvent(new Event('input'))" */}
                    </aside>
                    <div>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h2 className="text-xl font-extrabold text-[#102d55]">All Doctors <span className="text-slate-400 text-base font-medium">({doctors.length})</span></h2>
                                <p className="mt-1 text-sm muted">Click The View Details Button To Choosing A Specialist For Your Consultation.</p>
                            </div>
                            <select data-sort className="input !w-auto text-sm">
                                <option value="rating">Sort by: Rating</option>
                                <option value="name">Sort by: Name</option>
                            </select>
                        </div>
                        <div data-doctor-grid className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                            {
                                loading ? (
                                    <p>Loading menu...</p>
                                ) :
                                doctors.length > 0 ? doctors.map((doctor:IUser)=>(
                                    <article key={doctor._id} data-doctor-card data-dept="cardiology" data-name="dr sarah khan" data-rating="4.9" className="soft-card p-5 text-center">
                                        <img className="doctor-photo" src={ doctor.image as string } alt={ doctor.name } />
                                        <h3 className="mt-4 font-bold">Dr. { doctor.name }</h3>
                                        <p className="text-sm muted">{ doctor.specialization }</p>
                                        {/* <p className="mt-2 text-sm text-amber-500">★★★★★ <span className="text-slate-500">4.9 (124 reviews)</span></p> */}
                                        {/* <p className="mt-3 font-bold">৳ <span className="font-normal text-slate-500">/ consultation</span></p> */}
                                        <Link href={`/doctor/${doctor._id}`} className="btn-primary mt-4 w-full">View Details</Link>
                                    </article>
                                )) : (
                                    <div className="w-full text-center">
                                        <p>No Data Available</p>
                                    </div>
                                )
                            } 
                        </div>
                    </div>
                </div>
            </section>              
        </>
    );
};

export default DoctorList;