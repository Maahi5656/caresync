import React from 'react';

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
                                <h2 className="text-xl font-extrabold text-[#102d55]">All Doctors <span className="text-slate-400 text-base font-medium">(6)</span></h2>
                                <p className="mt-1 text-sm muted">Choose a specialist for your consultation.</p>
                            </div>
                            <select data-sort className="input !w-auto text-sm">
                                <option value="rating">Sort by: Rating</option>
                                <option value="name">Sort by: Name</option>
                            </select>
                        </div>
                        <div data-doctor-grid className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                            <article data-doctor-card data-dept="cardiology" data-name="dr sarah khan" data-rating="4.9" className="soft-card p-5 text-center"><img className="doctor-photo" src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300" alt="" /><h3 className="mt-4 font-bold">Dr. Sarah Khan</h3><p className="text-sm muted">Cardiologist</p><p className="mt-2 text-sm text-amber-500">★★★★★ <span className="text-slate-500">4.9 (124 reviews)</span></p><p className="mt-3 font-bold">৳700 <span className="font-normal text-slate-500">/ consultation</span></p><a href="contact.html" className="btn-primary mt-4 w-full">Book Now</a></article>
                            <article data-doctor-card data-dept="neurology" data-name="dr ahmed rahman" data-rating="4.8" className="soft-card p-5 text-center"><img className="doctor-photo" src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300" alt="" /><h3 className="mt-4 font-bold">Dr. Ahmed Rahman</h3><p className="text-sm muted">Neurologist</p><p className="mt-2 text-sm text-amber-500">★★★★★ <span className="text-slate-500">4.8 (100 reviews)</span></p><p className="mt-3 font-bold">৳800 <span className="font-normal text-slate-500">/ consultation</span></p><a href="contact.html" className="btn-primary mt-4 w-full">Book Now</a></article>
                            <article data-doctor-card data-dept="pediatrics" data-name="dr priya sultana" data-rating="4.9" className="soft-card p-5 text-center"><img className="doctor-photo" src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300" alt="" /><h3 className="mt-4 font-bold">Dr. Priya Sultana</h3><p className="text-sm muted">Pediatrician</p><p className="mt-2 text-sm text-amber-500">★★★★★ <span className="text-slate-500">4.9 (97 reviews)</span></p><p className="mt-3 font-bold">৳600 <span className="font-normal text-slate-500">/ consultation</span></p><a href="contact.html" className="btn-primary mt-4 w-full">Book Now</a></article>
                            <article data-doctor-card data-dept="dermatology" data-name="dr priya saha" data-rating="4.7" className="soft-card p-5 text-center"><img className="doctor-photo" src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300" alt="" /><h3 className="mt-4 font-bold">Dr. Priya Saha</h3><p className="text-sm muted">Dermatologist</p><p className="mt-2 text-sm text-amber-500">★★★★☆ <span className="text-slate-500">4.7 (86 reviews)</span></p><p className="mt-3 font-bold">৳650 <span className="font-normal text-slate-500">/ consultation</span></p><a href="contact.html" className="btn-primary mt-4 w-full">Book Now</a></article>
                            <article data-doctor-card data-dept="orthopedics" data-name="dr tanvir islam" data-rating="4.6" className="soft-card p-5 text-center"><img className="doctor-photo" src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=300" alt="" /><h3 className="mt-4 font-bold">Dr. Tanvir Islam</h3><p className="text-sm muted">Orthopedic Surgeon</p><p className="mt-2 text-sm text-amber-500">★★★★☆ <span className="text-slate-500">4.6 (72 reviews)</span></p><p className="mt-3 font-bold">৳900 <span className="font-normal text-slate-500">/ consultation</span></p><a href="contact.html" className="btn-primary mt-4 w-full">Book Now</a></article>
                            <article data-doctor-card data-dept="general" data-name="dr farhana akter" data-rating="4.8" className="soft-card p-5 text-center"><img className="doctor-photo" src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=300" alt="" /><h3 className="mt-4 font-bold">Dr. Farhana Akter</h3><p className="text-sm muted">General Medicine</p><p className="mt-2 text-sm text-amber-500">★★★★★ <span className="text-slate-500">4.8 (80 reviews)</span></p><p className="mt-3 font-bold">৳500 <span className="font-normal text-slate-500">/ consultation</span></p><a href="contact.html" className="btn-primary mt-4 w-full">Book Now</a></article>
                        </div>
                    </div>
                </div>
            </section>            
        </>
    );
};

export default Doctor;