"use client"

import Link from 'next/link'
import { redirect } from 'next/navigation';
import { toast } from 'react-toastify';

import { authClient } from '@/lib/auth-client';

import '../../globals.css'

const Signin = () => {

    const handleLoginForm=async(e:React.SubmitEvent<HTMLElement>)=>{
        e.preventDefault();

        const formData = new FormData(e.target);
        const user = Object.fromEntries(formData.entries()) as { email:string, password:string };

        const { data, error } = await authClient.signIn.email({
            ...user
        });

        if(data){
            toast.success("You have successfully logged in");
            redirect('/');
        }

        if(error){
            toast.error("Login Unsuccessful! Please Check Your Email & Password")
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
                        <h1 className="mt-5 text-2xl font-extrabold text-[#102d55]">Welcome Back!</h1>
                        <p className="mt-1 text-sm text-slate-500">Sign in to your account</p>
                    </div>
                    <form onSubmit={handleLoginForm} className="mt-7 space-y-4">
                        <label className="relative block"><span className="sr-only">Email Address</span><span className="absolute left-3 top-3 text-slate-400">✉</span><input className="field pl-10" type="email" name="email" placeholder="Email Address" required/></label>
                        <label className="relative block"><span className="sr-only">Password</span><span className="absolute left-3 top-3 text-slate-400">⊙</span><input id="login-password" className="field pl-10 pr-16" type="password" name="password" placeholder="Password" required/><button type="button" data-password-toggle="#login-password" className="absolute right-3 top-3 text-xs font-semibold text-blue-700">Show</button></label>
                        <div className="flex items-center justify-between text-xs">
                            {/* <label className="flex items-center gap-2 text-slate-600">
                            <input type="checkbox" className="accent-blue-600" /> Remember me</label>
                            <Link href="#" className="font-bold text-blue-700">Forgot password?</Link> */}
                        </div>
                        <button className="btn w-full cursor-pointer" type="submit">Login</button><p data-message className="text-center text-xs text-emerald-700" aria-live="polite"></p>
                    </form>
                    <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
                        <span className="h-px flex-1 bg-slate-200"></span>or continue with<span className="h-px flex-1 bg-slate-200"></span>
                    </div>
                    <button type="button" className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-200 py-3 text-sm font-bold hover:bg-slate-50 cursor-pointer"><span className="text-lg font-extrabold text-red-500">G</span> Continue with Google</button>
                    <p className="mt-6 text-center text-xs text-slate-600">Dont have an account? <Link href="/signup" className="font-bold text-blue-700 cursor-pointer">Register here</Link></p>
                </section> 
            </div>
           
        </>
    );
};

export default Signin;