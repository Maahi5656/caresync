

import { auth } from "@/lib/auth";
import { headers } from 'next/headers';
import { redirect } from "next/navigation"; 
import { notFound } from "next/navigation";

import { IUser, User } from "@/lib/types/users";
import DoctorInfo from "@/components/doctorpage/DoctorInfo";
import SlotList from "@/components/doctorpage/SlotList";

const DoctorDetails = async({params}:{params: Promise<{id:string}>}) => {

    const { id } = await params;

    const session = await auth.api.getSession({
        headers: await headers(),
    });

    const user: User|undefined = session?.user;

    console.log('user', user);

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/operator/${id}`);
    const result = await response.json();

    console.log("Full result:", result);

    if (result.success) {
        console.log("Doctor:", result.data);
    }

    const response2 = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/slot/${id}`);
    const result2 = await response2.json();


    return (
        <>
            <main className="max-w-7xl mx-auto px-4 md:px-6 py-7">
                <DoctorInfo user={result.data} />
                <SlotList patient={user} doctor={result.data} slots={result2.data} />
            </main>
        </>
    );
};

export default DoctorDetails;