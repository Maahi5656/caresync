import React from 'react';

const DoctorDetails = () => {
    return (
        <>
 <main className="max-w-7xl mx-auto px-4 md:px-6 py-7">
        <section className="bg-gradient-to-r from-blue-100 via-blue-50 to-cyan-50 rounded-2xl overflow-hidden shadow-sm border border-blue-100">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                <div className="lg:col-span-3 flex justify-center items-end py-2">
                    <img
                        src="https://randomuser.me/api/portraits/men/46.jpg"
                        alt="Dr. Ahmed Rahman"
                        className="w-60 h-60 object-cover object-top rounded-2xl"
                    />

                </div>
                <div className="lg:col-span-6">
                    <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 border border-emerald-300 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
                        <span>✓</span>
                        Verified Doctor
                    </div>
                    <h1 className="text-3xl text-black md:text-4xl font-bold mb-2">
                        Dr. Ahmed Rahman
                    </h1>
                    <p className="text-xl font-semibold text-primary flex items-center gap-2">
                        🩺 Cardiologist
                    </p>
                    <div className="flex flex-wrap gap-5 mt-6 text-sm">
                        {/* <div className="flex items-center gap-2">
                            <span className="text-xl">💼</span>
                            <div>
                                <p className="font-bold">12+ Years</p>
                                <p className="text-slate-500">Experience</p>
                            </div>
                        </div> */}
                        <div className="flex items-center gap-2 border-r border-blue-200 pr-5">
                            {/* <span className="text-xl">🏥</span> */}
                            <span className="text-xl">💼</span>
                            <div>
                                <p className="font-bold">CareSync Medical</p>
                                <p className="text-slate-500">Medical Center</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 border-r border-blue-200 pr-5">
                            <span className="text-xl">📍</span>
                            <div>
                                <p className="font-bold">Dhaka</p>
                                <p className="text-slate-500">Bangladesh</p>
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
                            <p className="text-sm text-slate-500">Cardiology</p>
                        </div>
                    </div>
                    <div className="flex gap-3 mb-5">
                        <span className="text-2xl text-primary">📅</span>
                        <div>
                            <p className="font-semibold">Experience</p>
                            <p className="text-sm text-slate-500">12+ Years</p>
                        </div>
                    </div>
                    <div className="flex gap-3 mb-5">
                        <span className="text-2xl text-primary">🏥</span>
                        <div>
                            <p className="font-semibold">Clinic Affiliation</p>
                            <p className="text-sm text-slate-500">
                                CareSync Medical Center
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-3 mb-5">
                        <span className="text-2xl text-primary">📍</span>
                        <div>
                            <p className="font-semibold">Location</p>
                            <p className="text-sm text-slate-500">
                                Dhaka, Bangladesh
                            </p>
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
                        👨‍⚕️ About Dr. Ahmed Rahman
                    </h2>
                    <p className="text-sm leading-7 text-slate-600">
                        Dr. Ahmed Rahman is a highly experienced cardiologist
                        with over 12 years of dedicated service in heart care.
                        He specializes in preventive cardiology, heart disease
                        treatment, and interventional procedures.

                        Dr. Rahman is committed to providing compassionate
                        and evidence-based care to all patients. His approach
                        focuses on accurate diagnosis, personalized treatment
                        plans, and long-term patient wellness.
                    </p>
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
                                    MBBS
                                </p>
                                <p className="text-sm text-slate-500">
                                    University of Dhaka
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <span className="text-emerald-500 text-xl">✓</span>
                            <div>
                                <p className="font-semibold">
                                    MD (Cardiology)
                                </p>

                                <p className="text-sm text-slate-500">
                                    Bangabandhu Sheikh Mujib Medical University
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <span className="text-emerald-500 text-xl">✓</span>
                            <div>
                                <p className="font-semibold">
                                    Fellowship in Interventional Cardiology
                                </p>
                                <p className="text-sm text-slate-500">
                                    India
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <span className="text-emerald-500 text-xl">✓</span>
                            <div>
                                <p className="font-semibold">
                                    Professional Membership
                                </p>
                                <p className="text-sm text-slate-500">
                                    Bangladesh Cardiac Society
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </section>

        <section id="available-slots" className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 mt-6">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
                <div>
                    <h2 className="text-xl font-bold">
                        📅 Available Appointment Slots
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                        Select your preferred date and available consultation time.
                    </p>
                </div>
                <div>
                    <label className="text-sm font-semibold mr-2">
                        Select Date:
                    </label>
                    <input
                        type="date"
                        id="appointment-date"
                        // min={new Date().toISOString().split("T")[0]}
                        className="border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200"
                    />
                </div>
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 mb-5">
                <p className="text-sm font-semibold">
                    Tuesday, December 22, 2026
                </p>
                <p className="text-xs text-slate-500 mt-1">
                    8 available appointment slots
                </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                <div className="border border-slate-200 rounded-xl p-3 hover:border-primary hover:shadow-md transition">
                    <div className="flex items-center justify-between gap-2 mb-3">
                        <p className="font-bold text-sm">
                            🕒 09:00 AM - 09:30 AM
                        </p>
                        <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
                            Online
                        </span>
                    </div>
                    <p className="text-xs text-slate-500 mb-3">
                        Consultation Fee: ৳1,500
                    </p>
                    <button className="w-full bg-primary hover:bg-blue-700 text-white text-sm font-bold py-2.5 rounded-lg transition">
                        Book Now
                    </button>
                </div>
                <div className="border border-slate-200 rounded-xl p-3 hover:border-primary hover:shadow-md transition">
                    <div className="flex items-center justify-between gap-2 mb-3">
                        <p className="font-bold text-sm">
                            🕒 10:00 AM - 10:30 AM
                        </p>
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                            In-Person
                        </span>
                    </div>
                    <p className="text-xs text-slate-500 mb-3">
                        Consultation Fee: ৳1,500
                    </p>
                    <button className="w-full bg-primary hover:bg-blue-700 text-white text-sm font-bold py-2.5 rounded-lg transition">
                        Book Now
                    </button>
                </div>
                <div className="border border-slate-200 rounded-xl p-3 hover:border-primary hover:shadow-md transition">
                    <div className="flex items-center justify-between gap-2 mb-3">
                        <p className="font-bold text-sm">
                            🕒 11:00 AM - 11:30 AM
                        </p>
                        <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
                            Online
                        </span>
                    </div>
                    <p className="text-xs text-slate-500 mb-3">
                        Consultation Fee: ৳1,500
                    </p>
                    <button className="w-full bg-primary hover:bg-blue-700 text-white text-sm font-bold py-2.5 rounded-lg transition">
                        Book Now
                    </button>
                </div>
                <div className="border border-slate-200 rounded-xl p-3 hover:border-primary hover:shadow-md transition">
                    <div className="flex items-center justify-between gap-2 mb-3">
                        <p className="font-bold text-sm">
                            🕒 12:00 PM - 12:30 PM
                        </p>
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                            In-Person
                        </span>
                    </div>
                    <p className="text-xs text-slate-500 mb-3">
                        Consultation Fee: ৳1,500
                    </p>
                    <button className="w-full bg-primary hover:bg-blue-700 text-white text-sm font-bold py-2.5 rounded-lg transition">
                        Book Now
                    </button>
                </div>
                <div className="border border-slate-200 rounded-xl p-3 hover:border-primary hover:shadow-md transition">

                    <div className="flex items-center justify-between gap-2 mb-3">

                        <p className="font-bold text-sm">
                            🕒 02:00 PM - 02:30 PM
                        </p>

                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                            In-Person
                        </span>

                    </div>

                    <p className="text-xs text-slate-500 mb-3">
                        Consultation Fee: ৳1,500
                    </p>

                    <button className="w-full bg-primary hover:bg-blue-700 text-white text-sm font-bold py-2.5 rounded-lg transition">
                        Book Now
                    </button>

                </div>

                <div className="border border-slate-200 rounded-xl p-3 hover:border-primary hover:shadow-md transition">

                    <div className="flex items-center justify-between gap-2 mb-3">

                        <p className="font-bold text-sm">
                            🕒 03:00 PM - 03:30 PM
                        </p>

                        <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
                            Online
                        </span>

                    </div>

                    <p className="text-xs text-slate-500 mb-3">
                        Consultation Fee: ৳1,500
                    </p>

                    <button className="w-full bg-primary hover:bg-blue-700 text-white text-sm font-bold py-2.5 rounded-lg transition">
                        Book Now
                    </button>

                </div>
                <div className="border border-slate-200 rounded-xl p-3 hover:border-primary hover:shadow-md transition">
                    <div className="flex items-center justify-between gap-2 mb-3">
                        <p className="font-bold text-sm">
                            🕒 04:00 PM - 04:30 PM
                        </p>
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                            In-Person
                        </span>
                    </div>
                    <p className="text-xs text-slate-500 mb-3">
                        Consultation Fee: ৳1,500
                    </p>
                    <button className="w-full bg-primary hover:bg-blue-700 text-white text-sm font-bold py-2.5 rounded-lg transition">
                        Book Now
                    </button>
                </div>
                <div className="border border-slate-200 rounded-xl p-3 hover:border-primary hover:shadow-md transition">
                    <div className="flex items-center justify-between gap-2 mb-3">
                        <p className="font-bold text-sm">
                            🕒 05:00 PM - 05:30 PM
                        </p>
                        <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
                            Online
                        </span>
                    </div>
                    <p className="text-xs text-slate-500 mb-3">
                        Consultation Fee: ৳1,500
                    </p>
                    <button className="w-full bg-primary hover:bg-blue-700 text-white text-sm font-bold py-2.5 rounded-lg transition">
                        Book Now
                    </button>
                </div>
            </div>
        </section>
    </main>

            
        </>
    );
};

export default DoctorDetails;