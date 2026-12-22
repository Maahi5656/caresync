import Image from "next/image";
import Link from 'next/link'

export default function Home() {
    return (
        <>
            <section className="hero-bg min-h-[520px] flex items-center">
                <div className="container py-20">
                    <div className="max-w-[560px]">
                        <span className="eyebrow">Healthcare made simpler</span>
                        <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold leading-[1.12] tracking-tight text-[#102d55]">Your Health,<br />Our Priority</h1>
                        <p className="mt-5 max-w-md text-slate-600 leading-7">Book verified specialists, get AI-powered guidance, and take control of your health journey.</p>
                        <form action="doctors.html" className="mt-7 flex max-w-[520px] gap-2 rounded-xl bg-white p-2 shadow-xl shadow-blue-900/10">
                            <input className="min-w-0 flex-1 px-3 outline-none text-sm" name="q" placeholder="⌕  Search by specialty or city..." />
                            <button className="btn-primary text-sm">Search</button>
                        </form>
                        <div className="mt-5 flex flex-wrap gap-4 text-xs font-semibold text-slate-500">
                            <span>✓ Verified doctors</span>
                            <span>✓ Easy booking</span>
                            <span>✓ Secure care</span>
                        </div>
                    </div>
                </div>
            </section>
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
                        <article className="soft-card p-5 text-center"><img className="doctor-photo" src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300" alt="Dr Sarah Khan" /><h3 className="mt-4 font-bold">Dr. Sarah Khan</h3><p className="text-sm text-slate-500">Cardiologist</p><p className="mt-2 text-sm text-amber-500">★★★★★ <span className="text-slate-500">4.9 (124 reviews)</span></p></article>
                        <article className="soft-card p-5 text-center"><img className="doctor-photo" src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300" alt="Dr Ahmed Rahman" /><h3 className="mt-4 font-bold">Dr. Ahmed Rahman</h3><p className="text-sm text-slate-500">Neurologist</p><p className="mt-2 text-sm text-amber-500">★★★★★ <span className="text-slate-500">4.8 (100 reviews)</span></p></article>
                        <article className="soft-card p-5 text-center"><img className="doctor-photo" src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300" alt="Dr Priya Sultana" /><h3 className="mt-4 font-bold">Dr. Priya Sultana</h3><p className="text-sm text-slate-500">Pediatrician</p><p className="mt-2 text-sm text-amber-500">★★★★★ <span className="text-slate-500">4.9 (90 reviews)</span></p></article>
                        <article className="soft-card p-5 text-center"><img className="doctor-photo" src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300" alt="Dr Priya Saha" /><h3 className="mt-4 font-bold">Dr. Priya Saha</h3><p className="text-sm text-slate-500">Dermatologist</p><p className="mt-2 text-sm text-amber-500">★★★★☆ <span className="text-slate-500">4.7 (86 reviews)</span></p></article>
                    </div>
                </div>
            </section>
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
            <section className="bg-white py-16" id="how-it-works">
                <div className="container">
                    <div className="text-center">
                        <span className="eyebrow">Simple steps</span>
                        <h2 className="section-title">How CareSync Works</h2>
                    </div>
                    <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-center">
                        <div>
                            <div className="department-icon">⌕</div>
                            <h3 className="mt-4 font-bold">Find Doctor</h3>
                            <p className="mt-2 text-sm muted">Search trusted specialists by department.</p>
                        </div>
                        <div>
                            <div className="department-icon">▣</div>
                            <h3 className="mt-4 font-bold">Pick Slot</h3>
                            <p className="mt-2 text-sm muted">Choose a date and convenient time.</p>
                        </div>
                        <div>
                            <div className="department-icon">▤</div>
                            <h3 className="mt-4 font-bold">Instant Payment</h3>
                            <p className="mt-2 text-sm muted">Confirm your appointment securely.</p>
                        </div>
                        <div>
                            <div className="department-icon">▣</div>
                            <h3 className="mt-4 font-bold">Get Consultation</h3>
                            <p className="mt-2 text-sm muted">Meet your doctor and get the care you need.</p>
                        </div>
                    </div>
                </div>
            </section>
            <section className="section-pad">
                <div className="container rounded-3xl bg-gradient-to-r from-[#1268bd] to-[#36b9a0] p-8 sm:p-12 text-white grid gap-8 sm:grid-cols-3 text-center">
                    <div>
                        <p className="text-4xl font-extrabold">10,000+</p>
                        <p className="mt-2 text-blue-50">Consultations</p>
                    </div>
                    <div>
                        <p className="text-4xl font-extrabold">98.4%</p>
                        <p className="mt-2 text-blue-50">Patient Satisfaction</p>
                    </div>
                    <div>
                        <p className="text-4xl font-extrabold">50+</p>
                        <p className="mt-2 text-blue-50">Verified Specialists</p>
                    </div>
                </div>
            </section>
        </>
    );
}
