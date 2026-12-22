"use client"

const Banner = () => {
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
        </>
    );
};

export default Banner;