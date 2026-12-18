
"use client"

import Link from 'next/link'
// import { redirect } from 'next/navigation';

import '../../globals.css'

import { useState } from 'react';
import { useRouter } from "next/navigation";
import { toast } from 'react-toastify';

import { authClient } from '@/lib/auth-client';
import { UserRole } from '@/lib/types/users';


const Signup = () => {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [contactNumber, setContactNumber] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [userType, setUserType] = useState<UserRole>("patient");
    const router = useRouter();


    const validEmail=(email:string)=>{
        const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
        
        return emailRegex.test(email); 
    }

    const handleSignUp=async(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();

        if(!validEmail(email)){
            toast.error("Email Is Invalid! Please Enter A Valid Email");
            return;
        }

        if(!password || password.length<=6){
            toast.error("Password Length Should Be Greater Than 6");
            return;
        }

        if(password !== confirmPassword){
            toast.error("Password and Password Confirmation Not Matching!");
            return;
        }

        const { data, error } = await authClient.signUp.email({
            name,
            email,
            password,
            contactNumber,
            userType
        });

        if(data){
            toast.success("You have successfully registered in");
            router.push('/');
        }

        if(error){
            toast.error("Registration Unsuccessful!");
            return;
        }


    }


    return (
        <>
            <div className='auth-bg min-h-[calc(100vh-68px)] flex items-center justify-center px-4 py-12'>
                <section className="auth-card p-7 sm:p-9">
                    <div className="text-center">
                        <div className="brand inline-flex items-center">
                            <span className="brand-mark">✚</span>Care<span className="text-blue-600">Sync</span>
                        </div>
                        <h1 className="mt-4 text-2xl font-extrabold text-[#102d55]">Create Your Account</h1>
                        <p className="mt-1 text-sm text-slate-500">Join CareSync for better healthcare</p>
                    </div>
                    <form onSubmit={handleSignUp} className="mt-6 space-y-3">
                        <div>
                            <label className="mb-2 block text-sm font-bold text-[#102d55]">Profile Image <span className="font-normal text-slate-400">(Optional)</span></label>
                            <div className="flex items-center gap-3">
                                {/* <img id="register-preview" src="https://placehold.co/52x52/eaf5ff/1768b4?text=+" className="h-12 w-12 rounded-full border object-cover" alt="Profile preview" /> */}
                                <label className="cursor-pointer rounded-lg border border-dashed border-blue-300 px-4 py-3 text-xs font-bold text-blue-700 hover:bg-blue-50">⇧ Upload Image
                                    <input className="hidden" type="file" accept="image/*" data-image-input data-preview="#register-preview" />
                                </label>
                            </div>
                            <p className="mt-1 text-[11px] text-slate-400">JPG, PNG (Max 2MB)</p>
                        </div>
                        <input className="field" type="text" name='username' value={name} onChange={(e)=>setName(e.target.value)} placeholder="♙  Full Name" required/>
                        <input className="field" type="email" name="useremail" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="✉  Email Address" required/>
                        <input className="field" type="text" name="usercontact" value={contactNumber} onChange={(e)=>setContactNumber(e.target.value)} placeholder="✉  Phone Number" required/>
                        <div className="relative">
                            <input id="register-password" className="field pr-16" type="password" name="userpassword" value={password} onChange={(e)=>setPassword(e.target.value)}  minLength={6} placeholder="⊙  Password" required/>
                            {/* <button type="button" data-password-toggle="#register-password" className="absolute right-3 top-3 text-xs font-semibold text-blue-700">Show</button> */}
                            <input className="field" type="password" name="confirmpassword" minLength={6} value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)} placeholder="⊙  Confirm Password" required/>
                        </div>
                        <div>
                            <p className="mb-2 text-sm font-bold text-[#102d55]">Role</p>
                            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700">
                                <label className="flex items-center gap-2"><input type="radio" name="role" value="patient" checked={userType === "patient"} onChange={()=>setUserType("patient")} className="accent-blue-600" /> Patient</label>
                                <label className="flex items-center gap-2"><input type="radio" name="role" value="doctor" checked={userType === "operator"} onChange={()=>setUserType("operator")} className="accent-blue-600" /> Doctor / Operator</label>
                            </div>
                        </div>
                        <button className="btn w-full cursor-pointer" type="submit">Register Account</button><p data-message className="text-center text-xs text-emerald-700" aria-live="polite"></p>
                    </form>
                    <p className="mt-4 text-center text-xs text-slate-600">Already have an account? <Link href="/signin" className="font-bold text-blue-700">Login here</Link></p>
                </section>
            </div>
        </>
    );
};

export default Signup;