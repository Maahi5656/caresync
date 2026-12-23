import React from 'react';

import DoctorList from '@/components/doctorpage/DoctorList';


const Doctor = () => {
    return ( 
        <>
            <section className="bg-gradient-to-r from-[#dff0ff] to-[#f3f9ff] py-14">
                <div className="container grid items-center gap-8 md:grid-cols-[1fr_330px]">
                    <div>
                        <span className="eyebrow">Your care starts here</span>
                        <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight text-[#102d55]">Find Your<br />Specialist</h1>
                        <p className="mt-4 text-slate-600">Search, filter, and book the best doctors.</p>
                        <div className="mt-6 flex max-w-xl gap-2 rounded-xl bg-white p-2 shadow-lg">
                            <input data-doctor-search className="min-w-0 flex-1 px-3 text-sm outline-none" placeholder="⌕  Search doctors, department..." />
                            <button className="btn-primary text-sm" type="button">Search</button>
                        </div>
                    </div>
                    <img className="hidden md:block w-full rounded-3xl object-cover h-48" src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=700" alt="Stethoscope" />
                </div>
            </section>
            <DoctorList />
        </> 
    );
};

export default Doctor;