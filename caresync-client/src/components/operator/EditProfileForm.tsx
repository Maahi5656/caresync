"use client"


import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from 'react-toastify';

import { IUser } from "@/lib/types/users";

const EditProfileForm = ({user}:{user:IUser}) => {

    const router = useRouter();
    const [form, setForm] = useState({
        image: user.image,
        name: user.name,
        email: user.email,
        contactNumber: user.contactNumber,
        address: user.address,
        certificate_url: user.certificate_url,
        clinic: user.clinic,
        department: user.department,
        specialization: user.specialization,
        medical_degree: user.medical_degree,
        medical_institution: user.medical_institution,
        institution_start_date: user.institution_start_date,
        institution_end_date: user.institution_end_date,
        bio: user.bio
    });

    const [selectedImage, setSelectedImage] = useState<File | null>(null);

    const update=(field: keyof typeof form, value: string | null)=>{
        setForm((current)=>({
            ...current,
            [field]:value 
        }));
    } 

    const handleImageChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const file = e.target.files?.[0];

        if(file){
            setSelectedImage(file);
        }
    }

    // upload image to ImgBB
    const uploadImage = async():Promise<string | null | undefined>=>{
        if (!selectedImage) {
            return form.image;
        }
        const formData = new FormData();
        formData.append("image", selectedImage);
        const response = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`, {
            method: "POST",
            body: formData,
        });
        const result = await response.json();
        if (!response.ok || !result.success) {
            throw new Error(result.error?.message || "Image upload failed");
        }
        return result.data.url;
    }
    

    const updateUserInfo=async(e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();

        try{

            const imageUrl = await uploadImage();

            const updateData = {
                ...form,
                image: imageUrl
            };

            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/operator/${user._id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(updateData)
            });

            const result = await response.json();
            console.log(result);

            if (!response.ok) {
                throw new Error(
                    result?.message || `Update failed: ${response.status}`
                );
            }
            
            toast.success("Profile Updated Successfully");

            router.refresh();

        }catch(error){
            console.log(error);
        }
    }

    return (
        <>
            <form className="grid gap-7 pt-6 md:grid-cols-[190px_1fr]" onSubmit={updateUserInfo}>
                {/* Profile Image */}
                <div className="text-center">
                    <img id="profile-preview" className="mx-auto h-28 w-28 rounded-2xl border-4 border-blue-50 object-cover" src={ user.image || "https://placehold.co/300x300?text=Profile"} alt="Profile preview"/>
                    <label className="mt-4 inline-flex cursor-pointer items-center justify-center rounded-lg border border-blue-200 px-4 py-2 text-xs font-bold text-blue-700 hover:bg-blue-50">
                        ⇧ Upload New Photo   
                        <input id="picture" className="hidden" name="image" type="file" accept="image/*" onChange={handleImageChange} />
                    </label>   
                    <p className="mt-2 text-[11px] text-slate-400">
                        JPG, PNG (Max 2MB)
                    </p>
                </div>
                    
                {/* Profile Information */}
                <div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                        {/* Full Name */}
                        <label className="block text-sm font-bold">
                            Full Name
                            <input
                                className="field mt-2 font-normal"
                                type="text"
                                value={form.name}
                                placeholder="Change Your Name..."
                                onChange={(e)=>update("name", e.target.value)}
                                required
                            />
                        </label>

                        {/* Email */}
                        <label className="block text-sm font-bold">
                            Email Address
                            <input
                                className="field mt-2 font-normal"
                                type="email"
                                value={form.email}
                                placeholder="Change Your Email Address..."
                                onChange={(e)=>update("email", e.target.value)}
                                required
                            />
                        </label>

                        {/* Phone */}
                        <label className="block text-sm font-bold">
                            Phone Number
                            <input
                                className="field mt-2 font-normal"
                                type="tel"
                                value={form.contactNumber}
                                placeholder="Update Your Phone Number..."
                                onChange={(e)=>update("contactNumber", e.target.value)}
                                required
                            />
                        </label>

                        {/* Specialization */}
                        <label className="block text-sm font-bold">
                            Specialization
                            <input
                                className="field mt-2 font-normal"
                                type="text"
                                value={form.specialization}
                                placeholder="Your Area of Specialization"
                                onChange={(e)=>update("specialization", e.target.value)}
                                required
                            />
                        </label>

                        {/* Department */}
                        <label className="block text-sm font-bold">
                            Department
                            <input
                                className="field mt-2 font-normal"
                                type="text"
                                value={form.department}
                                placeholder="Your Medical Department"
                                onChange={(e)=>update("department", e.target.value)}
                                required
                            />
                        </label>

                        {/* Certificate */}
                        <label className="block text-sm font-bold">
                            BMDC Certificate
                            <input
                                className="field mt-2 font-normal"
                                type="url"
                                value={form.certificate_url}
                                placeholder="BMDC Certificate"
                                onChange={(e)=>update("certificate_url", e.target.value)}
                                required
                            />
                        </label>

                        {/* Clinic */}
                        <label className="block text-sm font-bold">
                            Clinic Affiliation
                            <input
                                className="field mt-2 font-normal"
                                type="text"
                                value={form.clinic}
                                onChange={(e)=>update("clinic", e.target.value)}
                                required
                            />
                        </label>

                        {/* City */}
                        <label className="block text-sm font-bold">
                            Your Clinic Address
                            <input
                                className="field mt-2 font-normal"
                                type="text"
                                value={form.address}
                                onChange={(e)=>update("address", e.target.value)}
                                required
                            />
                        </label>
                        {/* Degree */}
                        <label className="block text-sm font-bold">
                            Name of Medical Degree
                            <input
                                className="field mt-2 font-normal"
                                type="text"
                                value={form.medical_degree || ""}
                                onChange={(e)=>update("medical_degree", e.target.value)}
                                required
                            />
                        </label>
                        {/* Medical College */}
                        <label className="block text-sm font-bold">
                            Name of Medical College
                            <input
                                className="field mt-2 font-normal"
                                type="text"
                                value={form.medical_institution || ""}
                                onChange={(e)=>update("medical_institution", e.target.value)}
                                required
                            />
                        </label>  
                        {/* Year */}
                        <label className="block text-sm font-bold">
                            Start Date
                            <input
                                className="field mt-2 font-normal"
                                type="date"
                                onChange={(e)=>update("institution_start_date", e.target.value)}
                                value={form.institution_start_date || ""}
                            />
                        </label> 
                        <label className="block text-sm font-bold">
                            End Date
                            <input
                                className="field mt-2 font-normal"
                                type="date"
                                onChange={(e)=>update("institution_end_date", e.target.value)}
                                value={form.institution_end_date || ""}
                            />
                        </label>                                
                    </div>
                    <div className="w-full mb-2">
                        <label className="block text-sm font-bold">
                            Bio
                            <textarea 
                                placeholder="Briefly describe your medical degree, medical institution and years of professional experience and your field of study" 
                                className="field mt-2 min-h-[100px] w-full resize-y font-normal" 
                                value={form.bio || ""}
                                onChange={(e)=>update("bio", e.target.value)}
                            />
                        </label>                      
                    </div>
                    <div className="w-full mb-2">
                        <button type="submit" className="group/button inline-flex shrink-0 items-center justify-center border bg-clip-padding whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0 [&amp;_svg:not([class*='size-'])]:size-4 border-border hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-8 gap-1.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold cursor-pointer">Update</button>
                    </div>
                </div>
            </form>            
        </>
    );
};

export default EditProfileForm;