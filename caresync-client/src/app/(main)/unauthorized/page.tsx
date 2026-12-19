"use client"

import Link from "next/link";

const UnauthorizedPage = () => {
    return (
        <div className='flex justify-center items-center text-center h-[calc(100vh-224px)]'>
            <h2>
                <p>You Are Not Allowed To Visit This Page</p>
                <Link className="underline" href="/">Go Back to Home page</Link>   
            </h2> 
            
        </div>
    );
};

export default UnauthorizedPage;