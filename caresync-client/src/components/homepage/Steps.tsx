import React from 'react';

const Steps = () => {
    return (
        <>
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
};

export default Steps;