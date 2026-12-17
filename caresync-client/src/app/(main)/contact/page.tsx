import React from 'react';

const Contact = () => {
    return (
        <>
            <section className="hero-contact min-h-[300px] flex items-center text-white">
                <div className="container py-16">
                    <span className="text-xs font-extrabold uppercase tracking-[.15em] text-blue-100">We are here to help</span>
                    <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight">Get in Touch</h1>
                    <p className="mt-4 text-blue-50">Have a question? Our team is ready to help you.</p>
                </div>
            </section>
            <section className="section-pad">
                <div className="container grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
                    <div>
                        <span className="eyebrow">Contact details</span>
                        <h2 className="section-title mt-2">Contact Information</h2>
                        <div className="mt-7 space-y-4">
                            <div className="soft-card flex gap-4 p-5">
                                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-xl text-blue-700">☎</span>
                                <div>
                                    <h3 className="font-bold">Phone</h3>
                                    <p className="mt-1 text-sm muted">+880 1234 567890</p>
                                    <p className="text-sm muted">Mon – Fri, 9AM – 6PM</p>
                                </div>
                            </div>
                            <div className="soft-card flex gap-4 p-5">
                                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-xl text-blue-700">✉</span>
                                <div>
                                    <h3 className="font-bold">Email</h3>
                                    <p className="mt-1 text-sm muted">support@caresync.com</p>
                                </div>
                            </div>
                            <div className="soft-card flex gap-4 p-5">
                                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-xl text-blue-700">⌖</span>
                                <div>
                                    <h3 className="font-bold">Address</h3>
                                    <p className="mt-1 text-sm muted">Dhaka, Bangladesh</p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 rounded-2xl bg-[#fff4f3] p-6">
                            <p className="text-xs font-extrabold uppercase tracking-wider text-red-600">Emergency Helpline</p>
                            <h3 className="mt-2 text-3xl font-extrabold text-[#102d55]">10666</h3>
                            <p className="mt-1 text-sm text-slate-500">24/7 Support</p>
                        </div>
                    </div>
                    <div className="soft-card p-6 sm:p-8">
                        <h2 className="text-2xl font-extrabold text-[#102d55]">Send a Message</h2>
                        <p className="mt-2 text-sm muted">Fill out the form and we will get back to you.</p>
                        <form data-contact-form className="mt-6 space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <input className="input" required placeholder="Your Name" />
                                <input className="input" required type="email" placeholder="Your Email" />
                            </div>
                            <input className="input" required placeholder="Subject" />
                            <textarea className="input min-h-36 resize-y" required placeholder="Your Message"></textarea>
                            <button className="btn-primary w-full" type="submit">Send Message →</button>
                            <p data-form-message className="text-sm text-emerald-700" aria-live="polite"></p>
                        </form>
                    </div>
                </div>
            </section>
            <section className="pb-20">
                <div className="container">
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                        <iframe title="Map showing Dhaka" className="h-[340px] w-full border-0" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=90.36%2C23.70%2C90.43%2C23.79&amp;layer=mapnik&amp;marker=23.75%2C90.39"></iframe>
                    </div>
                </div>
            </section>   
        </>
    );
};

export default Contact;