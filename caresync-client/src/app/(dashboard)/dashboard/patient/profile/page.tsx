import React from 'react';

const PatientProfile = () => {
    return (
        <section className="panel overflow-hidden">
          <div className="profile-shell">
           <div className="profile-content">
            <div className="border-b border-slate-100 pb-5"><p className="text-xs font-bold uppercase tracking-wider text-blue-600">Account settings</p><h1 className="mt-1 text-2xl font-extrabold text-[#102d55]">My Profile</h1><p className="mt-1 text-sm text-slate-500">Manage your personal information</p></div>
            <form data-demo-form="" data-success="Your profile changes are ready. Connect this form to your profile API to save them." className="grid gap-7 pt-6 md:grid-cols-[190px_1fr]">
             <div className="text-center"><img id="profile-preview" className="mx-auto h-28 w-28 rounded-2xl border-4 border-blue-50 object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300" alt="Profile preview" /><label className="mt-4 inline-flex cursor-pointer items-center justify-center rounded-lg border border-blue-200 px-4 py-2 text-xs font-bold text-blue-700 hover:bg-blue-50">⇧ Upload New Photo<input className="hidden" type="file" accept="image/*" data-image-input="" data-preview="#profile-preview" /></label><p className="mt-2 text-[11px] text-slate-400">JPG, PNG (Max 2MB)</p></div>
             <div className="space-y-4"><label className="block text-sm font-bold">Full Name<input className="field mt-2 font-normal" value="Ajwad Maahi" required /></label><label className="block text-sm font-bold">Email Address<input className="field mt-2 font-normal" type="email" value="ajwad@gmail.com" required /></label><label className="block text-sm font-bold">Phone Number<input className="field mt-2 font-normal" type="tel" value="+880 1712 345678" /></label><label className="block text-sm font-bold">Bio<textarea className="field mt-2 h-24 py-3 font-normal" placeholder="Tell us a little about yourself">Passionate about good health and wellness.</textarea></label><div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between"><p data-message="" className="text-xs text-emerald-700" aria-live="polite"></p><button className="btn sm:min-w-40" type="submit">Save Changes</button></div></div>
            </form>
           </div>
          </div>
        </section>
    );
};

export default PatientProfile;