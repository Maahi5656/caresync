
"use client"

import Link from 'next/link'
// import { redirect } from 'next/navigation';

import '../../globals.css'

import { useState } from 'react';
import { useRouter } from "next/navigation";
import { toast } from 'react-toastify';

import { departments } from '@/lib/types/department';
import { authClient } from '@/lib/auth-client';
import { UserRole } from '@/lib/types/users';


const Signup = () => {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [contactNumber, setContactNumber] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [userType, setUserType] = useState<UserRole>("patient");

    const [speciality, setSepciality] = useState("");
    const [certificate, setCertificate] = useState("");
    const [selectedDepartment, setSelectedDepartment] = useState("All");
    const [clinicAffiliation, setClinicAffiliation] = useState("");
    const [city, setCity] = useState("");

    const router = useRouter();

    const doctorInfo = userType === "patient" ? "hidden" : "";
    const requiredDoctorFields = userType === "patient" ? false : true;


    const validEmail=(email:string)=>{
        const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
        
        return emailRegex.test(email); 
    }

    const handleSignUp=async(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();     

        const form = new FormData(e.currentTarget);
        const image= form.get("image");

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

        // Validate image before creating the account
        if (!(image instanceof File) || image.size === 0) {
            toast.error("Please Enter Your Profile Picture");
            return;
        }

        if (image.size > 2 * 1024 * 1024) {
            toast.error("Image Size Must Be Less Than 2MB");
            return;
        }

        try{
            const imageData = new FormData();
            imageData.append("image", image);

            const imageResponse = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,{
                method: "POST",
                body: imageData
            });

            const imageResult = await imageResponse.json();
            if (!imageResponse.ok || !imageResult.success) {
                throw new Error("Image upload failed");
            }

            const profileImage = imageResult.data.url;

            const { data, error } = await authClient.signUp.email({
                name,
                email,
                password,
                contactNumber,
                userType
            });

            if(error){
                toast.error("Registration Unsuccessful!");
                console.log(error);
                return;
            }

            if(data){

                const userData = userType === "operator" ? {
                    userId: data.user.id,
                    image: profileImage,
                    specialization: speciality,
                    certificate_url: certificate,
                    department: selectedDepartment,
                    clinic: clinicAffiliation,
                    address: city
                } : {
                    userId: data.user.id,
                    image: profileImage
                } 

                const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user`,{
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(userData)
                });

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.message || "Failed To Insert User Data");
                } 

                toast.success("You have successfully registered in");
                router.push('/');
            }

        }catch(error){
            console.error("Signup Error:", error);
            toast.error(error instanceof Error ? error.message : "Something went wrong during registration!");
        }
    };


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
                            <label className="mb-2 block text-sm font-bold text-[#102d55]">Profile Image </label>
                            {/* <span className="font-normal text-slate-400">(Optional)</span> */}
                            <div className="flex items-center gap-3">
                                {/* <img id="register-preview" src="https://placehold.co/52x52/eaf5ff/1768b4?text=+" className="h-12 w-12 rounded-full border object-cover" alt="Profile preview" /> */}
                                <label className="cursor-pointer rounded-lg border border-dashed border-blue-300 px-4 py-3 text-xs font-bold text-blue-700 hover:bg-blue-50">⇧
                                     {/* Upload Image className="hidden" */}
                                    <input name="image" type="file" accept="image/*" data-image-input data-preview="#register-preview" required/>
                                </label>
                            </div>
                            <p className="mt-1 text-[11px] text-slate-400">JPG, PNG (Max 2MB)</p>
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-bold text-[#102d55]">Full Name
                                <input className="field" type="text" name='username' value={name} onChange={(e)=>setName(e.target.value)} placeholder="♙  Full Name" required/>
                            </label>
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-bold text-[#102d55]">Email
                                <input className="field" type="email" name="useremail" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="✉  Email Address" required/>
                            </label>
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-bold text-[#102d55]">Phone Number
                                <input className="field" type="text" name="usercontact" value={contactNumber} onChange={(e)=>setContactNumber(e.target.value)} placeholder="☎  Phone Number" required/>
                            </label>
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-bold text-[#102d55]">Password
                                <input id="register-password" className="field pr-16" type="password" name="userpassword" value={password} onChange={(e)=>setPassword(e.target.value)}  minLength={6} placeholder="⊙  Password" required/>
                            </label>
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-bold text-[#102d55]">Confirm Password
                                <input className="field" type="password" name="confirmpassword" minLength={6} value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)} placeholder="⊙  Confirm Password" required/>
                            </label>
                        </div>
                        <div>
                            <p className="mb-2 text-sm font-bold text-[#102d55]">Role</p>
                            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700">
                                <label className="flex items-center gap-2"><input type="radio" name="role" value="patient" checked={userType === "patient"} onChange={()=>setUserType("patient")} className="accent-blue-600" />Patient</label>
                                <label className="flex items-center gap-2"><input type="radio" name="role" value="operator" checked={userType === "operator"} onChange={()=>setUserType("operator")} className="accent-blue-600" />Doctor</label>
                            </div>
                        </div>
                        <div className={`${doctorInfo}`}>
                            <label className="mb-2 block text-sm font-bold text-[#102d55]">Speciality
                                <input className="field mb-2.5" type="text" name='userspeciality' value={speciality} onChange={(e)=>setSepciality(e.target.value)} placeholder="♙ Speciality Title" required={requiredDoctorFields}/>
                            </label>
                           
                            <label className="mb-2 block text-sm font-bold text-[#102d55]">Google Drive Link Of Your BMDC Certificate
                                <input className="field mb-2.5" type="url" name='usercertificate' value={certificate} onChange={(e)=>setCertificate(e.target.value)} placeholder="▣ BMDC Certificate Link" required={requiredDoctorFields}/>
                            </label>
                            
                            <label className="mb-2 block text-sm font-bold text-[#102d55]">Department
                                <select id="cat" value={selectedDepartment} onChange={(e)=>setSelectedDepartment(e.target.value)} className="field text-slate-400 border rounded-[9px] mb-2.5 px-4 py-2.5 bg-white w-full" required={requiredDoctorFields}>
                                        <option value="all" hidden>▣ Select Department</option>
                                        {
                                            departments.map((department)=>(
                                                <option key={department.id} value={department.name}>{department.name}</option>
                                            ))
                                        }
                                </select>
                            </label>
                            <label className="mb-2 block text-sm font-bold text-[#102d55]">Clinic Affiliation
                                <input className="field mb-2.5" type="text" name='clinic' value={clinicAffiliation} onChange={(e)=>setClinicAffiliation(e.target.value)} placeholder="♙ Clinic Affiliation" required={requiredDoctorFields}/>
                            </label>
                            <label className="mb-2 block text-sm font-bold text-[#102d55]">City
                                <input className="field mb-2.5" type="text" name='city' value={city} onChange={(e)=>setCity(e.target.value)} placeholder="⌖ City Name" required={requiredDoctorFields}/>
                            </label>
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