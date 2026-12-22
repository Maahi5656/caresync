import Link from 'next/link'

const AboutUs = () => {
    return (
        <>
            <section className="py-20 bg-[#f8fbff]" id="clinics_and_department">
                <div className="container pb-15">
                    <div className="flex items-end justify-between">
                        <div>
                            <span className="eyebrow">Find the right care</span>
                            <h2 className="section-title">Browse by Department</h2>
                        </div>
                        <Link href="/about" className="text-sm font-bold text-blue-700">View all →</Link>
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
                <div className="container text-left">
                    <span className="eyebrow">Our network</span>
                    <h2 className="section-title">Our Partner Clinics</h2>
                    <div className="mt-5 grid gap-4 sm:grid-cols-3">
                        <div className="soft-card p-7 text-xl font-extrabold text-blue-800">✚ City Hospital</div>
                        <div className="soft-card p-7 text-xl font-extrabold text-blue-800">✥ HealthPlus</div>
                        <div className="soft-card p-7 text-xl font-extrabold text-emerald-700">♡ MedCare</div>
                    </div>
                </div>
            </section>            
        </>
    );
};

export default AboutUs;