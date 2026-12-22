import React from 'react';

const About = () => {
    return (
        <>
            <section className="hero-about min-h-[340px] flex items-center">
                <div className="container py-16">
                    <div className="max-w-lg">
                        <span className="eyebrow">Who we are</span>
                        <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight text-[#102d55]">About CareSync</h1>
                        <p className="mt-4 max-w-md leading-7 text-slate-600">Our mission is to make quality healthcare accessible for everyone.</p>
                    </div>
                </div>
            </section>
            <section className="section-pad">
                <div className="container grid gap-6 md:grid-cols-2">
                    <article className="soft-card p-8 sm:p-10">
                        <div className="text-4xl text-blue-600">◎</div>
                        <h2 className="mt-5 text-2xl font-extrabold text-[#102d55]">Our Mission</h2>
                        <p className="mt-3 leading-7 muted">To bridge the gap between patients and trusted medical professionals through technology, thoughtful service, and accessible healthcare.</p>
                    </article>
                    <article className="soft-card p-8 sm:p-10">
                        <div className="text-4xl text-blue-600">◉</div>
                        <h2 className="mt-5 text-2xl font-extrabold text-[#102d55]">Our Vision</h2>
                        <p className="mt-3 leading-7 muted">A healthier, happier community with better access to healthcare and the confidence to make informed health decisions.</p>
                    </article>
                </div>
            </section>
            <section className="pb-20">
                <div className="container">
                    <div className="text-center">
                        <span className="eyebrow">People behind the care</span>
                        <h2 className="section-title mt-2">Our Healthcare Advisory Team</h2>
                        <p className="mt-3 muted">Experienced professionals committed to your wellbeing.</p>
                    </div>
                    <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        <article className="soft-card p-7 text-center">
                            <img className="doctor-photo" src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300" alt="Dr Sarah Khan" />
                            <h3 className="mt-4 font-bold">Dr. Sarah Khan</h3>
                            <p className="text-sm muted">Cardiologist</p>
                        </article>
                        <article className="soft-card p-7 text-center">
                            <img className="doctor-photo" src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300" alt="Dr Ahmed Rahman" />
                            <h3 className="mt-4 font-bold">Dr. Ahmed Rahman</h3>
                            <p className="text-sm muted">Neurologist</p>
                        </article>
                        <article className="soft-card p-7 text-center">
                            <img className="doctor-photo" src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300" alt="Dr Priya Sultana" />
                            <h3 className="mt-4 font-bold">Dr. Priya Sultana</h3>
                            <p className="text-sm muted">Pediatrician</p>
                        </article>
                    </div>
                </div>
            </section>
            <section className="bg-white py-16">
                <div className="container text-center">
                    <div>
                        <span className="eyebrow">Find the right care</span>
                        <h2 className="section-title">Our Available Departments</h2>
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                        <a href="doctors.html" className="soft-card p-5 text-center hover:-translate-y-1 transition"><div className="department-icon">♡</div><p className="mt-3 text-sm font-bold">Cardiology</p></a>
                        <a href="doctors.html" className="soft-card p-5 text-center hover:-translate-y-1 transition"><div className="department-icon">◉</div><p className="mt-3 text-sm font-bold">Neurology</p></a>
                        <a href="doctors.html" className="soft-card p-5 text-center hover:-translate-y-1 transition"><div className="department-icon">♙</div><p className="mt-3 text-sm font-bold">Pediatrics</p></a>
                        <a href="doctors.html" className="soft-card p-5 text-center hover:-translate-y-1 transition"><div className="department-icon">✿</div><p className="mt-3 text-sm font-bold">Dermatology</p></a>
                        <a href="doctors.html" className="soft-card p-5 text-center hover:-translate-y-1 transition"><div className="department-icon">⌁</div><p className="mt-3 text-sm font-bold">Orthopedics</p></a>
                        <a href="doctors.html" className="soft-card p-5 text-center hover:-translate-y-1 transition"><div className="department-icon">✚</div><p className="mt-3 text-sm font-bold">General Medicine</p></a>
                    </div>                  
                </div>
            </section>
            <section className="bg-white py-16">
                <div className="container text-center">
                    <span className="eyebrow">Our network</span>
                    <h2 className="section-title mt-2">Our Partner Clinics</h2>
                    <div className="mt-8 grid gap-4 sm:grid-cols-3">
                        <div className="soft-card p-7 text-xl font-extrabold text-blue-800">✚ City Hospital</div>
                        <div className="soft-card p-7 text-xl font-extrabold text-blue-800">✥ HealthPlus</div>
                        <div className="soft-card p-7 text-xl font-extrabold text-emerald-700">♡ MedCare</div>
                    </div>
                </div>
            </section>    
        </>
    );
};

export default About;